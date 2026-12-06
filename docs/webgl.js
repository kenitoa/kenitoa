import { DISKS, DISPLAY, ORBIT_CENTER, cameraFrame, hitsDisk, litColor, makeWorkstation } from './model.js';

// An orthographic camera keeps the computer readable from the front and rear.
const vertexSource = [
  'attribute vec3 aPosition, aColor;',
  'attribute vec2 aUV;',
  'attribute float aMaterial;',
  'uniform vec3 uRight, uUp, uEye, uCenter;',
  'uniform vec2 uScale;',
  'varying vec3 color; varying vec2 uv; varying float material;',
  'void main() {',
  '  vec3 p = aPosition - uCenter;',
  '  gl_Position = vec4(dot(p,uRight)*uScale.x, dot(p,uUp)*uScale.y, -dot(p,uEye)/12.0, 1.0);',
  '  color=aColor; uv=aUV; material=aMaterial;',
  '}',
].join('\n');
const fragmentSource = [
  'precision mediump float;',
  'uniform sampler2D uScreen; uniform vec3 uAccent; uniform float uMode;',
  'varying vec3 color; varying vec2 uv; varying float material;',
  'void main() {',
  '  if (material > 2.5) {',
  '    vec2 p = 2.0*uv - 1.0;',
  '    gl_FragColor = vec4(0.016,0.039,0.028,0.47*(1.0-smoothstep(0.04,1.0,dot(p,p))));',
  '  } else if (uMode > 1.5) { gl_FragColor = vec4(uAccent*.86,1.0);',
  '  } else if (uMode > .5) { gl_FragColor = vec4(.075+color*.10,1.0);',
  '  } else if (material > 1.5) {',
  '    vec3 display = texture2D(uScreen,uv).rgb;',
  '    gl_FragColor = vec4(display * (.974+.026*cos(uv.y*490.0)),1.0);',
  '  } else { gl_FragColor = vec4(material > .5 ? color*uAccent : color,1.0); }',
  '}',
].join('\n');

/** @param {import('./model.js').Part[]} parts */
function geometry(parts) {
  // Each vertex stores position, diffuse color, texture coordinates and material.
  /** @type {number[]} */
  const solid = [];
  /** @type {number[]} */
  const edges = [];
  /** @param {number} x @param {number} z @param {number} w @param {number} d */
  function shadow(x, z, w, d) {
    const corners = [[0,0],[1,0],[1,1],[0,1]];
    for (const i of [0,2,1,0,3,2]) {
      const [u,v] = corners[i];
      solid.push(x+(u-.5)*w,.003,z+(v-.5)*d,0,0,0,u,v,3);
    }
  }
  shadow(-.31,-.03,3.75,3.35);
  shadow(-.42,1.72,3.34,1.78);
  shadow(1.60,.94,1.32,.71);
  const shadowCount = solid.length/9;
  for (const part of parts) {
    for (const f of part.faces) {
      const material = f.color==='screen' ? 2 : Number(f.color==='accent');
      const rgb = litColor(material ? '#ffffff' : f.color,f.normal);
      const vertices = f.points.map(p => [
        ...p,...rgb,(p[0]-DISPLAY.x)/DISPLAY.width+.5,.5-(p[1]-DISPLAY.y)/DISPLAY.height,material,
      ]);
      for (let i=1;i<vertices.length-1;i++) solid.push(...vertices[0],...vertices[i],...vertices[i+1]);
      for (let i=0;i<vertices.length;i++) edges.push(...vertices[i],...vertices[(i+1)%vertices.length]);
    }
  }
  return { data:new Float32Array([...solid,...edges]), shadowCount, solidCount:solid.length/9, edgeCount:edges.length/9 };
}

/** @param {string} src */
async function loadScreen(src) {
  const image = new Image();
  image.src = new URL(src, import.meta.url).href;
  await image.decode();
  return image;
}

/** @param {WebGLRenderingContext} gl @param {number} type @param {string} source */
function compile(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error('Shader allocation failed');
  gl.shaderSource(shader,source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error('Shader compilation failed: '+log);
  }
  return shader;
}

