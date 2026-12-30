// Daily diary, shared wallet, praise album and the monthly review.
const esc = value => String(value ?? '').replace(/[&<>"'_]/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '_':'&#95;'
})[c]);
const number = n => n.toLocaleString('ko-KR');
const padded = n => String(n).padStart(2, '0');
const md = day => `${+day.slice(5, 7)}월 ${+day.slice(8)}일`;
const weekday = day => '일월화수목금토'[new Date(day).getUTCDay()];
const nearby = (day, by) => new Date(Date.parse(day) + by * 86400000).toISOString().slice(0, 10);
const korea = new Intl.DateTimeFormat('ko-KR', {
  timeZone: 'Asia/Seoul', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false
});
const stamp = at => {
  const year = new Date(Date.parse(at) + 32400000).getUTCFullYear();
  return (year === 2027 ? '' : year + '. ') + korea.format(new Date(at));
};
const timeDiff = (a, b) => Math.max(0, (Date.parse(b + 'Z') - Date.parse(a + 'Z')) / 60000);
const duration = n => n < 60 ? n + '분' : Math.floor(n / 60) + '시간' + (n % 60 ? ' ' + n % 60 + '분' : '');
const action = (name, label, style = '', attrs = '') => `<button type="button" class="rc-btn ${style}" data-rc="${name}" ${attrs}>${label}</button>`;
const chip = (label, color = '') => `<span class="rc-chip ${color}">${label}</span>`;
const hint = label => `<p class="rc-hint">${label}</p>`;
const memo = (name, label, placeholder, value = '', max = 2000) =>
  `<label class="rc-memo">${label}<textarea rows="2" name="${name}" maxlength="${max}" placeholder="${placeholder}">${esc(value)}</textarea></label>`;
const star = '<path fill="#ffdf81" d="M18 3q2-3 4 1l3 8 8 1q5 1 1 5l-6 6 1 9q0 5-5 2l-6-4-8 4q-4 2-3-3l2-9-7-7q-3-3 2-4l9-1Z"/><path stroke="#fff9ed" stroke-width="3" d="m16 14 2-5"/>';
const smile = '<path stroke-width="2.8" d="M14 19v1m9-1v1"/><path d="M16 23q2.5 3 5 0"/><path stroke="#f68c80" stroke-width="2.7" d="M10 22h2m13 0h2"/>';
const bloom = '<path fill="#ffc2d5" d="M13 10C10 0 26-1 25 10 35 4 42 19 30 21 40 29 26 38 20 28 16 40 2 34 9 23-4 23-1 6 13 10Z"/><circle cx="19" cy="18" r="7" fill="#ffdf81"/>';
const blush = '<path d="M6 13C1 8 9 2 13 8 16 7 22 7 25 8 29 2 37 7 32 13 42 31 27 35 19 35S-4 30 6 13Z" fill="#fff1d8"/><path stroke="#eb9a98" stroke-width="4" d="M8 24h4m14 0h4"/>';
const sprout = '<path fill="#a9dfb9" d="M19 23Q1 25 3 7Q20 7 19 23ZM19 18Q17 3 34 2Q35 18 19 18Z"/><path d="M19 30V17"/><path fill="#ffdfa4" d="M3 34Q5 24 19 24Q32 24 35 34Z"/>';
const heart = '<path fill="#ff94ae" d="M19 12C9-3-6 10 6 23L19 35 32 23C45 9 28-3 19 12Z"/><path stroke="white" stroke-width="3" d="M8 15q0-4 4-4"/>';
const sticker = index => `<svg class="rc-sticker" aria-hidden="true" viewBox="-2 -2 42 42" fill="none" stroke="#754941" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9">${[star+smile, bloom, blush+smile, sprout, heart][index]}</svg>`;
const phrases = ['오늘 정말 잘했어요', '오늘 나를 행복하게 해줬어요', '귀여워서 봐준다', '요즘 많이 달라졌어요', '사랑해'];

export { phrases };

const notes = {good:'오늘 잘한 행동', sorry:'미안했던 일', promise:'내일 꼭 지킬 약속', note:'__S__에게 남기는 한마디'};
const labels = {read:'읽씹', lies:'거짓말', changes:'말 바꾸기', overlap:'겹치는 사건'};
const kindNames = {fine:'읽씹 벌금', flick:'딱밤', tickets:'소환권'};
const units = {fine:'원', flick:'대', tickets:'장'};
const tActions = {request:'소환 요청', schedule:'시간 제안', accept:'수락', complete:'만남 완료', cancel:'요청 취소'};
const statuses = {held:'보유', requested:'요청 중', accepted:'수락', done:'만남 완료'};
const paid = entries => entries.reduce((sum, s) => s.canceledAt ? sum : sum + s.amount, 0);

