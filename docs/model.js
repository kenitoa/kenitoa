// The cover, the WebGL scene and the GitHub STL use the same geometry.
/** @typedef {[number, number, number]} Vec3 */
/** @typedef {[number, number]} Vec2 */
/** @typedef {{points: Vec3[], normal: Vec3, color: string}} Face */
/** @typedef {{name: string, faces: Face[], disk?: boolean}} Part */
/** @typedef {{z: number, width: number, height: number, radius: number, y?: number}} Ring */

export const HOME = { yaw: 0.54, pitch: 0.29, zoom: 1 };
/** @type {Vec3} */
export const COVER_CENTER = [0.14, 1.40, 0.42];
/** @type {Vec3} */
export const ORBIT_CENTER = [-.30, 1.48, .62];
/** @type {Vec3} */
const LIGHT = [-0.39, 0.76, 0.52];
const shell = '#e4dcc4';
const trim = '#b3ac94';
const charcoal = '#343c37';
export const DISKS = {
  campus: { accent: '#c6ec8a', screen: 'media/campus.svg' },
  librarian: { accent: '#ffbf77', screen: 'media/librarian.svg' },
  muworld: { accent: '#e6aff1', screen: 'media/muworld.svg' },
};
/** @typedef {keyof typeof DISKS} DiskId */

/** @param {Vec3} a @param {Vec3} b */
export function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
/** @param {Vec3} a @param {Vec3} b @returns {Vec3} */
function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
/** @param {Vec3[]} points @param {string} color @returns {Face} */
function face(points, color) {
  const [x, y, z] = sub(points[1], points[0]);
  const [u, v, w] = sub(points[2], points[0]);
  const length = Math.hypot(y * w - z * v, z * u - x * w, x * v - y * u);
  return { points, color, normal: [(y * w - z * v) / length, (z * u - x * w) / length, (x * v - y * u) / length] };
}

/** @param {number} x @param {number} y @param {Ring} ring @returns {Vec3[]} */
function roundedRing(x, y, { z, width, height, radius, y: offset = 0 }) {
  /** @type {Vec3[]} */
  const points = [];
  const hw = width / 2, hh = height / 2;
  const corners = [[1, -1], [1, 1], [-1, 1], [-1, -1]];
  corners.forEach(([sx, sy], i) => {
    for (let step = 0; step <= 3; step++) {
      const angle = (i - 1 + step / 3) * Math.PI / 2;
      points.push([x + sx * (hw - radius) + radius * Math.cos(angle),
        y + offset + sy * (hh - radius) + radius * Math.sin(angle), z]);
    }
  });
  return points;
}

/** @param {string} name @param {Vec3[][]} rings @param {string} color @returns {Part} */
function loft(name, rings, color) {
  const faces = [face([...rings[0]].reverse(), color)];
  for (let layer = 1; layer < rings.length; layer++) {
    const back = rings[layer - 1], front = rings[layer];
    back.forEach((p, i) => {
      const next = (i + 1) % back.length;
      faces.push(face([p, back[next], front[next], front[i]], color));
    });
  }
  faces.push(face(rings[rings.length - 1], color));
  return { name, faces };
}

/** @param {string} name @param {number} x @param {number} y @param {Ring[]} rings @param {string} color */
function casework(name, x, y, rings, color) {
  return loft(name, rings.map(ring => roundedRing(x, y, ring)), color);
}

/** @param {string} name @param {Vec3} center @param {Vec3} size @param {string} color */
function box(name, [x, y, z], [w, h, d], color) {
  /** @param {number} depth @returns {Vec3[]} */
  const ring = depth => [[x-w/2,y-h/2,depth], [x+w/2,y-h/2,depth], [x+w/2,y+h/2,depth], [x-w/2,y+h/2,depth]];
  return loft(name, [ring(z-d/2), ring(z+d/2)], color);
}

/** @param {Part} part @param {(v:Vec3)=>Vec3} transform @returns {Part} */
function transformPart(part, transform) {
  return { name: part.name, faces: part.faces.map(f => face(f.points.map(transform), f.color)) };
}