export function loadScreens() {
  return Promise.all(Object.values(DISKS).map(disk => loadScreen(disk.screen)));
}

/** @param {WebGLRenderingContext} gl @param {HTMLImageElement[]} images */
export function createRenderer(gl,images) {
  const program = gl.createProgram(), buffer = gl.createBuffer();
  /** @type {WebGLTexture[]} */
  const textures = [];
  function dispose() {
    textures.forEach(t => gl.deleteTexture(t));
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
  }
  try {
    if (!program || !buffer) throw new Error('WebGL resource allocation failed');
    for (const [type, src] of /** @type {[number,string][]} */ ([[gl.VERTEX_SHADER,vertexSource],[gl.FRAGMENT_SHADER,fragmentSource]])) {
      const shader = compile(gl,type,src);
      gl.attachShader(program,shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw new Error('Shader link failed: '+gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const parts = makeWorkstation(), mesh = geometry(parts);
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.bufferData(gl.ARRAY_BUFFER,mesh.data,gl.STATIC_DRAW);
    for (const [name,size,offset] of /** @type {[string,number,number][]} */ ([
      ['aPosition',3,0],['aColor',3,3],['aUV',2,6],['aMaterial',1,8],
    ])) {
      const location = gl.getAttribLocation(program,name);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location,size,gl.FLOAT,false,36,offset*4);
    }
    for (const image of images) {
      const texture = gl.createTexture();
      if (!texture) throw new Error('Texture allocation failed');
      textures.push(texture);
      gl.bindTexture(gl.TEXTURE_2D,texture);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
    }
    const uniform = (/** @type {string} */ name) => gl.getUniformLocation(program,name);
    const right = uniform('uRight'), up = uniform('uUp'), eye = uniform('uEye');
    const scale = uniform('uScale'), accent = uniform('uAccent'), mode = uniform('uMode');
    gl.uniform1i(uniform('uScreen'),0);
    gl.uniform3fv(uniform('uCenter'),ORBIT_CENTER);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0,0,0,0);
    const ids = Object.keys(DISKS);
    return {
      dispose,
      /** @param {typeof import('./model.js').HOME} pose @param {number} x @param {number} y */
      hitDisk(pose,x,y) {
        return hitsDisk(parts,cameraFrame(pose,gl.drawingBufferWidth/gl.drawingBufferHeight),x,y);
      },
      /** @param {{yaw:number,pitch:number,zoom:number}} pose @param {import('./model.js').DiskId} id @param {boolean} wire */
      draw(pose, id, wire) {
        const {drawingBufferWidth:w,drawingBufferHeight:h} = gl;
        if (!w || !h) return;
        const b = cameraFrame(pose,w/h);
        gl.viewport(0,0,w,h);
        gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
        gl.uniform3fv(right,b.right); gl.uniform3fv(up,b.up); gl.uniform3fv(eye,b.eye);
        gl.uniform2f(scale,1/b.halfX,1/b.halfY);
        const color = parseInt(DISKS[id].accent.slice(1),16);
        gl.uniform3f(accent,(color>>16)/255,((color>>8)&255)/255,(color&255)/255);
        gl.bindTexture(gl.TEXTURE_2D,textures[ids.indexOf(id)]);
        gl.depthMask(false);
        gl.uniform1f(mode,0);
        gl.drawArrays(gl.TRIANGLES,0,mesh.shadowCount);
        gl.depthMask(true);
        if (wire) {
          gl.uniform1f(mode,1);
          gl.enable(gl.POLYGON_OFFSET_FILL);
          gl.polygonOffset(1,1);
        }
        gl.drawArrays(gl.TRIANGLES,mesh.shadowCount,mesh.solidCount-mesh.shadowCount);
        if (wire) {
          gl.disable(gl.POLYGON_OFFSET_FILL);
          gl.uniform1f(mode,2);
          gl.drawArrays(gl.LINES,mesh.solidCount,mesh.edgeCount);
        }
      },
    };
  } catch (error) {
    dispose();
    throw error;
  }
}
