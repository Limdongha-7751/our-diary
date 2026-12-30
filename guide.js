import { scene, garden, hug, flower } from './art.js'
import { phrases } from './records.js'

// Practice data belongs to a single page of the guide. No form or API is shared
// with the diary. Replacing the sheet discards the selected examples.
const dates = Array.from({length:364},(_,i)=>new Date(Date.UTC(2027,0,i+1)).toISOString().slice(0,10))
const steps = ['둘이 쓰는 하루','꽃이 피는 약속 정원','다섯 가지 칭찬','소환권과 정산','홈 화면에서 만나요']
const practice = (op,text,cls='',attr='')=>`<button type="button" data-try="${op}" class="${cls}" ${attr}>${text}</button>`
const option = (title,values)=>`<label>${title}<select>${values.map(s=>'<option>'+s+'</option>').join('')}</select></label>`

export function guide(step, role, {sheet,icon,quiet,name}) {
  const i=Number.isInteger(step)&&steps[step]?step:0
  const last=i===steps.length-1
  const box=sheet('사용법 미리보기',`<section class="tour">
    <div class="tour-count"><b>${i+1} / ${steps.length}</b>
      <span aria-hidden="true">${steps.map((_,k)=>'<i class="'+(k<=i?'filled':'')+'"></i>').join('')}</span>
      <small>연습 내용은 저장되지 않아요</small>
    </div>
    <h3 tabindex="-1">${steps[i]}</h3>
    <section class="tour-stage"></section>
    <footer><button type="button" class="sub" data-go="${i?'help/'+(i-1):'close'}">${i?icon('left',18)+' 이전':'닫기'}</button>
      <button type="button" class="primary" data-go="${last?'close':'help/'+(i+1)}">${last?'다이어리로 돌아가기':'다음 '+icon('right',18)}</button>
    </footer>
  </section>`,'guide')
  const root=box.querySelector('.tour-stage')
  let date=1, choice=0, score=7, ticket=0, paid=0, tab='ticket'
  const draw=html=>{root.innerHTML=name(html)}
  const radio=(op,label,selected)=>practice(op,label,'tour-choice','aria-pressed="'+selected+'"')
  const note=s=>`<p class="tour-msg" role="status">${s}</p>`
  const banner=()=>`<div class="tour-art">${scene(0)}</div>`

  function calendar() {
    draw(banner()+`<p>날짜를 눌러 하루를 기록해 보세요. 둘 다 같은 기록을 쓰고 수정할 수 있어요.</p>
      <div class="tour-card"><b>${icon('calendar')} 2027년 1월</b>
        <div class="tour-grid">${['금','토','일'].map((d,k)=>practice('date/'+(k+1),`<small>${d}요일</small><strong>${k+1}일</strong>${icon('pen',17)}`)).join('')}</div>
      </div><p class="tour-caption">수정한 내용은 변경 이력에 남아요.</p>`)
  }
  function editor() {
    const fields=
      option('읽씹',['0회','1회','3회'])+option('늦잠',['약속 없음','제시간','1분','30분','60분'])+
      option('거짓말',['0건','1건','2건'])+option('말 바꾸기',['0건','1건','2건'])
    draw(`<div class="tour-card tour-editor"><b>${icon('pen')} 1월 ${date}일 · 함께 쓰는 기록</b>
      ${fields}${option('한마디',['늘 고마워 ♥','같이 꽃을 피우자!','오늘도 수고했어.'])}
      <div class="tour-pair">${practice('draft','임시 저장')}${practice('finish','마감 체험 ♥','tour-rose')}</div></div>
      <p class="tour-caption">실제로는 모든 항목을 직접 확인하고 마감해요.</p>`)
  }
  function finish(draft) {
    const values=[...root.querySelectorAll('select')].map(el=>el.value)
    const [read,late,lie,change]=values.map(v=>parseInt(v,10)||0)
    const good=!draft&&!read&&!late&&!lie&&!change
    const result=draft?'작성 중인 날에는 점수와 꽃이 생기지 않아요.':
      good?'하트 도장을 찍고 꽃 한 송이를 피웠어요. 같은 날짜에 다시 저장해도 한 송이예요.':
      '이날은 0점이에요. 다른 날의 꽃은 그대로 남아요. '+[read?'읽씹 '+(read*10000).toLocaleString('ko-KR')+'원':'',late?'늦잠 '+late+'분 · 딱밤 '+Math.floor(late/30)+'대':'',lie+change?'서로 다른 사건이면 소환권 '+(lie+change)+'장':''].filter(Boolean).join(' · ')
    draw(`<div class="tour-card tour-result"><b>1월 ${date}일 · ${draft?'임시 저장':'마감'} 예시</b>
      <div class="tour-bud">${good?flower(dates[date-1]):icon(draft?'pen':'sprout',64)}</div>
      ${note(result)}<p class="tour-letter">“${values.at(-1)}”</p></div>
      ${practice('again','다른 날짜로 연습하기','tour-wide')}`)
  }
  function beds() {
    const example=dates.slice(0,score)
    const map=garden(example,{newDay:example.at(-1),reduced:quiet}).replaceAll('data-month=','data-try-month=')
    draw(`<p>약속을 모두 지키고 마감한 하루에 1점, 꽃 한 송이예요. 꽃 수를 바꿔 보세요.</p>
      <div class="tour-art">${map}</div>
      <label class="tour-limit">성공한 날<select aria-label="정원에 피울 꽃 수">${[1,7,30,50,100,200,300,364].map(n=>`<option value="${n}" ${score===n?'selected':''}>${n}일 · ${n}송이</option>`).join('')}</select></label>
      <div class="tour-bed">${note('월별 화단을 눌러 보세요. 365송이를 피우면 특별한 엔딩이 열려요.')}</div>`)
  }
  function visitMonth(m) {
    const count=dates.slice(0,score).filter(day=>Number(day.slice(5,7))===m).length
    root.querySelector('.tour-bed').innerHTML=note(`${m}월 · ${count}송이　${count?'실제 정원에서는 꽃을 눌러 그날의 기록과 칭찬을 볼 수 있어요.':'아직 빈 화단이에요. 성공한 날을 늘려 보세요.'}`)
  }
  function praise() {
    draw(`<p>${role==='s'?'내가':'__S__가'} 칭찬 스티커를 붙이면 둘에게 포옹이 보여요. 칭찬은 꽃 수에 영향을 주지 않아요.</p>
      <div class="tour-art tour-hug">${hug(choice,quiet)}</div>
      <label class="tour-limit">${icon(['star','flower','bow','sprout','heart'][choice],26)}
        <select aria-label="칭찬 스티커 선택">${phrases.map((s,j)=>`<option ${choice===j?'selected':''}>${s}</option>`).join('')}</select>
      </label>${practice('play','포옹 다시 보기 ♥','tour-wide')}`)
  }
  function wallet() {
    const state=['보유','요청 중','수락','만남 완료'][ticket]
    const actions=['소환 요청 체험','수락 체험','만남 완료 체험','처음부터 해 보기']
    draw(`<p>달력 위 스티커를 누르면 소환권과 정산 내역이 열려요.</p>
      <div class="tour-pair">${radio('ticket',icon('ticket')+' 소환권',tab==='ticket')}${radio('fine',icon('chick')+' 정산',tab==='fine')}</div>
      ${tab==='ticket'?`<div class="tour-card tour-ticket">
        <b>__D__ 당장 소환권</b><p>거짓말이나 말 바꾸기 한 건에 한 장씩 생겨요.</p>
        ${note(state+' · '+['__S__가 요청할 수 있어요.','__D__가 가능한 시간을 알려줘요.','만날 시간을 함께 정해요.','사용한 티켓은 다시 쓸 수 없어요.'][ticket])}
        ${practice('send',actions[ticket],'tour-wide')}${ticket===1||ticket===2?practice('reset','요청 취소 체험','tour-wide'):''}</div>`:
        `<div class="tour-card"><b>읽씹 3회 · 30,000원</b>
        <p>__S__가 일부만 정산하거나 잘못된 정산을 취소할 수 있어요.</p>
        ${note('남은 금액 '+((3-paid)*10000).toLocaleString('ko-KR')+'원')}
        <div class="tour-pair">${practice('undo','정산 취소','',paid?'':'disabled')}${practice('settle','1만 원 정산','tour-rose',paid===3?'disabled':'')}</div></div>`}
      <p class="tour-caption">실제 송금은 없어요. 딱밤은 장난스러운 기록용 표시예요.</p>`)
  }
  function install() {
    draw(`<div class="tour-home"><img src="./icon192.png" width="82" height="82" alt="곰과 햄스터가 그려진 앱 아이콘"><strong>365일 약속</strong></div>
      <p>홈 화면에 추가하면 아이콘으로 바로 열려요. 처음에 연결 화면이 보이면 받은 링크나 코드를 넣어 주세요. 연결은 1년(365일) 동안 유지돼요.</p>
      <div class="tour-card"><b>iPhone · Safari</b><p>공유 메뉴에서 ‘홈 화면에 추가’를 선택해요.</p><b>Android · Chrome</b><p>오른쪽 위 메뉴에서 ‘홈 화면에 추가’ 또는 ‘앱 설치’를 눌러요.</p></div>
      <button type="button" class="tour-wide" data-go="install">홈 화면에 추가하기 ${icon('right',18)}</button>`)
  }
  const pages=[calendar,beds,praise,wallet,install]
  pages[i]()
  box.querySelector('.tour h3').focus({preventScroll:true})
  root.onchange=e=>{
    if(!e.target.matches('select'))return
    if(i===1)score=Number(e.target.value)
    else if(i===2)choice=e.target.selectedIndex
    else return
    pages[i]()
    root.querySelector('select').focus({preventScroll:true})
  }
  root.onkeydown=e=>{
    if(e.target.matches('[data-try-month]')&&['Enter',' '].includes(e.key)){
      e.preventDefault()
      visitMonth(+e.target.dataset.tryMonth)
    }
  }
  root.onclick=e=>{
    const month=e.target.closest('[data-try-month]')
    if(month)return visitMonth(+month.dataset.tryMonth)
    const b=e.target.closest('[data-try]')
    if(!b)return
    const [op,value]=b.dataset.try.split('/')
    switch(op){
      case 'date':date=Number(value);editor();break
      case 'finish':case 'draft':finish(op==='draft');break
      case 'again':calendar();break
      case 'play':praise();break
      case 'ticket':case 'fine':tab=op;wallet();break
      case 'send':ticket=(ticket+1)%4;wallet();break
      case 'reset':ticket=0;wallet();break
      case 'settle':paid=Math.min(3,paid+1);wallet();break
      case 'undo':paid=Math.max(0,paid-1);wallet();break
    }
    const panel=root.closest('dialog')
    if(panel&&['date','finish','draft','again','play'].includes(op))panel.scrollTop=0
    const target=root.querySelector('[data-try="'+op+'"]:not(:disabled)')||root.querySelector('select,button:not(:disabled)')
    target?.focus({preventScroll:true})
  }
}
