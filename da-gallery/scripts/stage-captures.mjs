import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
const root=path.resolve(import.meta.dirname,'..');
const limit=Number(process.argv[2]||12)*1024*1024;
const tracked=new Set(execFileSync('git',['ls-files','--','dist/captures'],{cwd:root,encoding:'utf8',windowsHide:true}).trim().split(/\r?\n/).filter(Boolean));
const files=[];for(const category of ['original','redesigned'])for(const filename of fs.readdirSync(path.join(root,'dist/captures',category)).sort())files.push(`dist/captures/${category}/${filename}`);
const pending=files.filter(f=>!tracked.has(f));
if(process.argv[2]==='--status'){console.log(JSON.stringify({trackedCaptures:tracked.size,totalFiles:files.length,remainingFiles:pending.length}));process.exit(0);}
const selected=[];let bytes=0;for(const file of pending){const size=fs.statSync(path.join(root,file)).size;if(selected.length&&bytes+size>limit)break;selected.push(file);bytes+=size;}
if(selected.length)execFileSync('git',['add','--force','--',...selected],{cwd:root,windowsHide:true});
const remaining=pending.length-selected.length;
if(!remaining){const ignore=path.join(root,'.gitignore');fs.writeFileSync(ignore,fs.readFileSync(ignore,'utf8').replace(/^\/dist\/captures\/\r?\n/m,''));}
console.log(JSON.stringify({stagedFiles:selected.length,stagedMiB:Number((bytes/1048576).toFixed(2)),remainingFiles:remaining,totalFiles:files.length,allCapturesStaged:remaining===0}));
