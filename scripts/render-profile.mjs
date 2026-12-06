import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';
import { COVER_CENTER, DISPLAY, DISKS, HOME, basis, dot, litColor, makeDisk, makeWorkstation } from '../docs/model.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = file => readFileSync(resolve(root, file), 'utf8').replaceAll('\r\n', '\n');
const check = process.argv.includes('--check');
function save(file, content) {
  const path = resolve(root,file);
  if (existsSync(path) && read(file)===content) return;
  if (check) throw new Error(`Regenerate ${file} with node scripts/render-profile.mjs`);
  writeFileSync(path,content);
}

const fmt = number => String(Number(number.toFixed(1)));
const vector = point => point.map(v => Number(v.toFixed(5))).join(' ');
const zUp = ([x, y, z]) => [x, -z, y];
function diskStl() {
  const lines = ['solid kenitoa_project_disk'];
  for (const part of makeDisk()) {
    for (const { points, normal } of part.faces) {
      for (let i = 1; i < points.length - 1; i++) {
        lines.push(`  facet normal ${vector(zUp(normal))}`, '    outer loop');
        for (const p of [points[0], points[i], points[i+1]]) lines.push(`      vertex ${vector(zUp(p))}`);
        lines.push('    endloop', '  endfacet');
      }
    }
  }
  return [...lines, 'endsolid kenitoa_project_disk', ''].join('\n');
}

const camera = basis(HOME.yaw, HOME.pitch);
function project(p) {
  const relative = p.map((n, i) => n - COVER_CENTER[i]);
  return [336 + 105 * dot(relative, camera.right), 226 - 105 * dot(relative, camera.up)];
}
const rgb = values => '#' + values.map(v => Math.round(Math.min(1,v)*255).toString(16).padStart(2,'0')).join('');
const coords = p => project(p).map(fmt).join(' ');
const screens = Object.fromEntries(Object.entries(DISKS).map(([id, disk]) => {
  const match = read('docs/'+disk.screen).match(/<\/title>([\s\S]+)<\/svg>/);
  if (!match) throw new Error(`Expected a titled SVG screen in ${disk.screen}`);
  return [id, match[1].trim()];
}));

function screenArtwork(switchable) {
  const {x,y,width:w,height:h,z} = DISPLAY;
  const a = project([x-w/2,y+h/2,z]), b = project([x+w/2,y+h/2,z]), c = project([x-w/2,y-h/2,z]);
  const matrix = [(b[0]-a[0])/320,(b[1]-a[1])/320,(c[0]-a[0])/204,(c[1]-a[1])/204,...a];
  const art = switchable ? Object.entries(screens).map(([id, svg]) => `<g class="art-${id}">${svg}</g>`).join('\n') : screens.campus;
  return `<g transform="matrix(${matrix.map(n => Number(n.toFixed(5))).join(' ')})" clip-path="url(#glass)">${art}</g>`;
}

function machine(switchable) {
  const palette = new Map();
  const alternate = new Map();
  const drawing = makeWorkstation().map(part => {
    // These details are fully behind the housing in the cover's fixed projection.
    if (/^(left-vent|rear-|disk-back-)/.test(part.name)) return '';
    const faces = [];
    for (const f of part.faces) {
      if (dot(f.normal, camera.eye) < .001) continue;
      if (f.color === 'screen') {
        faces.push(screenArtwork(switchable));
        continue;
      }
      const color = rgb(litColor(f.color === 'accent' ? DISKS.campus.accent : f.color,f.normal));
      const path = 'M'+f.points.map(coords).join(' ')+'Z';
      if (!palette.has(color)) palette.set(color,'p'+palette.size);
      const style = palette.get(color);
      if (switchable && f.color==='accent') {
        for (const id of ['librarian','muworld']) alternate.set(`#${id}:target~g .${style}`,rgb(litColor(DISKS[id].accent,f.normal)));
      }
      faces.push(`<path class="${style}" d="${path}"/>`);
    }
    return `<g data-part="${part.name}">${faces.join('')}</g>`;
  }).join('\n');
  const styles = [...palette].map(([color,key]) => `.${key}{fill:${color};stroke:${color}}`).join('');
  const variants = [...alternate].map(([selector,color]) => `${selector}{fill:${color};stroke:${color}}`).join('');
  return `<style>${styles}${variants}</style>${drawing}`;
}

