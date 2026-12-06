import { DISKS, HOME } from './model.js';
import { createRenderer, loadScreens } from './webgl.js';

/** @template {Element} T @param {string} id @param {{new(): T}} type @returns {T} */
function element(id, type) {
  const node = document.getElementById(id);
  if (!(node instanceof type)) throw new Error('Missing workstation element: '+id);
  return node;
}

const stage = element('stage', HTMLElement);
const canvas = element('viewport', HTMLCanvasElement);
const poster = element('poster', HTMLImageElement);
const help = element('view-help', HTMLElement);
const controls = element('view-controls', HTMLElement);
const zoomIn = element('zoom-in', HTMLButtonElement), zoomOut = element('zoom-out', HTMLButtonElement);
const wireButton = element('wire', HTMLButtonElement);
const selectors = document.querySelectorAll('.disks a');
/** @type {import('./model.js').DiskId} */
let selected = 'campus';
/** @type {ReturnType<typeof createRenderer> | null} */
let renderer = null;
let pose = {...HOME}, wire = false, frame = 0, initVersion = 0;
const limits = { min: .68, max: 1.8 };

/** @param {string} value @returns {value is import('./model.js').DiskId} */
function isDisk(value) { return Object.hasOwn(DISKS, value); }

function redraw() {
  if (frame || !renderer) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    renderer?.draw(pose,selected,wire);
  });
}

/** @param {import('./model.js').DiskId} id */
function select(id) {
  selected = id;
  for (const key of Object.keys(DISKS)) element(key,HTMLElement).hidden = key!==id;
  for (const link of selectors) {
    if (link.getAttribute('href')==='#'+id) link.setAttribute('aria-current','true');
    else link.removeAttribute('aria-current');
  }
  poster.src = 'media/workstation.svg#'+id;
  const title = element(id,HTMLElement).querySelector('h3')?.textContent;
  poster.alt = title+' 디스켓을 넣은 레트로 워크스테이션';
  redraw();
}

