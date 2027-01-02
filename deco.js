// joa-mod deco 1 1.0.0
(() => {
const KEY = 'xdeco', AI = ':is(.rounded-\\[4px_20px_20px_20px\\],.rounded-\\[0px_10px_10px_10px\\])', ME = '.rounded-\\[20px_20px_4px_20px\\]';
const SHAPE = [['', '기본'], ['8px', '각지게'], ['28px', '둥글게'], ['0', '네모']];
const LINE = [['', '기본'], ['solid', '실선'], ['dashed', '점선'], ['double', '두 줄']];
const COLOR = ['#1F1D27', '#8E5E3F', '#9C4F6B', '#55548F', '#3B6F8C', '#43735A'];
let st = { shape: '', line: '', color: COLOR[0] };
const css = document.createElement('style');
const paint = () => { css.textContent = `:root:root:root :is(${AI},${ME}){${st.shape ? `border-radius:${st.shape}!important;` : ''}${st.line ? `border:${st.line === 'double' ? 4 : 2}px ${st.line} ${st.color}!important;` : ''}}`; };
const pills = (k, list) => list.map(([v, n]) => `<button type="button" class="mpill" data-act="md:deco:${k}" data-arg="${v}" aria-pressed="${st[k] === v}">${n}</button>`).join('');
MODS.deco = {
  name: '말풍선 꾸미기', sub: '모든 방 말풍선에 들어가요',
  async init() { try { st = { ...st, ...JSON.parse(String(await getValue(KEY, '')) || '{}') }; } catch (_) {} document.documentElement.appendChild(css); paint(); },
  drop() { css.remove(); },
  page: () => `<div class="pg"><div class="pg-card"><div class="mrow"><b>모서리</b><div class="mpills">${pills('shape', SHAPE)}</div></div><div class="mrow"><b>테두리</b><div class="mpills">${pills('line', LINE)}</div></div>${st.line ? `<div class="mrow"><b>색</b><div class="mpills">${COLOR.map(c => `<button type="button" class="msw" data-act="md:deco:color" data-arg="${c}" style="background:${c}" aria-pressed="${st.color === c}" aria-label="${c}"></button>`).join('')}</div></div>` : ''}<small class="muted">시험용 · 버전 ${MODS.deco.v || ''}</small></div></div>`,
  async act(k, v, el, keep) { st[k] = v; paint(); keep(render); await setValue(KEY, JSON.stringify(st)); }
};
})();
