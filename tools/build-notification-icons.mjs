// Draws the icons Android shows in reminders: ni_* (white shape for the status bar) and nt_* (colored sticker).
// Run the web app first, then: node tools/build-notification-icons.mjs <path to chrome> http://localhost:5179/index.html
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const [exe, url] = process.argv.slice(2);
const res = path.join(import.meta.dirname, '../android/app/src/main/res');
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'stride-icons-'));
const chrome = spawn(exe, ['--headless=new', '--remote-debugging-port=9378', '--user-data-dir=' + profile, '--no-first-run', 'about:blank'], {stdio: 'ignore'});
const wait = ms => new Promise(r => setTimeout(r, ms));
let page;
for (let i = 0; i < 40 && !page; i++) {
  await wait(250);
  page = await fetch('http://127.0.0.1:9378/json').then(r => r.json()).then(l => l.find(x => x.type === 'page')).catch(() => null);
}
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise(r => ws.onopen = r);
let id = 0;
const waiting = {};
ws.onmessage = m => { const d = JSON.parse(m.data); waiting[d.id]?.(d.result); };
const send = (method, params = {}) => new Promise(r => { waiting[++id] = r; ws.send(JSON.stringify({id, method, params})); });
const js = async expression => (await send('Runtime.evaluate', {expression, awaitPromise: true, returnByValue: true})).result.value;

await send('Emulation.setDeviceMetricsOverride', {width: 400, height: 400, deviceScaleFactor: 1, mobile: false});
await send('Emulation.setDefaultBackgroundColorOverride', {color: {r: 0, g: 0, b: 0, a: 0}});
await send('Page.navigate', {url});
while (!(await js(`typeof ICONS==='object'&&document.readyState==='complete'`))) await wait(300);
const names = await js(`(()=>{
  document.documentElement.dataset.theme='dark';document.body.replaceChildren(Object.assign(document.createElement('i'),{id:'one'}));
  document.head.append(Object.assign(document.createElement('style'),{textContent:'html,body{background:none!important;margin:0}#one{position:fixed;left:0;top:0;color:#fff}'}));
  return [...new Set([...ICONS,'mosque','bell','clock-countdown'])]})()`);

fs.mkdirSync(path.join(res, 'drawable-nodpi'), {recursive: true});
fs.mkdirSync(path.join(res, 'drawable-xxxhdpi'), {recursive: true});
for (const [cls, size, dir, pre] of [['ph', 96, 'drawable-xxxhdpi', 'ni_'], ['ph-duotone', 128, 'drawable-nodpi', 'nt_']])
  for (const n of names) {
    await js(`(async()=>{const e=document.getElementById('one');e.className='${cls} ph-${n}';e.style.fontSize='${size}px';await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))})()`);
    const shot = await send('Page.captureScreenshot', {format: 'png', clip: {x: 0, y: 0, width: size, height: size, scale: 1}});
    fs.writeFileSync(path.join(res, dir, pre + n.replaceAll('-', '_') + '.png'), Buffer.from(shot.data, 'base64'));
  }
console.log(names.length + ' icons drawn twice');
await send('Browser.close');
process.exit(0);