function fromAddress() {
  const id = location.hash.slice(1);
  if (isDisk(id)) select(id);
  else if (!id) select('campus');
}
/** @param {import('./model.js').DiskId} id */
function openDisk(id) {
  if (location.hash!=='#'+id) history.pushState(null,'','#'+id);
  select(id);
}
select(selected);
fromAddress();
for (const link of selectors) {
  if (!(link instanceof HTMLAnchorElement)) continue;
  link.addEventListener('click', event => {
    if (event.button!==0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const id = link.hash.slice(1);
    if (!isDisk(id)) return;
    event.preventDefault();
    openDisk(id);
  });
}
window.addEventListener('popstate',fromAddress);
window.addEventListener('hashchange',fromAddress);
// A direct README link opens on the instrument. Without JS the same anchor opens its text.
const arrival = location.hash.slice(1);
if (isDisk(arrival)) {
  window.addEventListener('load',() => {
    if (location.hash==='#'+arrival) element('featured',HTMLElement).scrollIntoView({block:'start'});
  },{once:true});
}

/** @param {number} value @param {number} min @param {number} max */
const clamp = (value,min,max) => Math.max(min,Math.min(max,value));
/** @param {number} value */
function zoom(value) {
  pose.zoom = clamp(value,limits.min,limits.max);
  zoomIn.disabled = pose.zoom>=limits.max;
  zoomOut.disabled = pose.zoom<=limits.min;
  redraw();
}
/** @param {number} dx @param {number} dy */
function orbit(dx,dy) {
  pose.yaw = (pose.yaw+dx)%(2*Math.PI);
  pose.pitch = clamp(pose.pitch+dy,-.22,1.29);
  redraw();
}
function reset() {
  pose = {...HOME};
  zoom(HOME.zoom);
}
zoomIn.addEventListener('click',() => zoom(pose.zoom*1.16));
zoomOut.addEventListener('click',() => zoom(pose.zoom/1.16));
element('reset',HTMLButtonElement).addEventListener('click',reset);
wireButton.addEventListener('click',() => {
  wire = !wire;
  wireButton.setAttribute('aria-pressed',String(wire));
  redraw();
});
canvas.addEventListener('keydown',event => {
  if (event.altKey || event.metaKey || event.ctrlKey) return;
  switch (event.key) {
    case 'ArrowLeft': orbit(-.13,0); break;
    case 'ArrowRight': orbit(.13,0); break;
    case 'ArrowUp': orbit(0,.10); break;
    case 'ArrowDown': orbit(0,-.10); break;
    case '+': case '=': zoom(pose.zoom*1.12); break;
    case '-': case '_': zoom(pose.zoom/1.12); break;
    case 'Home': reset(); break;
    default: return;
  }
  event.preventDefault();
});
canvas.addEventListener('wheel',event => {
  // The page still scrolls until the visitor engages the viewport.
  if (document.activeElement!==canvas) return;
  event.preventDefault();
  const unit = event.deltaMode===1 ? 16 : event.deltaMode===2 ? canvas.clientHeight : 1;
  zoom(pose.zoom*Math.exp(-clamp(event.deltaY*unit,-180,180)*.0025));
},{passive:false});

/** @typedef {{x:number,y:number}} Point */
/** @type {Map<number,Point>} */
const pointers = new Map();
/** @type {(Point & {id:number}) | null} */
let tap = null;
/** @param {Point[]} points */
const span = ([a,b]) => Math.hypot(a.x-b.x,a.y-b.y);
canvas.addEventListener('pointerdown', event => {
  if (event.button!==0) return;
  canvas.focus({preventScroll:true});
  canvas.setPointerCapture(event.pointerId);
  pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
  tap = pointers.size===1 ? {id:event.pointerId,x:event.clientX,y:event.clientY} : null;
});
canvas.addEventListener('pointermove',event => {
  const old = pointers.get(event.pointerId);
  if (!old) return;
  if (tap && Math.hypot(event.clientX-tap.x,event.clientY-tap.y)<5) return;
  tap=null;
  const before = [...pointers.values()];
  pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
  if (pointers.size===1) orbit((old.x-event.clientX)*.009,(event.clientY-old.y)*.007);
  if (pointers.size===2 && span(before)>1) zoom(pose.zoom*span([...pointers.values()])/span(before));
});
canvas.addEventListener('pointerup',event => {
  if (tap?.id===event.pointerId && Math.hypot(event.clientX-tap.x,event.clientY-tap.y)<5) {
    const bounds = canvas.getBoundingClientRect();
    const x = 2*(event.clientX-bounds.left)/bounds.width-1, y = 1-2*(event.clientY-bounds.top)/bounds.height;
    if (renderer?.hitDisk(pose,x,y)) {
      const ids = Object.keys(DISKS).filter(isDisk);
      openDisk(ids[(ids.indexOf(selected)+1)%ids.length]);
    }
  }
  pointers.delete(event.pointerId);
  tap=null;
});
for (const type of /** @type {const} */ (['pointercancel','lostpointercapture'])) {
  canvas.addEventListener(type,event => { pointers.delete(event.pointerId); tap=null; });
}

function resize() {
  if (!renderer) return;
  const ratio = Math.min(window.devicePixelRatio || 1,2);
  const w = Math.max(1,Math.round(canvas.clientWidth*ratio)), h = Math.max(1,Math.round(canvas.clientHeight*ratio));
  if (canvas.width!==w || canvas.height!==h) { canvas.width=w; canvas.height=h; }
  redraw();
}
new ResizeObserver(resize).observe(stage);
window.addEventListener('resize',resize);

/** @param {string} message */
function showPoster(message) {
  pointers.clear();
  tap=null;
  if (document.activeElement===canvas || controls.contains(document.activeElement)) {
    const link = document.querySelector('.disks [aria-current="true"]');
    if (link instanceof HTMLElement) link.focus({preventScroll:true});
  }
  poster.hidden=false; canvas.hidden=true; controls.hidden=true;
  stage.dataset.renderer='poster';
  help.textContent=message;
}
async function initialize() {
  const version = ++initVersion;
  try {
    const gl = canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});
    if (!gl) { showPoster('이 브라우저에서는 일러스트로 표시합니다.'); return; }
    const screens = await loadScreens();
    if (version!==initVersion || gl.isContextLost()) return;
    renderer=createRenderer(gl,screens);
    canvas.hidden=false; poster.hidden=true; controls.hidden=false;
    stage.dataset.renderer='webgl';
    help.textContent=matchMedia('(pointer: coarse)').matches
      ? '한 손가락 회전 · 두 손가락 확대 · 디스켓 터치로 작품 전환'
      : '드래그·방향키로 회전 · 디스켓 클릭으로 작품 전환';
    resize();
  } catch (error) {
    if (version!==initVersion) return;
    console.warn('Workstation renderer unavailable',error);
    showPoster('3D 화면을 열 수 없어 일러스트로 표시합니다.');
  }
}
canvas.addEventListener('webglcontextlost',event => {
  event.preventDefault();
  ++initVersion;
  renderer?.dispose();
  renderer=null;
  showPoster('3D 연결을 복구하는 동안 일러스트로 표시합니다.');
});
canvas.addEventListener('webglcontextrestored',initialize);
initialize();
