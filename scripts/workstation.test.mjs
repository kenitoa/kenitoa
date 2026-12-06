import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { DISKS, HOME, ORBIT_CENTER, cameraFrame, dot, hitsDisk, makeDisk, makeWorkstation } from '../docs/model.js';

const read = file => readFileSync(new URL('../'+file,import.meta.url),'utf8');
const parts = makeWorkstation();

test('all model faces have finite vertices, consistent winding and unit normals', () => {
  for (const part of parts) {
    for (const {points,normal} of part.faces) {
      assert.ok(points.length>=3,part.name);
      assert.ok(points.flat().every(Number.isFinite),part.name);
      assert.ok(Math.abs(Math.hypot(...normal)-1)<1e-6,part.name);
      for (let i=1; i<points.length-1; i++) {
        const a=points[i].map((n,j)=>n-points[0][j]), b=points[i+1].map((n,j)=>n-points[0][j]);
        const cross=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
        assert.ok(dot(cross,normal)>1e-9,'Degenerate or reversed triangle in '+part.name);
      }
    }
  }
});

test('native GitHub model matches the standalone STL and has closed component boundaries', () => {
  const stl = read('assets/project-disk.stl').replaceAll('\r\n','\n');
  const embedded = read('README.md').replaceAll('\r\n','\n').match(/^```stl\n([\s\S]+?)^```$/m);
  assert.equal(embedded?.[1],stl);
  const triangles = [...stl.matchAll(/facet normal [^\n]+\n\s+outer loop\n((?:\s+vertex [^\n]+\n){3})\s+endloop\n\s+endfacet/g)];
  const diskFacets = makeDisk().flatMap(part=>part.faces).reduce((sum,f)=>sum+f.points.length-2,0);
  assert.equal(triangles.length,diskFacets);
  const edges = new Map();
  for (const [, vertices] of triangles) {
    const v = vertices.trim().split('\n').map(line=>line.trim().slice(7));
    v.forEach((p,i)=>{
      const next=v[(i+1)%3];
      const key = [p,next].sort().join('/');
      const edge = edges.get(key) ?? {count:0,balance:0};
      edge.count++;
      edge.balance+=p<next ? 1 : -1;
      edges.set(key,edge);
    });
  }
  for (const [key,edge] of edges) assert.deepEqual(edge,{count:2,balance:0},key);
});

test('disk picking follows camera projection, zoom and occlusion', () => {
  for (const aspect of [.87,1.8]) {
    for (const zoom of [.68,1,1.8]) {
      const camera = cameraFrame({...HOME,zoom},aspect);
      const relative = [1.61,.573,.92].map((n,i)=>n-ORBIT_CENTER[i]);
      assert.equal(hitsDisk(parts,camera,dot(relative,camera.right)/camera.halfX,dot(relative,camera.up)/camera.halfY),true);
      assert.equal(hitsDisk(parts,camera,0,0),false);
      assert.equal(hitsDisk(parts,camera,-2,2),false);
    }
  }
  const camera = cameraFrame(HOME,1.5);
  const tile = distance => [[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>ORBIT_CENTER.map(
    (value,i)=>value+camera.right[i]*x+camera.up[i]*y+camera.eye[i]*distance));
  const front = {name:'case',faces:[{points:tile(1),normal:camera.eye}]};
  const behind = {name:'disk',disk:true,faces:[{points:tile(0),normal:camera.eye}]};
  for (const order of [[front,behind],[behind,front]]) assert.equal(hitsDisk(order,camera,0,0),false);
});

test('every project deep link has a static record, selector, screen and fallback artwork', () => {
  const html = read('docs/index.html'), readme = read('README.md'), poster = read('docs/media/workstation.svg');
  for (const [id,disk] of Object.entries(DISKS)) {
    assert.ok(html.includes('class="record" id="'+id+'"'));
    assert.ok(html.includes('href="#'+id+'" data-disk="'+id+'"'));
    assert.ok(readme.includes('https://kenitoa.github.io/kenitoa/#'+id));
    assert.ok(read('docs/'+disk.screen).includes('<title'));
    assert.ok(poster.includes('class="art-'+id+'"'));
  }
});