const defs = `<defs>
  <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0v32" fill="none" stroke="#98ba9e" stroke-opacity=".105"/></pattern>
  <radialGradient id="halo"><stop stop-color="#314e3e"/><stop offset="1" stop-color="#172622"/></radialGradient>
  <radialGradient id="shade"><stop stop-color="#040c0a" stop-opacity=".65"/><stop offset="1" stop-color="#07110e" stop-opacity="0"/></radialGradient>
  <clipPath id="glass"><rect width="320" height="204" rx="14"/></clipPath>
</defs>`;
const mono = "ui-monospace,Consolas,'Liberation Mono',monospace";
const sans = "'Arial Black','Segoe UI',Arial,sans-serif";
const serif = "Georgia,'Times New Roman',serif";
const brand = `<path d="M0 3h20l6 6v20H0z" fill="#c4e999"/><path d="M5 3h11v8H5zm0 14h16v9H5z" fill="#1a2a23"/><path d="M8 20h10" stroke="#c4e999" stroke-width="2"/>`;
const tag = (x,y) => `<g transform="translate(${x} ${y})">${brand}<text x="40" y="24" fill="#e7eadd" font-family="${mono}" font-size="17" letter-spacing="1.8">KENITOA / DEVELOPER</text></g>`;
const button = (x,y) => `<g transform="translate(${x} ${y})"><rect width="188" height="44" rx="4" fill="#c4e999"/><text x="18" y="28" fill="#16271d" font-family="${mono}" font-size="16" font-weight="700">OPEN 3D VIEW</text><path d="M154 29l13-13m-10 0h10v10" fill="none" stroke="#16271d" stroke-width="2"/></g>`;
const crosses = `<g stroke="#9dc7a3" stroke-opacity=".6"><path d="M20 12v16m-8-8h16m494 0h16m-8-8v16M20 400v16m-8-8h16m494 0h16m-8-8v16"/></g>`;
function scene(switchable) {
  return `<ellipse cx="267" cy="335" rx="235" ry="77" fill="url(#shade)"/><g stroke-width=".52" stroke-linejoin="round">${machine(switchable)}</g>`;
}
function wrap(w,h,title,body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="title"><title id="title">${title}</title>\n${defs}\n${body}\n</svg>\n`;
}

const title = 'Kenitoa’s Workstation · 김동민의 3D 작업실';
const plate = scene(false);
const desktop = `<rect width="1200" height="476" rx="12" fill="#16241f"/>
<rect x="595" y="1" width="604" height="474" rx="11" fill="url(#halo)"/><rect x="596" y="1" width="603" height="474" rx="11" fill="url(#grid)"/>
<path d="M595 0v476M0 411h595" stroke="#a0bd9e" stroke-opacity=".22"/>
${tag(52,46)}
<text x="48" y="187" fill="#f0efe2" font-family="${sans}" font-size="99" font-weight="750" letter-spacing="-6">Kenitoa’s</text>
<text x="49" y="267" fill="#cae8b9" font-family="${serif}" font-size="91" font-style="italic" letter-spacing="-4">Workstation.</text>
${button(54,318)}
<text x="54" y="448" fill="#bbc9b9" font-family="${mono}" font-size="15" letter-spacing=".9">LOCAL AI  /  DESKTOP TOOLS  /  WEB 3D  /  GAMES</text>
<g transform="translate(622 22)">${crosses}${plate}</g>`;
const mobile = `<rect width="600" height="654" rx="12" fill="#16241f"/>
${tag(37,23)}
<text x="34" y="123" fill="#f0efe2" font-family="${sans}" font-size="68" font-weight="750" letter-spacing="-4">Kenitoa’s</text>
<text x="33" y="186" fill="#cae8b9" font-family="${serif}" font-size="72" font-style="italic" letter-spacing="-3">Workstation.</text>
<rect x="0" y="209" width="600" height="445" rx="10" fill="url(#halo)"/><rect y="209" width="600" height="445" fill="url(#grid)"/>
<g transform="translate(55 216) scale(.87)">${plate}</g>${button(36,589)}`;
const still = `<style>.art-librarian,.art-muworld{display:none}#librarian:target~g .art-campus,#muworld:target~g .art-campus{display:none}#librarian:target~g .art-librarian,#muworld:target~g .art-muworld{display:inline}</style>
<g id="librarian"/><g id="muworld"/><g>${scene(true)}</g>`;
save('docs/media/profile.svg',wrap(1200,476,title,desktop));
save('docs/media/profile-mobile.svg',wrap(600,654,title,mobile));
save('docs/media/workstation.svg',wrap(552,434,'디스켓과 키보드가 있는 CRT 컴퓨터',still));

const stl = diskStl();
save('assets/project-disk.stl', stl);
const readme = read('README.md');
const block = /<!-- model:start -->[\s\S]*?<!-- model:end -->/g;
if ([...readme.matchAll(block)].length !== 1) throw new Error('Expected exactly one README model block');
const fence = '```';
save('README.md', readme.replace(block, `<!-- model:start -->\n${fence}stl\n${stl}${fence}\n<!-- model:end -->`));
console.log(check ? 'Profile covers and native 3D model match their sources.' : 'Rendered covers, poster and GitHub disk model.');
