import {fork} from 'node:child_process';
import path from 'node:path';
const root=import.meta.dirname;
const server=path.join(root,'da-prototype/scripts/serve.mjs');
const children=[fork(server,[path.join(root,'da-prototype/dist'),'4173'],{windowsHide:true,stdio:'inherit'}),fork(server,[path.join(root,'da-gallery/dist'),'4174'],{windowsHide:true,stdio:'inherit'})];
console.log('DA prototype: http://127.0.0.1:4173\nComparison gallery: http://127.0.0.1:4174\nPress Ctrl+C to stop both servers.');
process.on('SIGINT',()=>{children.forEach(c=>c.kill());process.exit();});
process.on('SIGTERM',()=>{children.forEach(c=>c.kill());process.exit();});