// Coordinates on the disk are also used to export the native, Z-up GitHub model.
export function makeDisk() {
  /** @type {Vec2[]} */
  const outline = [[-.48,-.52],[.48,-.52],[.50,-.50],[.50,.38],[.36,.52],[-.47,.52],[-.50,.49],[-.50,-.50]];
  /** @param {number} z @returns {Vec3[]} */
  const ring = z => outline.map(([x, y]) => [x, y, z]);
  return [
    box('disk-back-hub', [0,.18,-.083], [.19,.13,.022], charcoal),
    box('disk-back-plate', [0,.18,-.065], [.47,.39,.026], '#a9af9f'),
    loft('disk-shell', [ring(-.059), ring(.059)], '#e98757'),
    box('disk-shutter', [.023,.333,.066], [.56,.37,.025], '#b6bcb0'),
    box('disk-window', [.17,.337,.080], [.12,.24,.013], charcoal),
    box('disk-label', [0,-.214,.061], [.76,.46,.025], '#f0e4c9'),
    box('disk-label-band', [0,-.056,.076], [.76,.085,.015], 'accent'),
    box('disk-title', [-.10,-.188,.076], [.43,.033,.016], charcoal),
    box('disk-rule', [-.145,-.285,.076], [.34,.022,.016], '#7b8270'),
    box('disk-write-protect', [-.39,-.419,.065], [.075,.072,.021], charcoal),
  ];
}

/** @param {number} width @param {number} height @param {number} radius @param {number} z @returns {Ring} */
const ring = (width, height, radius, z) => ({ width, height, radius, z });

export const DISPLAY = { x: -.36, y: 2.063, width: 2.045, height: 1.315, z: .855 };

export function makeWorkstation() {
  const x = -.33;
  const parts = [
    casework('rubber-foot', x, .125, [ring(2.38,.23,.07,-.91),ring(2.38,.23,.07,.74)], '#38413b'),
    casework('computer-base', x, .401, [ring(2.48,.50,.09,-1.02),ring(2.69,.52,.085,-.83),
      ring(2.69,.52,.085,.77),ring(2.55,.43,.06,.85)], trim),
    casework('case-seam', x, .67, [ring(2.55,.09,.033,-.87),ring(2.55,.09,.033,.75)], charcoal),
    casework('monitor-housing', x, 1.84, [ring(2.12,1.97,.17,-1.30),ring(2.52,2.23,.19,-1.09),
      ring(2.86,2.43,.17,.50),ring(2.84,2.41,.16,.68),ring(2.71,2.30,.13,.766)], shell),
  ];
  // Vents follow the slope of the right case wall on both sides.
  for (const side of [-1, 1]) {
    for (let i = 0; i < 9; i++) {
      const z = -.88 + i * .128;
      const wall = 1.26 + (z + 1.09) * .17 / 1.59;
      const vent = box(side < 0 ? 'left-vent' : 'right-vent', [0,2.38,z], [.018,.51,.048], '#676e62');
      parts.push(transformPart(vent, ([vx, vy, vz]) => [x + side * wall + vx + (vz-z)*side*.107, vy, vz]));
    }
  }
  // Rear ports and cover make the back legible when the camera is turned.
  parts.push(box('rear-io-panel', [x,1.13,-1.303], [1.44,.37,.047], charcoal));
  for (let i=0; i<3; i++) parts.push(box('rear-port', [x-.43+i*.43,1.14,-1.333], [.25,.095,.034], '#929c88'));
  parts.push(
    casework('display-rim', DISPLAY.x, DISPLAY.y, [ring(2.36,1.65,.17,.756),ring(2.33,1.62,.16,.813)], '#b5b39b'),
    casework('display-recess', DISPLAY.x, DISPLAY.y, [ring(2.26,1.55,.15,.814),ring(2.16,1.44,.13,.837)], '#46554a'),
    casework('display-glass', DISPLAY.x, DISPLAY.y, [ring(2.16,1.44,.13,.838),ring(2.10,1.37,.12,.853)], '#233b32')
  );
  const front = roundedRing(DISPLAY.x, DISPLAY.y, ring(DISPLAY.width,DISPLAY.height,.096,DISPLAY.z));
  parts.push({name:'phosphor-screen',faces:[face(front,'screen')]});
  parts.push(
    box('floppy-drive-bezel', [x+.57,.999,.771], [.96,.17,.05], '#a7a58d'),
    box('floppy-drive-slot', [x+.55,1.018,.804], [.75,.054,.025], '#35423a'),
    box('disk-eject', [x+.92,.956,.806], [.103,.036,.026], charcoal),
    box('power-switch', [x-.981,1.001,.792], [.177,.126,.067], '#f28a57'),
    box('power-led', [x-.77,1.004,.792], [.068,.045,.052], 'accent')
  );
  // Front grille and a three-stripe makers' mark.
  for (let i=0; i<6; i++) parts.push(box('lower-grille', [x-.99+i*.092,.401,.844], [.039,.15,.032], '#72786b'));
  ['#d87049','#c4aa64','#709983'].forEach((tone,i) => {
    parts.push(box('case-stripe',[x+.79+i*.094,.4,.851],[.075,.16,.026],tone));
  });

  const keyboard = [
    casework('keyboard-foot', x-.09,.105,[ring(2.58,.15,.05,1.14),ring(2.58,.15,.05,2.25)],charcoal),
    casework('keyboard-housing', x-.09,.218,[ring(2.74,.24,.08,1.09),ring(2.81,.27,.08,1.17),
      {...ring(2.81,.20,.062,2.24),y:-.043},{...ring(2.68,.145,.046,2.32),y:-.052}],shell),
    box('key-well',[x-.09,.301,1.73],[2.53,.046,.94],charcoal),
  ];
  // Individual keycaps, including the return key, arrows and a long space bar.
  for (let row=0; row<4; row++) {
    const widths = row===3 ? [.25,.25,1.02,.26,.22,.22] :
      (row===2 ? [.30,.19,.19,.19,.19,.19,.19,.19,.19,.32] :
        [.20,.20,.20,.20,.20,.20,.20,.20,.20,.20,.22]);
    let left = x-1.32;
    widths.forEach((w, col) => {
      const tone = (row===0 && col===0) || (row===2 && col===9) ? '#de8557' :
        row===0 || (row===3 && col!==2) ? '#9b9f8d' : '#e3ddc6';
      keyboard.push(box('keycap',[left+w/2,.369-row*.012,1.376+row*.235],[w,.10,.178],tone));
      left += w+.026;
    });
  }
  parts.push(...keyboard);

  const tilt = -.12, turn = -.16, scale = 1.08;
  for (const part of makeDisk()) {
    const placed = transformPart(part, ([a,b,c]) => {
      const y = b*Math.cos(tilt)-c*Math.sin(tilt), z = b*Math.sin(tilt)+c*Math.cos(tilt);
      return [1.61+scale*(a*Math.cos(turn)+z*Math.sin(turn)),.573+scale*y,
        .92+scale*(-a*Math.sin(turn)+z*Math.cos(turn))];
    });
    placed.disk = true;
    parts.push(placed);
  }
  return parts;
}

