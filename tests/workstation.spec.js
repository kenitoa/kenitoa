import { expect, test } from '@playwright/test';
import { HOME, ORBIT_CENTER, cameraFrame, dot } from '../docs/model.js';

const canvas = page => page.locator('#viewport');
const active = page => page.locator('.disks [aria-current="true"]');
// Compare the rendered colors. GPU compositing can dither an unchanged pixel by one level.
async function sample(page,png) {
  return page.evaluate(async base64 => {
    const img = new Image();
    img.src = 'data:image/png;base64,'+base64;
    await img.decode();
    const surface = document.createElement('canvas');
    surface.width=96; surface.height=72;
    const ctx = surface.getContext('2d');
    ctx.drawImage(img,0,0,96,72);
    return Array.from(ctx.getImageData(0,0,96,72).data);
  },png.toString('base64'));
}
function difference(a,b) {
  return a.reduce((sum,value,i)=>sum+Math.abs(value-b[i]),0)/a.length;
}
async function pixels(page) {
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  const box = await canvas(page).boundingBox();
  const clip = {x:box.x+8,y:box.y+8,width:box.width-16,height:box.height-16};
  return sample(page,await page.screenshot({clip}));
}

test('shared disk addresses select the screen and record, including back and reload', async ({page}) => {
  await page.goto('/#librarian');
  await expect(canvas(page)).toBeVisible();
  await expect(active(page)).toHaveText('Librarian');
  await expect(page.getByRole('heading',{name:'AI Librarian Agent'})).toBeVisible();
  const library = await pixels(page);
  await page.getByRole('link',{name:'MuWorld',exact:true}).click();
  await expect(page).toHaveURL(/#muworld$/);
  await expect(page.locator('#muworld .primary')).toHaveAttribute('href','https://github.com/kenitoa/MuWorld');
  expect(difference(await pixels(page),library)).toBeGreaterThan(.5);
  await page.goBack();
  await expect(active(page)).toHaveText('Librarian');
  await page.reload();
  await expect(active(page)).toHaveText('Librarian');
});

test('the mesh responds to the keyboard, drag, zoom, wireframe and picking the physical disk', async ({page}) => {
  await page.goto('/');
  const view = canvas(page);
  await expect(view).toBeVisible();
  const bounds = await view.boundingBox();
  const home = await pixels(page);
  await view.press('ArrowRight');
  expect(difference(await pixels(page),home)).toBeGreaterThan(1);
  await view.press('Home');
  expect(difference(await pixels(page),home)).toBeLessThan(.15);
  await page.mouse.move(bounds.x+bounds.width*.5,bounds.y+bounds.height*.45);
  await page.mouse.down();
  await page.mouse.move(bounds.x+bounds.width*.24,bounds.y+bounds.height*.38,{steps:8});
  await page.mouse.up();
  expect(difference(await pixels(page),home)).toBeGreaterThan(1);
  await expect(active(page)).toHaveText('Campus');
  await page.locator('#reset').click();
  await page.locator('#zoom-in').click();
  expect(difference(await pixels(page),home)).toBeGreaterThan(1);
  await page.locator('#zoom-out').click();
  expect(difference(await pixels(page),home)).toBeLessThan(.15);
  await page.locator('#wire').click();
  await expect(page.locator('#wire')).toHaveAttribute('aria-pressed','true');
  expect(difference(await pixels(page),home)).toBeGreaterThan(1);
  await page.locator('#wire').click();
  const camera = cameraFrame(HOME,bounds.width/bounds.height);
  const disk = [1.61,.573,.92].map((value,i)=>value-ORBIT_CENTER[i]);
  await view.click({position:{
    x:bounds.width*(1+dot(disk,camera.right)/camera.halfX)/2,
    y:bounds.height*(1-dot(disk,camera.up)/camera.halfY)/2,
  }});
  await expect(active(page)).toHaveText('Librarian');
});

test('WebGL loss preserves the selected project, then restores the renderer', async ({page}) => {
  await page.goto('/#muworld');
  await expect(canvas(page)).toBeVisible();
  const loss = await canvas(page).evaluateHandle(c=>c.getContext('webgl').getExtension('WEBGL_lose_context'));
  await loss.evaluate(ext=>ext.loseContext());
  await expect(page.locator('#poster')).toBeVisible();
  await expect(page.locator('#view-controls')).toBeHidden();
  await page.getByRole('link',{name:'Librarian',exact:true}).click();
  await expect(page.locator('#poster')).toHaveAttribute('src',/workstation\.svg#librarian$/);
  await loss.evaluate(ext=>ext.restoreContext());
  await expect(canvas(page)).toBeVisible();
  await expect(active(page)).toHaveText('Librarian');
  await loss.dispose();
});

test('an interrupted first texture load cannot replace the restored renderer', async ({page}) => {
  let markRequested, allowResponse;
  const requested = new Promise(resolve=>{ markRequested=resolve; });
  const gate = new Promise(resolve=>{ allowResponse=resolve; });
  await page.route('**/media/campus.svg',async route => {
    markRequested();
    await gate;
    await route.continue();
  });
  await page.goto('/',{waitUntil:'domcontentloaded'});
  await requested;
  const loss = await canvas(page).evaluateHandle(c=>c.getContext('webgl').getExtension('WEBGL_lose_context'));
  try {
    await loss.evaluate(ext=>ext.loseContext());
    await expect(page.locator('#view-help')).toContainText('복구');
    await loss.evaluate(ext=>ext.restoreContext());
  } finally {
    allowResponse();
  }
  await expect(canvas(page)).toBeVisible();
  const before = await pixels(page);
  await canvas(page).press('ArrowRight');
  expect(difference(await pixels(page),before)).toBeGreaterThan(1);
  await loss.dispose();
});

test('the illustrated viewer works when WebGL is unavailable', async ({page}) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type,...args) {
      return type==='webgl' ? null : original.call(this,type,...args);
    };
  });
  await page.goto('/');
  await expect(page.locator('#poster')).toBeVisible();
  await expect(page.locator('#view-controls')).toBeHidden();
  const poster = page.locator('#poster');
  const image = async () => {
    await poster.evaluate(p=>p.decode());
    return sample(page,await poster.screenshot());
  };
  const first = await image();
  await page.getByRole('link',{name:'MuWorld',exact:true}).click();
  expect(difference(await image(),first)).toBeGreaterThan(.5);
  await expect(page.locator('#muworld')).toBeVisible();
});