// Never convert an untouched count to zero. Only a button press or a typed value supplies it.
function quantity(name, value, max = 999) {
  const label = labels[name];
  return `<div class="rc-quantity">
    <label for="rc-${name}">${label}</label>
    <div class="rc-stepper">
      ${action('minus', '−', '', `aria-label="${label} 줄이기"`)}
      <input id="rc-${name}" type="number" name="${name}" min="0" max="${max}" inputmode="numeric" step="1" placeholder="–" value="${value ?? ''}" aria-label="${label} 횟수">
      ${action('plus', '+', '', `aria-label="${label} 늘리기"`)}
    </div>
    ${action('zero', '없음', '', `aria-label="${label} 없음"`)}
  </div>`;
}
function count(form, key) {
  const el = form.elements[key];
  return el.validity.valid && el.value !== '' ? el.valueAsNumber : null;
}
function answers(form, date) {
  const fields = form.elements;
  const read = count(form, 'read'), lies = count(form, 'lies'), changes = count(form, 'changes');
  const overlap = fields.same.checked ? count(form, 'overlap') : 0;
  const wake = fields.wake.value || null;
  const planned = wake === 'time' && fields.planned.value ? date + 'T' + fields.planned.value : null;
  const actual = wake === 'time' && fields.actual.value ? fields.realDay.value + 'T' + fields.actual.value : null;
  const texts = Object.fromEntries(Object.keys(notes).map(key => [key, fields[key].value.trim()]));
  return {op:'day', day:date, read, wake, planned, actual, lies, changes, overlap, ...texts};
}
function dayEffects(input) {
  const {read, wake, planned, actual, lies, changes, overlap} = input;
  const late = wake === 'none' ? 0 : planned && actual ? timeDiff(planned, actual) : null;
  const fine = read === null ? null : read * 10000;
  const flick = late === null ? null : Math.floor(late / 30);
  const tickets = [lies, changes, overlap].includes(null) ? null : lies + changes - overlap;
  return {late, fine, flick, tickets};
}
function blockers(state, date, {fine, flick, tickets}) {
  const messages = [];
  for (const [key, destination] of Object.entries({fine, flick})) {
    if (destination === null) continue;
    const used = paid(state.settlements.filter(s => s.day === date && s.kind === key));
    if (destination < used) messages.push(`${kindNames[key]} 정산액 ${number(used)}${units[key]} 중 최소 ${number(used-destination)}${units[key]}를 먼저 정산 취소해 주세요.`);
  }
  const locked = state.tickets.filter(t => t.day === date && t.status !== 'held');
  if (tickets !== null && tickets < locked.length) {
    const used = locked.filter(t => t.status === 'done').length;
    messages.push(`사용함 ${used}장, 조율 중 ${locked.length-used}장이 있어요. ${tickets < used ? '이미 사용한 소환권은 지울 수 없어요.' : '먼저 소환 요청을 ' + (locked.length - tickets) + '건 취소해 주세요.'}`);
  }
  return messages.join(' ');
}

