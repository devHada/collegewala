import {spawn} from 'node:child_process';
import net from 'node:net';

const children=[];
let stopping=false;
function stop(code=0){if(stopping)return;stopping=true;for(const child of children)if(child.exitCode===null)child.kill();setTimeout(()=>process.exit(code),250).unref()}
function start(args,label){const child=spawn(process.execPath,args,{cwd:process.cwd(),stdio:'inherit',env:process.env});children.push(child);child.on('error',error=>{console.error(`${label} failed to start: ${error.message}`);stop(1)});child.on('exit',(code,signal)=>{if(!stopping){if(code)console.error(`${label} exited (${signal||code})`);stop(code||1)}});return child}
process.on('SIGINT',()=>stop(0));process.on('SIGTERM',()=>stop(0));
async function apiAlreadyRunning(port){try{const response=await fetch(`http://127.0.0.1:${port}/api/status`,{signal:AbortSignal.timeout(1200)});return response.ok}catch{return false}}
function portAvailable(port){return new Promise(resolve=>{const probe=net.createServer();probe.once('error',()=>resolve(false));probe.listen(port,'127.0.0.1',()=>probe.close(()=>resolve(true)))});}
async function boot(){let port=Number(process.env.API_PORT||4174);if(!await apiAlreadyRunning(port)&&!await portAvailable(port)){const first=port;while(!await portAvailable(port))port++;console.log(`API port ${first} is occupied; using ${port}.`);process.env.API_PORT=String(port)}if(!await apiAlreadyRunning(port))start(['server.mjs'],'CollegeWalle API');start(['node_modules/vite/bin/vite.js','--host'],'Vite')}
boot().catch(error=>{console.error(`CollegeWalle could not start: ${error.message}`);stop(1)});