/** @param {number} yaw @param {number} pitch @returns {{right:Vec3,up:Vec3,eye:Vec3}} */
export function basis(yaw, pitch) {
  const s = Math.sin(yaw), c = Math.cos(yaw), p = Math.sin(pitch), h = Math.cos(pitch);
  return {right:[c,0,-s], up:[-s*p,h,-c*p], eye:[s*h,p,c*h]};
}

/** @param {typeof HOME} pose @param {number} aspect */
export function cameraFrame(pose,aspect) {
  const halfY = Math.max(2.36,2.66/aspect)/pose.zoom;
  return {...basis(pose.yaw,pose.pitch),halfY,halfX:halfY*aspect};
}

// Intersect the camera ray with the solid faces, so a disk hidden by the CRT cannot be clicked.
/** @param {Part[]} parts @param {ReturnType<typeof cameraFrame>} camera @param {number} x @param {number} y */
export function hitsDisk(parts,camera,x,y) {
  /** @type {Vec3} */
  const origin = [0,0,0];
  for (let i=0;i<3;i++) origin[i] = ORBIT_CENTER[i]+camera.right[i]*x*camera.halfX+camera.up[i]*y*camera.halfY;
  let nearest = -Infinity, disk = false;
  for (const part of parts) {
    for (const {points,normal} of part.faces) {
      const facing = dot(normal,camera.eye);
      if (facing<=.000001) continue;
      const depth = dot(sub(points[0],origin),normal)/facing;
      if (depth<=nearest) continue;
      /** @type {Vec3} */
      const hit = [origin[0]+depth*camera.eye[0],origin[1]+depth*camera.eye[1],origin[2]+depth*camera.eye[2]];
      const inside = points.every((p,i) => {
        const [a,b,c] = sub(points[(i+1)%points.length],p), [u,v,w] = sub(hit,p);
        return dot([b*w-c*v,c*u-a*w,a*v-b*u],normal)>=-.000001;
      });
      if (inside) { nearest = depth; disk = Boolean(part.disk); }
    }
  }
  return disk;
}

/** @param {string} color @param {Vec3} normal @returns {Vec3} */
export function litColor(color, normal) {
  const shade = .67 + .34 * Math.max(0, dot(normal,LIGHT)) + .055 * Math.max(0,normal[1]);
  const value = Number.parseInt(color.slice(1),16);
  return [((value>>16)&255)*shade/255,((value>>8)&255)*shade/255,(value&255)*shade/255];
}
