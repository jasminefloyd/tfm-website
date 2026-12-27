import {timeSpace} from "./distro-core.js";
import {track,localDownload} from "./distro-tracking.js";
const form=document.querySelector("#daycare-form"), err=document.querySelector("#daycare-error"), download=document.querySelector("#download-daycare");
const fields=["home","shared","exclusive","hours","days"];
const get=id=>document.getElementById(id);
const fmt=x=>x.toLocaleString("en-US",{maximumFractionDigits:2}), pct=x=>(x*100).toFixed(2)+"%";
let last=null,started=false;
function clearResult(){
 last=null;download.disabled=true;
 for(const id of ["daycare-result","available","shared-result","exclusive-result","daycare-math"])get(id).textContent="—";
}
function render(x,r){get("daycare-result").textContent=pct(r.rate);get("available").textContent=fmt(r.available);get("shared-result").textContent=pct(r.sharedRate);get("exclusive-result").textContent=pct(r.exclusiveRate);get("daycare-math").textContent=fmt(x.shared)+" ÷ "+fmt(x.home)+" × "+fmt(x.hours)+" ÷ "+fmt(r.available)+" + "+fmt(x.exclusive)+" ÷ "+fmt(x.home)+" = "+pct(r.rate);get("daycare-scope").textContent="Estimate based on your inputs, not a dollar deduction or eligibility decision. For uneven room use, changes of space/home, or unusual circumstances, calculate separately and seek tax advice."}
form.addEventListener("input",()=>{if(!started){started=true;track("tool_start")}clearResult();err.hidden=true;});
form.addEventListener("submit",e=>{e.preventDefault();if(!started){started=true;track("tool_start")}try{
 const x=Object.fromEntries(fields.map(k=>[k,get(k).value.trim()===""?NaN:Number(get(k).value)]));
 const r=timeSpace(x);last={x,r};render(x,r);err.hidden=true;download.disabled=false;track("tool_complete");
 }catch(e){clearResult();err.textContent=e.message;err.hidden=false}});
form.addEventListener("reset",()=>{clearResult();err.hidden=true;started=false;get("daycare-result").textContent="11.42%";get("available").textContent="8,760";get("shared-result").textContent="11.42%";get("exclusive-result").textContent="0.00%";get("daycare-math").textContent="800 ÷ 2,000 × 2,500 ÷ 8,760 = 11.42%";get("daycare-scope").textContent="Fictional example, not a determination of tax eligibility or a dollar deduction."});
download.addEventListener("click",()=>{if(!last)return;const {x,r}=last;localDownload("2026-daycare-time-space-worksheet.txt",`2026 Home Daycare Time-Space Worksheet\nTotal home: ${x.home} sq ft\nShared: ${x.shared} sq ft\nExclusive: ${x.exclusive} sq ft\nDays available: ${x.days}\nDenominator: ${r.available} hours\nShared qualifying hours: ${x.hours}\nShared contribution: ${pct(r.sharedRate)}\nExclusive contribution: ${pct(r.exclusiveRate)}\nEstimated time-space percentage: ${pct(r.rate)}\nRetain measurements, hours, availability and eligibility documentation. This is not tax advice or a dollar deduction.\nSource: https://www.irs.gov/instructions/i8829\n`);track("sample_download")});
