const drawings={
heart:'<path fill="#ff9caf" d="M12 21S2 14 2 7.9C2 2.6 9 1 12 6c3-5 10-3.4 10 2 0 6-10 13-10 13Z"/><path stroke="#fff3e6" d="M6 9q0-2 2-2"/>',
chick:'<path fill="#ffdc80" d="M13 5c9 0 11 15 2 15H9C0 20 2 6 10 5L8 2l5 2 4-2-2 3"/><path stroke-width="2.3" d="M8 11h.1M16 11h.1"/><path fill="#f89159" d="m10 13 2-1 2 1-2 2Z"/>',
clock:'<path fill="#ffb5ad" d="M3 9Q0 2 8 2Zm18 0Q24 2 16 2Z"/><circle cx="12" cy="13" r="8.1" fill="#fffcf3"/><path d="M12 8v5l3 1M7 20l-2 2m12-2 2 2"/>',
ticket:'<path fill="#ffbfd1" d="M2 6Q2 4 4 4h16q2 0 2 2v4q-4 2 0 4v4q0 2-2 2H4q-2 0-2-2v-4q4-2 0-4Z"/><path d="M16 6v1m0 4v1m0 4v1M10 14.5q-4-3-2-4.5 1-1 2 .4 1-1.4 2-.4 2 1.5-2 4.5" fill="#ffefee"/>',
calendar:'<rect x="3" y="5" width="18" height="16" rx="4" fill="#fff9ed"/><path fill="#ffaeaf" d="M3 11V9q0-4 4-4h10q4 0 4 4v2Z"/><path d="M8 3v4m8-4v4M8 15h1m3 0h1m3 0h.2M8 18h1m3 0h1"/>',
star:'<path fill="#ffdf8b" d="m12 2 3 6 7 1-5 5 1.3 7-6.3-3-6.3 3L7 14 2 9l7-1Z"/>',
flower:'<path fill="#ffadba" d="M8 6c0-6 8-6 8 0 6-2 9 6 3 8 4 6-4 10-7 5-4 5-11 1-7-5C-1 12 1 4 8 6Z"/><circle cx="12" cy="11.5" r="3.4" fill="#ffde87"/>',
sprout:'<path fill="#abd48a" d="M12 16Q2 16 2 6q10 0 10 10Zm0-3Q12 3 22 3q0 10-10 10Z"/><path d="M12 13v8M6 21h12"/>',
bell:'<path fill="#ffe7ab" d="M5 10a7 7 0 0 1 14 0c0 6 3 5 2 8H3c-1-3 2-2 2-8Z"/><path d="M10 20q2 3 4 0M12 2v1"/>',
check:'<path d="m4 12 5 5 11-11" stroke-width="2.5"/>',
left:'<path d="m15 5-7 7 7 7"/>',
right:'<path d="m9 5 7 7-7 7"/>',
close:'<path d="m6 6 12 12M6 18 18 6"/>',
pen:'<path fill="#ffdf90" d="m4 15 12-12q2-2 5 1 2 2 0 4L9 20l-7 2Z"/><path d="M4 15l5 5m5-15 5 5"/>',
mail:'<rect x="2" y="5" width="20" height="15" fill="#fff6de" rx="3"/><path d="m3 7 9 7 9-7"/><path fill="#ff96ab" d="M12 17q-5-4-3-6 2-1 3 1 1-2 3-1 2 2-3 6Z"/>',
book:'<rect fill="#ffc3cc" x="4" y="2.5" width="16" height="19" rx="2.8"/><path d="M7 3v18m-5-5h3M2 8h3"/><path fill="#fff7d9" d="M13 15q-5-4-3-6 2-1 3 1 1-2 3-1 2 2-3 6Z"/>',
history:'<path d="M3 9a9 9 0 1 1 1 8M3 4v6h6m3-3v5l4 2"/>',
gift:'<path fill="#ffd29a" d="M4 9h16v12H4Z"/><path d="M2 8h20v4H2zM12 8v13M12 8C1 8 6-4 12 8c6-12 11 0 0 0Z" fill="#ffadb8"/>',
menu:'<g fill="#966552" stroke="none"><circle cx="4" cy="12" r="2.3"/><circle cx="12" cy="12" r="2.3"/><circle cx="20" cy="12" r="2.3"/></g>',
report:'<rect x="4" y="3" width="16" height="18.5" rx="3" fill="#efe7ff"/><path d="M8 17v-5m4 5V8m4 9v-3"/>',
bow:'<path fill="#ffa6b4" d="M11 10C1 2 2 7 2 12s1 7 9 2h2c8 5 9 3 9-2s1-10-9-2Z"/><path d="m11 14-4 7m6-7 5 7"/><circle cx="12" cy="12" r="3" fill="#ffc0c5"/>'
}
export function icon(key,size=22){return '<svg width="'+size+'" height="'+size+'" class="ui-icon" viewBox="0 0 24 24" stroke="#855647" stroke-width="1.65" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+(drawings[key==='chevron'?'right':key]||drawings.heart)+'</svg>'}
