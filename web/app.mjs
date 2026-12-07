import {adminApi} from './admin/commercial-api.mjs';
import {mountAdmin} from './admin/review-ui.mjs';
import {flow,apiRequest} from './client.mjs';
const $=id=>document.getElementById(id),show=value=>{$('result').textContent=typeof value==='string'?value:JSON.stringify(value,null,2)};
async function start(){
 const response=await fetch('./config.json',{cache:'no-store',credentials:'omit',redirect:'error'});
 if(!response.ok)throw Error('missing config');
 const cfg=await response.json();if(cfg.mode!=='admin'||cfg.redirect!==location.origin+location.pathname)throw Error('invalid config');
 const login=flow(cfg,sessionStorage);let access='';const args=new URLSearchParams(location.search);
 if(args.size){history.replaceState(null,'',location.pathname);access=await login.finish(args)}
 $('login').onclick=async()=>{try{location.assign(await login.begin())}catch{show('Không bắt đầu được đăng nhập.')}};
 $('logout').onclick=()=>{access='';location.replace(location.pathname)};
 if(!access){show('Đăng nhập để tiếp tục.');return}
 await mountAdmin(document,adminApi((path,options)=>apiRequest(path,access,options)));
}
start().catch(()=>{show('Không khởi tạo được giao diện.');$('login').onclick=()=>location.replace(location.pathname)});