export function createRecords(ui) {
  let active;
  const icon = ui.icon;
  const title = (symbol, text) => `<h3>${icon(symbol, 24)}${text}</h3>`;
  const empty = (symbol, text, body = '') => `<div class="rc-blank">${icon(symbol, 46)}<strong>${text}</strong>${body ? hint(body) : ''}</div>`;

  function open(heading, body, reload, click, input, dateKey) {
    const state = ui.state();
    const host = ui.sheet(heading, `<section class="rc" aria-label="${heading}">
      <div class="rc-warn rc-stale" role="alert" hidden></div>${body}</section>`);
    const root = host.querySelector('.rc');
    const stale = root.querySelector('.rc-stale');
    // A ticket elsewhere or a new sticker should never cost someone a long draft.
    // Allow keeping the draft only if the exact source day is still unchanged.
    const original = dateKey && JSON.stringify(state.days[dateKey]);
    const view = active = {root, stale, reload, rev:state.rev, today:state.today, busy:false, dirty:false, edits:0, review};
    function review() {
      const latest = ui.state();
      const keep = dateKey && original === JSON.stringify(latest.days[dateKey]);
      const last = latest.history[0];
      const change = last && last.day ? md(last.day) + ' · ' + esc(last.summary) : '날짜가 바뀌었어요.';
      view.reviewed = keep ? latest.rev : null;
      stale.hidden = false;
      stale.innerHTML = `<strong>새로 저장된 내용을 확인해 주세요.</strong>
        <p>${change}</p>
        ${dateKey && !keep ? `<details><summary>이 날의 최신 기록 보기</summary>${ui.name(dayDetail(latest.days[dateKey],dateKey))}</details>` : ''}
        ${keep ? action('keep','확인 후 현재 입력 유지','rc-wide') : ''}
        ${action('reload','입력한 내용 버리고 다시 열기','rc-wide')}`;
    }
    function changed(e) {
      view.dirty = true;
      view.edits++;
      input?.(e.target, root);
    }
    root.addEventListener('input', changed);
    root.addEventListener('change', changed);
    root.addEventListener('submit', e => e.preventDefault());
    root.addEventListener('click', async e => {
      const button = e.target.closest('[data-rc]');
      if (!button || view.busy) return;
      const {rc, id, date, tab} = button.dataset;
      if (rc === 'reload') return reload();
      if (rc === 'keep') {
        if (view.reviewed !== ui.state().rev) return review();
        view.rev = view.reviewed;
        view.today = ui.state().today;
        stale.hidden = true;
        stale.replaceChildren();
        if (root.querySelector('.rc-day')) preview(root.querySelector('.rc-day'), dateKey);
        return;
      }
      if (rc === 'day') return day(date);
      if (rc === 'history') return ui.history(date);
      if (rc === 'wallet') return wallet(tab);
      if (rc === 'album') return praise();
      if (rc === 'replay') {
        const item = ui.state().praises.find(p => p.id === id);
        if (item) ui.replay(item);
        return;
      }
      if (rc === 'discard') {
        button.closest('details').open = false;
        return;
      }
      // Each view captures its revision, independent of subsequent realtime updates.
      const save = async (data, next, message) => {
        if (!stale.hidden || view.rev !== ui.state().rev) {
          review();
          stale.scrollIntoView({block:'center'});
          return;
        }
        view.busy = true;
        const edits = view.edits;
        root.setAttribute('aria-busy', 'true');
        button.disabled = true;
        try {
          await ui.mutate(data, view.rev);
        } catch (error) {
          if (!error.status) view.pending ??= {data, next, edits};
          if (error.status === 409 && view.rev !== ui.state().rev) {
            review();
            stale.scrollIntoView({block:'center'});
          }
          ui.toast(error.message);
          return;
        } finally {
          view.busy = false;
          root.removeAttribute('aria-busy');
          button.disabled = false;
        }
        if (active === view && root.isConnected) next();
        if (message) ui.toast(message);
      };
      await click?.(rc, button, save, root);
    });
    return root;
  }

  function refresh(recovered) {
    if (!active?.root.isConnected || active.busy) return;
    const pending = active.pending;
    // Connection returned. Follow the original save action only after the server
    // acknowledged this exact command, and only if no newer input would be lost.
    if (recovered && pending && Object.keys(pending.data).every(k => pending.data[k] === recovered[k])) {
      active.pending = null;
      if (active.edits === pending.edits) return pending.next();
    }
    const {rev, today} = ui.state();
    if (active.rev === rev && active.today === today) return;
    if (active.dirty) {
      active.review();
      return;
    }
    // Rebuild a clean view in place, preserving the user's reading position.
    let scroll = active.root;
    while (scroll.parentElement && !/auto|scroll/.test(getComputedStyle(scroll).overflowY)) scroll = scroll.parentElement;
    const y = scroll.scrollTop;
    active.reload();
    if (scroll.isConnected) scroll.scrollTop = y;
  }

  function praiseCards(items, inAlbum = false) {
    return items.map(item => `<article class="rc-praise rc-tone-${item.index}">
      <div class="rc-line">
        <strong class="rc-phrase">${sticker(item.index)}${phrases[item.index]}</strong>
      </div>
      ${item.comment ? `<p class="rc-letter">${esc(item.comment)}</p>` : ''}
      <div class="rc-line">
        ${inAlbum ? action('day', `${md(item.day)} (${weekday(item.day)}) ${icon('right', 16)}`, 'rc-link', `data-date="${item.day}"`) : hint(stamp(item.at))}
        ${action('replay', '포옹 다시 보기', 'rc-small', `data-id="${esc(item.id)}"`)}
      </div>
    </article>`).join('');
  }

  function dayDetail(d, date) {
    if (!d) return empty('book','아직 이 날의 기록이 없어요');
    const wakeText = d.wake === 'none' ? '약속 없음' : d.wake === 'time'
      ? `${d.planned?.slice(11) || '미입력'} → ${d.actual && d.actual.slice(0,10) !== date ? md(d.actual.slice(0,10)) + ' ' : ''}${d.actual?.slice(11) || '미입력'}` : '미입력';
    const {fine, flick, tickets, late} = dayEffects(d);
    const summary = (symbol, label, text, kind, value) =>
      `<div class="rc-fact"><div>${icon(symbol, 26)}<div>${label}${hint(text)}</div></div>
        ${value === null ? chip('미입력') : value && d.closed
          ? action('wallet', number(value) + units[kind] + icon('right',16), 'rc-link', `data-tab="${kind}"`)
          : chip(number(value) + units[kind])}
      </div>`;
    const cnt = n => n === null ? '미입력' : n + '회';
    return `<div class="rc-banner ${d.success ? 'rc-success' : ''}">
      ${icon(d.success ? 'heart' : d.closed ? 'sprout' : 'pen', 34)}
      <div>${d.success ? '오늘도 약속을 지켜줘서 고마워 ♥' : d.closed ? '내일은 어떤 약속부터 지켜볼까?' : '아직 작성 중이에요'}
        ${hint(`${stamp(d.at)} ${d.closed ? '마감' : '임시 저장 · 정산 전'}`)}
      </div></div>
      <div class="rc-card">
        ${summary('chick', '읽씹', cnt(d.read), 'fine', fine)}
        ${summary('clock', '기상 약속', wakeText + (late ? ` · ${duration(late)} 늦음` : ''), 'flick', flick)}
        ${summary('ticket', '소환권', `거짓말 ${cnt(d.lies)} · 말 바꾸기 ${cnt(d.changes)}${d.overlap ? ' · 같은 일 ' + d.overlap + '건' : ''}`, 'tickets', tickets)}
      </div>
      ${Object.entries(notes).map(([key, label]) => d[key] ? `<div class="rc-note">${hint(label)}<p class="rc-letter">${esc(d[key])}</p></div>` : '').join('')}`;
  }

  function corrections(state, date, canRequest) {
    const items = state.corrections.filter(c => c.day === date).reverse();
    if (!items.length && !canRequest) return '';
    return `<details class="rc-card" ${items.some(c => !c.resolvedAt) ? 'open' : ''}>
      <summary>${icon('pen')}정정 요청 ${items.length || ''}</summary>
      ${items.map(c => `<div class="rc-request">
        <div class="rc-line">${chip(c.resolvedAt ? '확인 완료' : '확인 대기', c.resolvedAt ? 'rc-green' : '')}${hint(stamp(c.at))}</div>
        <p class="rc-letter">${esc(c.text)}</p>
        ${c.resolvedAt ? hint(stamp(c.resolvedAt) + ' 확인') : state.role === 'd' ? action('resolve','확인 완료로 표시','rc-small',`data-id="${esc(c.id)}"`) : ''}
      </div>`).join('')}
      ${canRequest ? `${memo('correction','정정할 내용','어떤 부분을 다시 살펴보면 좋을까요?', '', 500)}
        ${action('correct','정정 요청 보내기','rc-wide')}` : ''}
    </details>`;
  }

  function praiseForm() {
    return `<details class="rc-card rc-pick">
      <summary>${icon('gift')}칭찬 스티커 붙이기</summary>
      <fieldset><legend>어떤 마음을 전할까요?</legend>
        ${phrases.map((p,i) => `<label class="rc-option rc-tone-${i}">
          <input type="radio" name="sticker" value="${i}">${sticker(i)}<span>${p}</span>${icon('check',20)}
        </label>`).join('')}
      </fieldset>
      ${memo('comment', '댓글 · 선택', '함께 전할 말을 적어 주세요', '', 500)}
      ${action('praise', '칭찬 저장하고 꼭 안아주기 ♥', 'rc-primary rc-wide')}
    </details>`;
  }


  function editor(state, date, d = {}) {
    const wake = (value, label) => `<label><input type="radio" name="wake" value="${value}" ${d.wake === value ? 'checked' : ''}><span>${label}</span></label>`;
    const realDay = d.actual?.slice(0,10) || date;
    return `<form autocomplete="off" class="rc-day">
      <div class="rc-intro">
        <h3>오늘 __D__는 약속을 잘 지켰을까요?</h3>
        ${hint('둘이 함께 쓰는 기록이에요. 없었다면 ‘없음’을 눌러요.')}
      </div>
      <div class="rc-card">
        ${title('chick', '연락과 답장')}
        <p>오늘 __S__의 연락을 읽고 답장하지 않은 적이 있나요?</p>
        ${quantity('read',d.read)}
        <div class="rc-line">${hint('1회당 10,000원')}<output name="fine" for="rc-read"></output></div>
      </div>
      <div class="rc-card">
        ${title('clock','기상 약속')}
        <div class="rc-wake">${wake('time','시각 입력')}${wake('none','약속 없음')}</div>
        <div data-times>
          <div class="rc-clock">
            <label>약속한 시각<input type="time" name="planned" value="${d.planned?.slice(11) || ''}"></label>
            <label>실제 기상<input type="time" name="actual" value="${d.actual?.slice(11) || ''}"></label>
          </div>
          <label class="rc-line">실제 기상일<select name="realDay">
            ${[-1,0,1].map(n => {
              const optionDate = nearby(date,n);
              return optionDate <= state.today ? `<option value="${optionDate}" ${realDay === optionDate ? 'selected' : ''}>${md(optionDate)} (${['전날','당일','다음 날'][n+1]})</option>` : '';
            }).join('')}
          </select></label>
        </div>
        <div class="rc-line">${hint('30분마다 딱밤 1대')}<output name="late"></output></div>
        ${hint('1분만 늦어도 늦잠으로 기록해요. 딱밤은 장난스러운 표시예요.')}
      </div>
      <div class="rc-card">
        ${title('ticket','솔직한 대화')}
        ${quantity('lies',d.lies)}
        ${quantity('changes',d.changes)}
        <label class="rc-same"><input type="checkbox" name="same" ${d.overlap ? 'checked' : ''}>같은 일로 기록</label>
        <div data-overlap>${quantity('overlap',d.overlap || 1)}${hint('두 항목에 모두 적은 일은 한 번만 세어요.')}</div>
        <div class="rc-line">${hint('1건당 소환권 1장')}<output name="tickets"></output></div>
      </div>
      <details class="rc-card" ${Object.keys(notes).some(k => d[k]) ? 'open' : ''}>
        <summary>${icon('mail')}오늘의 이야기 ${chip('선택')}</summary>
        ${Object.entries(notes).map(([key,label],i) => memo(key, label, [
          '오늘 지킨 약속을 떠올려 봐요.', '다시 한다면 어떻게 할까요?', '한 가지라도 구체적으로 적어 봐요.', '오늘의 마음을 남겨요.'
        ][i],d[key])).join('')}
      </details>
      <div class="rc-preview" aria-live="polite"></div>
      <div class="rc-error" role="alert" hidden></div>
      <div class="rc-controls">
        ${d.closed ? `<details class="rc-reopen"><summary>임시 저장</summary>
          <div>마감을 풀면 이 날의 점수, 꽃과 적립분이 빠져요.
            ${action('draft','마감 풀고 임시 저장','rc-wide')}
          </div></details>` : action('draft','임시 저장')}
        ${action('finish','오늘 하루 마무리하기 ♥','rc-primary')}
      </div>
      ${d.at ? action('view','기록으로 돌아가기','rc-link rc-wide') : ''}
    </form>`;
  }

  function preview(form, date) {
    const fields = form.elements;
    const max = Math.min(count(form,'lies') || 0, count(form,'changes') || 0);
    const same = fields.same;
    same.closest('label').hidden = max < 1;
    if (max === 0) same.checked = false;
    fields.overlap.max = max || 1;
    if (max === 1 || fields.overlap.valueAsNumber > max || !same.checked) fields.overlap.value = 1;
    form.querySelector('[data-overlap]').hidden = !same.checked || max === 1;
    fields.overlap.disabled = !same.checked;
    form.querySelector('[data-times]').hidden = fields.wake.value !== 'time';
    form.querySelectorAll('[data-times] input').forEach(input => input.disabled = fields.wake.value !== 'time');
    form.querySelectorAll('.rc-quantity').forEach(row => {
      const field = row.querySelector('input');
      row.querySelector('[data-rc="minus"]').disabled = !(field.valueAsNumber > 0);
      row.querySelector('[data-rc="plus"]').disabled = field.valueAsNumber >= Number(field.max);
      row.querySelector('[data-rc="zero"]').setAttribute('aria-pressed', String(field.valueAsNumber === 0));
    });
    const input = answers(form, date);
    const effects = dayEffects(input);
    const {fine, flick, tickets, late} = effects;
    fields.fine.value = fine === null ? '미입력' : number(fine) + '원';
    fields.late.value = late === null ? '미입력' : `${duration(late)} · ${flick}대`;
    fields.tickets.value = tickets === null ? '미입력' : number(tickets) + '장';
    const missing = [input.read, late, input.lies, input.changes].filter(v => v === null).length;
    const tip = form.querySelector('.rc-preview');
    const issue = blockers(ui.state(), date, effects);
    tip.textContent = issue || (missing ? `아직 확인하지 않은 항목이 ${missing}개 있어요.` :
      late === 0 && fine === 0 && tickets === 0 ? '마감하면 이 날에 꽃 한 송이가 피어요 ♥' : '이 날은 꽃을 피우지 않고 기록만 남겨요.');
    tip.classList.toggle('rc-warn', Boolean(issue));
    form.querySelector('.rc-error').hidden = true;
  }

  function day(date, edit = false) {
    const state = ui.state();
    const d = state.days[date];
    const future = date > state.today;
    const partner = state.role === 's';
    const writing = !future && (edit || !d);
    const items = state.praises.filter(p => p.day === date).reverse();
    const body = future ? empty('calendar', '아직 오지 않은 날이에요', '한국 시간 ' + md(date) + '부터 기록할 수 있어요.') :
      `${partner && writing ? praiseForm() : ''}
      ${writing ? editor(state, date, d) : dayDetail(d, date)}
      ${writing ? '' : action('edit', icon('pen') + (d.closed ? '기록 수정하기' : '이어서 작성하기'), 'rc-wide rc-primary')}
      ${partner && !writing ? praiseForm() : ''}
      ${corrections(state, date, partner)}
      ${items.length ? `<div class="rc-line">${title('heart',`이 날의 칭찬 ${items.length}개`)}${action('album','모음집','rc-link')}</div>${praiseCards(items)}` : ''}
      ${d || items.length || state.corrections.some(c => c.day === date) ? action('history',icon('history')+'이 날의 변경 이력','rc-wide rc-link',`data-date="${date}"`) : ''}`;

    const root = open(`${md(date)} (${weekday(date)})${date === state.today ? ' · 오늘' : ''}`, body, () => day(date, edit),
      async (rc, button, save, el) => {
        const form = el.querySelector('.rc-day');
        if (['zero','minus','plus'].includes(rc)) {
          const field = button.closest('.rc-quantity').querySelector('input');
          const value = Number.isInteger(field.valueAsNumber) ? field.valueAsNumber : 0;
          field.value = rc === 'zero' ? 0 : Math.max(0, Math.min(Number(field.max), value + (rc === 'minus' ? -1 : 1)));
          field.dispatchEvent(new Event('input',{bubbles:true}));
          return;
        }
        if (rc === 'edit' || rc === 'view') return day(date,rc === 'edit');
        if (rc === 'draft' || rc === 'finish') {
          const closed = rc === 'finish';
          const input = answers(form,date);
          if (!form.reportValidity()) return;
          const {read, lies, changes, wake, planned, actual, overlap} = input;
          const fail = (text, field) => {
            const box = form.querySelector('.rc-error');
            box.textContent = text;
            box.hidden = false;
            if (field) {
              const target = form.querySelector('[name="'+field+'"]');
              target.focus({preventScroll:true});
              target.scrollIntoView({block:'center'});
              ui.toast(text);
            } else box.scrollIntoView({block:'center'});
          };
          if (overlap === null) return fail('같은 일의 횟수를 확인해 주세요.','overlap');
          if (closed) {
            if (read === null) return fail('읽씹 횟수를 확인해 주세요.', 'read');
            if (!wake) return fail('기상 시각을 입력하거나 약속 없음을 골라 주세요.', 'wake');
            if (wake === 'time' && !planned) return fail('약속한 시각을 입력해 주세요.', 'planned');
            if (wake === 'time' && !actual) return fail('실제 기상 시각을 입력해 주세요.', 'actual');
            if (lies === null) return fail('거짓말 횟수를 확인해 주세요.', 'lies');
            if (changes === null) return fail('말 바꾸기 횟수를 확인해 주세요.', 'changes');
          }
          const conflict = blockers(ui.state(), date, closed ? dayEffects(input) : {fine:0, flick:0, tickets:0});
          if (conflict) return fail(conflict);
          const effects = dayEffects(input);
          const praiseText = effects.fine === 0 && effects.late === 0 && effects.tickets === 0
            ? '오늘도 약속을 지켜줘서 고마워 ♥' : '내일은 어떤 약속부터 지켜볼까?';
          return save({...input,closed}, ui.close, closed ? praiseText : '임시 저장했어요.');
        }
        if (rc === 'praise') {
          const chosen = el.querySelector('[name="sticker"]:checked');
          if (!chosen) return ui.toast('붙일 스티커를 골라 주세요.');
          return save({op:'praise',day:date,index:Number(chosen.value),comment:el.querySelector('[name="comment"]').value.trim()},ui.close);
        }
        if (rc === 'correct') {
          const text = el.querySelector('[name="correction"]').value.trim();
          if (!text) return ui.toast('정정할 내용을 적어 주세요.');
          return save({op:'correct',day:date,text},() => day(date),'정정을 요청했어요.');
        }
        if (rc === 'resolve') {
          if (form && active.dirty) return ui.toast('작성 중인 하루 기록부터 저장해 주세요.');
          return save({op:'resolve',id:button.dataset.id},() => day(date),'정정 요청을 확인했어요.');
        }
      }, (target,el) => {
        if (target.form?.matches('.rc-day')) {
          if (target.name === 'overlap' && target.valueAsNumber === 0) target.form.elements.same.checked = false;
          preview(target.form, date);
        }
      },date);
    if (writing) preview(root.querySelector('.rc-day'), date);
  }


  const confirmButton = (label, question, buttonName, args) =>
    `<details class="rc-confirm">
      <summary>${label}</summary>
      <p>${question}</p>
      <div class="rc-controls">${action('discard','돌아가기')}${action(buttonName,label,'rc-primary',args)}</div>
    </details>`;
  function ticketCard(t, state) {
    const isS = state.role === 's';
    const ongoing = t.status === 'requested' || t.status === 'accepted';
    const previous = t.messages || [];
    const lastRequest = previous.map(m => m.action).lastIndexOf('request');
    const scheduled = previous.slice(lastRequest).some(m => m.action === 'schedule');
    const accepting = t.status === 'requested' && !isS;
    const ticketBtn = (name,label) => action(name,label,'rc-wide rc-primary');
    const issued = new Date(Date.parse(t.at) + 32400000).toISOString().slice(0,10).replaceAll('-','.');
    return `<article class="rc-ticket" data-serial="${esc(t.id)}">
      <div class="rc-ticket-top">
        <div class="rc-line">
          <h3>__DF__ 당장 소환권</h3>
          ${chip(statuses[t.status], t.status === 'accepted' ? 'rc-green' : '')}
        </div>
        <div class="rc-line">
          <div>소유자　__SF__<br>발급일　${issued}<br>기록일　${md(t.day)}</div>
          <span class="rc-seal">${sticker(4)}</span>
        </div>
        <div class="rc-serial">No. ${esc(t.id)}</div>
      </div>
      <div class="rc-ticket-bottom">
        ${previous.length ? `<details class="rc-chat" ${ongoing ? 'open' : ''}>
          <summary>약속 내역 ${previous.length}건</summary>
          ${previous.map(m => `<div class="rc-message">
            <div class="rc-line"><strong>${m.role === 's' ? '__S__' : '__D__'} · ${tActions[m.action]}</strong>
              ${hint(stamp(m.at))}</div>
            ${m.text ? `<p>${esc(m.text)}</p>` : ''}
          </div>`).join('')}
        </details>` : ''}
        ${t.status === 'held' ? isS ? ticketBtn('request','지금 __D__ 소환하기') : hint('아직 요청이 없어요.') : ''}
        ${accepting ? ticketBtn('accept', scheduled ? '약속 수락하기 ♥' : '지금 갈게 ♥') : ''}
        ${ongoing ? `<details class="rc-schedule">
          <summary>${icon('clock')}${accepting && !scheduled ? '오늘 가능한 시간 알려주기' : '일정 다시 잡기'}</summary>
          ${memo('schedule','만날 날짜와 시간','오늘 저녁 7시, 공원에서 만날까?', '', 500)}
          ${action('schedule','시간 제안 보내기','rc-wide')}
        </details>
        ${t.status === 'accepted' ? confirmButton('만남 완료','만남을 완료하면 사용함으로 옮겨져요. 완료한 소환권은 다시 쓸 수 없어요.','complete') : ''}
        ${confirmButton('요청 취소','요청을 취소하면 이 소환권을 다시 쓸 수 있어요.','cancel')}` : ''}
      </div>
    </article>`;
  }

  function ticketList(state, group, page) {
    const all = state.tickets.slice().reverse();
    const byStatus = {
      held:all.filter(t => t.status === 'held'),
      active:all.filter(t => t.status === 'requested' || t.status === 'accepted'),
      done:all.filter(t => t.status === 'done')
    };
    group ||= byStatus.active.length ? 'active' : 'held';
    const items = byStatus[group];
    const pages = Math.ceil(items.length / 8);
    page = Math.min(page, Math.max(0, pages-1));
    return `<div class="rc-ticket-list" data-group="${group}" data-page="${page}">
      <div class="rc-line">${title('ticket','__S__의 소환권 지갑')}${chip('총 ' + number(all.length) + '장')}</div>
      <div class="rc-tabs rc-groups">
        ${Object.entries({held:'보유',active:'조율 중',done:'사용함'}).map(([key,label]) =>
          action('filter', `${label} ${number(byStatus[key].length)}`, '', `data-filter="${key}" aria-pressed="${group === key}"`)).join('')}
      </div>
      ${!items.length ? empty('ticket', {held:'보유 중인 소환권이 없어요', active:'조율 중인 약속이 없어요', done:'완료한 만남이 없어요'}[group],
          group === 'held' ? '거짓말이나 말 바꾸기를 기록하고 마감한 날에 발급돼요.' : '') : ''}
      ${items.slice(page*8,page*8+8).map(t => ticketCard(t,state)).join('')}
      ${pages > 1 ? `<div class="rc-line">
        ${action('page','이전','',`data-page="${page-1}" ${page ? '' : 'disabled'}`)}
        ${page+1} / ${pages}
        ${action('page','다음','',`data-page="${page+1}" ${page+1<pages ? '' : 'disabled'}`)}
      </div>` : ''}
    </div>`;
  }

  function ledger(state, kind) {
    const fine = kind === 'fine';
    const unit = units[kind];
    const records = state.settlements.filter(s => s.kind === kind);
    const byDate = new Map();
    for (const record of records) {
      if (!byDate.has(record.day)) byDate.set(record.day, []);
      byDate.get(record.day).push(record);
    }
    const days = Object.values(state.days).filter(d => d[kind] || byDate.has(d.day)).sort((a,b) => b.day.localeCompare(a.day));
    const total = days.reduce((n,d) => n + d[kind],0);
    const settled = paid(records);
    const isS = state.role === 's';
    const fmt = amount => number(amount) + unit;
    return `<div class="rc-account">
      ${title(fine ? 'chick' : 'clock',kindNames[kind]+' 정산')}
      <dl class="rc-balance">
        <div><dt>총 적립</dt><dd>${fmt(total)}</dd></div>
        <div><dt>처리 완료</dt><dd>${fmt(settled)}</dd></div>
        <div><dt>남은 ${fine ? '금액':'횟수'}</dt><dd>${fmt(total-settled)}</dd></div>
      </dl>
      ${hint(fine ? '다이어리에만 기록해요. 실제 송금이나 결제는 일어나지 않아요.' : '두 사람 사이의 장난스러운 표시예요. 실제로 하지 않아도 괜찮아요.')}
      ${days.length ? '' : empty(fine ? 'chick' : 'clock','아직 적립된 내역이 없어요')}
      ${days.map(d => {
        const entries = byDate.get(d.day) || [];
        const remaining = d[kind] - paid(entries);
        return `<article class="rc-card" data-origin="${d.day}">
          <div class="rc-line">
            ${action('day',md(d.day)+' 기록'+icon('right',16),'rc-link',`data-date="${d.day}"`)}
            ${chip(remaining ? '잔여 ' + fmt(remaining) : d[kind] ? '정산 완료' : '기록 정정',remaining ? '' : 'rc-green')}
          </div>
          <div class="rc-line"><span>${fine ? `읽씹 ${d.read ?? 0}회` : `늦잠 ${duration(d.late || 0)}`}</span><b>${fmt(d[kind])} 적립</b></div>
          ${isS && remaining ? `<details class="rc-settle">
            <summary>정산하기</summary>
            <form autocomplete="off">
              <label>정산할 ${fine ? '금액(원)' : '횟수(대)'}
                <input type="number" name="amount" inputmode="numeric" min="1" max="${remaining}" step="1" required placeholder="최대 ${fmt(remaining)}">
              </label>
              ${action('full','전부 입력','rc-small')}
              <label>정산 사유 · 선택<input type="text" name="reason" maxlength="500" placeholder="어떻게 정산했나요?"></label>
              ${action('settle','정산 기록 남기기','rc-wide rc-primary')}
            </form>
          </details>` : ''}
          ${entries.slice().reverse().map(s => `<div class="rc-entry ${s.canceledAt ? 'rc-undone' : ''}">
            <div class="rc-line">${hint(stamp(s.at)+' 처리')}<strong>${fmt(s.amount)}</strong></div>
            ${s.reason ? `<p>${esc(s.reason)}</p>` : ''}
            ${s.canceledAt ? hint(stamp(s.canceledAt)+' 정산 취소') : isS
              ? confirmButton('정산 취소',fmt(s.amount)+'를 잔여 내역에 다시 더할까요?', 'undo', `data-id="${esc(s.id)}"`) : ''}
          </div>`).join('')}
        </article>`;
      }).join('')}
    </div>`;
  }

  function wallet(tab = 'tickets', group, page = 0) {
    const state = ui.state();
    const body = `<div class="rc-tabs">
      ${['fine','flick','tickets'].map(key => action('wallet',kindNames[key], '',`data-tab="${key}" aria-pressed="${tab === key}"`)).join('')}
    </div>${tab === 'tickets' ? ticketList(state, group, page) : ledger(state, tab)}`;
    open('정산과 소환권',body,() => wallet(tab,group,page), async (rc, button, save, el) => {
      const form = button.form;
      if (rc === 'full') {
        form.elements.amount.value = form.elements.amount.max;
        form.elements.amount.dispatchEvent(new Event('input',{bubbles:true}));
        return;
      }
      if (rc === 'settle') {
        if (!form.reportValidity()) return;
        const data = {op:'settle',kind:tab,day:button.closest('[data-origin]').dataset.origin,
          amount:form.elements.amount.valueAsNumber,reason:form.elements.reason.value.trim()};
        return save(data,() => wallet(tab),'정산 내역을 기록했어요.');
      }
      if (rc === 'undo') return save({op:'undo',id:button.dataset.id},() => wallet(tab),'정산을 취소했어요.');
      if (rc === 'filter') return wallet('tickets',button.dataset.filter);
      if (rc === 'page') return wallet('tickets',el.querySelector('[data-group]').dataset.group,Number(button.dataset.page));
      if (Object.hasOwn(tActions,rc)) {
        const card = button.closest('[data-serial]');
        const text = rc === 'schedule' ? card.querySelector('textarea').value.trim()
          : rc === 'accept' ? (button.textContent.includes('지금') ? '지금 갈게 ♥' : '좋아, 그때 만나자 ♥') : '';
        if (rc === 'schedule' && !text) return ui.toast('만날 날짜와 시간을 적어 주세요.');
        const to = rc === 'complete' ? 'done' : rc === 'cancel' ? 'held' : 'active';
        return save({op:'ticket',id:card.dataset.serial,action:rc,text},() => wallet('tickets',to),
          {request:'소환 요청을 보냈어요.',accept:'만남을 수락했어요.',schedule:'시간을 제안했어요.',cancel:'소환 요청을 취소했어요.',complete:'사용함에 옮겼어요.'}[rc]);
      }
    });
  }

  function praise() {
    const items = ui.state().praises.slice().reverse();
    open('칭찬 모음집', `<div class="rc-line">${title('heart','우리의 칭찬')}${chip(number(items.length)+'개')}</div>
      ${items.length ? praiseCards(items,true) : empty('gift','첫 칭찬을 기다리고 있어요', '달력에서 날짜를 고르면 __S__가 스티커를 붙일 수 있어요.')}`,praise);
  }

  function summary(month) {
    const state = ui.state();
    month = Math.min(12, Math.max(1, Math.trunc(month) || Number(state.today.slice(5,7))));
    function totals(m) {
      const start = '2027-' + padded(m) + '-';
      const dates = Array.from({length:new Date(Date.UTC(2027,m,0)).getUTCDate()}, (_, i) => start + padded(i+1))
        .filter(day => day <= state.today);
      const existing = dates.map(date => state.days[date]).filter(Boolean);
      const closed = existing.filter(d => d.closed);
      const success = closed.filter(d => d.success).length;
      const sum = key => closed.reduce((n,d) => n + d[key],0);
      const rate = closed.length ? Math.round(success * 1000 / closed.length) / 10 : null;
      return [success,closed.length,dates.length-existing.length,existing.length-closed.length,
        rate,sum('read'),sum('late'),sum('lies'),sum('changes')];
    }
    const current = totals(month);
    const future = '2027-' + padded(month) + '-01' > state.today;
    const before = !future && month > 1 ? totals(month-1) : null;
    const names = ['성공일','마감일','미기록일','작성 중','성공률','읽씹','늦잠','거짓말','말 바꾸기'];
    const units = ['일','일','일','일','%','회','분','회','회'];
    const format = (n,i,delta=false) => n === null ? '기록 대기' : i === 6 ? duration(n) : number(n) + units[i] + (delta && i === 4 ? 'p' : '');
    const rows = names.map((name,i) => {
      const diff = !before || before[i] === null || current[i] === null ? null : Math.round((current[i]-before[i])*10)/10;
      return `<tr><th scope="row">${name}</th>
        <td>${format(current[i],i)}</td>
        <td class="${diff > 0 ? 'rc-up' : diff < 0 ? 'rc-down' : ''}">${diff === null ? '—' : diff === 0 ? '같음' :
          (diff > 0 ? '+' : '−') + format(Math.abs(diff), i, true)}</td>
      </tr>`;
    }).join('');
    const body = `<div class="rc-line rc-month">
      ${action('prev',icon('left'),'','aria-label="이전 달" '+(month === 1 ? 'disabled' : ''))}
      <h3>2027년 ${month}월</h3>
      ${action('next',icon('right'),'','aria-label="다음 달" '+(month === 12 ? 'disabled' : ''))}
    </div>
    <div class="rc-banner rc-success">
      ${icon('flower',42)}
      <div>${future ? '아직 오지 않은 달이에요' : current[0] ? `꽃 ${current[0]}송이가 피었어요 ♥` : '이번 달 첫 꽃을 기다려요'}
        ${hint(`마감 ${current[1]}일 · 성공률 ${format(current[4],4)}`)}
      </div>
    </div>
    <table class="rc-report"><thead><tr><th scope="col">항목</th><th scope="col">${month}월</th><th scope="col">지난달 대비</th></tr></thead>
      <tbody>${rows}</tbody></table>
    ${hint('성공률은 마감한 날 중 약속을 지킨 날의 비율이에요. 횟수와 시간도 마감한 기록만 합산해요.')}
    ${hint('미기록일은 오늘까지 기록이 없는 날이에요. 비교할 기록이 없으면 — 로 표시해요.')}`;
    open('월별 결산',body,() => summary(month),rc => summary(month + (rc === 'prev' ? -1 : 1)));
  }

  return {day, wallet, praise, summary, refresh};
}

