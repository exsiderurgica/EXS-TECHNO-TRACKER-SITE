// Approximate public totals; independent of MT4. No cookies or account IDs.
const API="https://abacus.jasoncameron.dev";
const NS="exsiderurgica-exs-techno-tracker-site-7c4f29";
const SESSION="exs-tracker-visit-v1",CACHE="exs-tracker-counts-v1";
const ids={visits:"visitCount",downloads:"downloadCount"};
const $=id=>document.getElementById(id);
const state={visits:null,downloads:null},fresh={visits:false,downloads:false};
let unconfirmed=false;
function status(){
 const ready=Object.keys(ids).every(k=>fresh[k]);
 $("statsRetry").hidden=ready&&!unconfirmed;
 $("statsStatus").textContent=ready?(unconfirmed?"An increment could not be confirmed.":""):"Statistics temporarily unavailable or loading; older values may be shown.";
}
function cache(){try{return JSON.parse(localStorage.getItem(CACHE)||"{}")}catch{return {}}}
function display(key,n,live){
 if(!Number.isSafeInteger(n)||n<0)return;
 state[key]=n;fresh[key]=live;
 $(ids[key]).textContent=new Intl.NumberFormat("en-US").format(n);
 if(live){try{localStorage.setItem(CACHE,JSON.stringify({...cache(),[key]:n}))}catch{}}
}
async function request(key,action){
 const c=new AbortController(),timer=setTimeout(()=>c.abort(),8000);
 try{
 const r=await fetch(API+"/"+action+"/"+NS+"/"+key,{cache:"no-store",signal:c.signal,referrerPolicy:"no-referrer"});
 if(action==="get"&&r.status===404&&state[key]===null)return 0;
 if(!r.ok)throw Error("Counter HTTP "+r.status);
 const data=await r.json();const n=typeof data.value==="string"&&/^\d+$/.test(data.value)?Number(data.value):data.value;
 if(!Number.isSafeInteger(n)||n<0)throw Error("Invalid counter");
 return n;
 }finally{clearTimeout(timer)}
}
async function read(key){try{display(key,await request(key,"get"),true)}catch{fresh[key]=false}status()}
async function hit(key){
 try{display(key,await request(key,"hit"),true);return true}
 catch{unconfirmed=true;await read(key);return false}
 finally{status()}
}
async function visit(){
 let counted=false;
 try{counted=sessionStorage.getItem(SESSION)==="1";if(!counted)sessionStorage.setItem(SESSION,"1")}catch{}
 if(counted)return read("visits");
 // Do not retry increments after an uncertain network response.
 await hit("visits");
}
let queue=Promise.resolve();
window.addEventListener("tracker-download-started",()=>{queue=queue.then(()=>hit("downloads"))});
$("statsRetry").addEventListener("click",async()=>{$("statsRetry").disabled=true;await Promise.all(Object.keys(ids).map(read));$("statsRetry").disabled=false});
const saved=cache();for(const key of Object.keys(ids))if(Number.isSafeInteger(saved[key])&&saved[key]>=0)display(key,saved[key],false);
void Promise.all([visit(),read("downloads")]).then(status);
