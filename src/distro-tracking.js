const keys=["utm_source","utm_medium","utm_campaign","utm_content"];
const product=document.body.dataset.product;
const campaign=document.body.dataset.campaign;
const allowed=/^[a-zA-Z0-9_.-]{1,90}$/;
const params=new URLSearchParams(location.search);
let attribution={};
try { attribution=JSON.parse(sessionStorage.getItem("tfm_distro_utm")||"{}"); } catch {}
if(keys.some(k=>params.has(k))){
 attribution={};
 for(const k of keys){const v=params.get(k);if(v&&allowed.test(v))attribution[k]=v}
 try {sessionStorage.setItem("tfm_distro_utm",JSON.stringify(attribution))} catch {}
}
if(!attribution||typeof attribution!=="object")attribution={};
const qa=attribution.utm_source==="qa"||params.get("qa")==="1";
const attrs=Object.fromEntries(keys.filter(k=>allowed.test(attribution[k]||"")).map(k=>[k,attribution[k]]));
function event(name, item=product){
 if(!item||qa)return;
 window.dataLayer=window.dataLayer||[];
 window.dataLayer.push({event:name,product_id:item,...attrs});
 // Connect these events to a consent-managed GA4/GTM tag; do not send twice.
}
export function track(name){event(name)}
export function localDownload(filename,text) {
 const url=URL.createObjectURL(new Blob([text],{type:"text/plain;charset=utf-8"}));
 const link=document.createElement("a");link.href=url;link.download=filename;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
document.querySelectorAll("[data-buy]").forEach(link=>{
 const u=new URL(link.href);
 const defaults={utm_source:"floydmethod",utm_medium:"referral",utm_campaign:link.dataset.campaign||campaign,utm_content:link.dataset.buy};
 for(const key of keys)if(attrs[key]||defaults[key])u.searchParams.set(key,attrs[key]||defaults[key]);
 if(qa)u.searchParams.set("utm_source","qa");
 link.href=u.toString();link.addEventListener("click",()=>event("gumroad_outbound_click",link.dataset.product||product));
});
document.querySelectorAll("[data-sample]").forEach(link=>link.addEventListener("click",()=>event("sample_download")));