test.describe('touch viewport', () => {
  test.use({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  test('pinch, reset, project selection and archive links work on mobile', async ({page,context}) => {
    await page.goto('/');
    await expect(canvas(page)).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(390);
    const base = await pixels(page);
    const box = await canvas(page).boundingBox(), x=box.x+box.width/2, y=box.y+box.height/2;
    const session = await context.newCDPSession(page);
    const contacts = dx => [{x:x-dx,y,id:1},{x:x+dx,y,id:2}];
    await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:contacts(35)});
    await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:contacts(64)});
    await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    expect(difference(await pixels(page),base)).toBeGreaterThan(1);
    await page.locator('#reset').tap();
    expect(difference(await pixels(page),base)).toBeLessThan(.15);
    await page.getByRole('link',{name:'Librarian',exact:true}).tap();
    await expect(page.locator('#librarian')).toBeVisible();
    await page.locator('.archive summary').nth(1).tap();
    await expect(page.getByRole('link',{name:/CozyNote/})).toBeVisible();
  });
});

test.describe('plain HTML', () => {
  test.use({javaScriptEnabled:false});
  test('a project deep link opens readable content and its repository', async ({page}) => {
    await page.goto('/#muworld');
    await expect(page.locator('#poster')).toBeVisible();
    await expect(page.locator('#view-controls')).toBeHidden();
    await expect(page.locator('#muworld .primary')).toBeVisible();
    await page.getByRole('link',{name:'Librarian',exact:true}).click();
    await expect(page).toHaveURL(/#librarian$/);
    await expect(page.locator('#librarian h3')).toBeInViewport();
  });
});
