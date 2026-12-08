'use strict';
const form = document.getElementById('maker-form');
const labels={materials:'materials',packaging:'packaging',minutes:'labor minutes',labor:'hourly labor rate',other:'other unit cost',shipping:'shipping',platform:'platform fee',payment:'payment fee',fixed:'fixed fee',price:'test price',target:'target margin'};
const metrics=['profit','margin','goalPrice','unitCost','sellingFees'];
const error=document.getElementById('error');
const decision=document.getElementById('decision');
const usd=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'});
const pct=x=>`${(x*100).toFixed(1)}%`;
function write(id,txt){document.getElementById(id).textContent=txt;}
function render(){
  const x={}, bad=[];
  for(const [key,label] of Object.entries(labels)){
    const field=form.elements[key], n=field.valueAsNumber;
    const valid=field.validity.valid&&Number.isFinite(n)&&n<=1e7;
    if(valid){field.removeAttribute('aria-invalid');x[key]=n;}
    else{field.setAttribute('aria-invalid','true');bad.push(label);}
  }
  let issue=bad.length?`Check ${bad.join(', ')}. Use 0 for costs that don’t apply.`:'';
  if(!bad.length&&x.platform+x.payment>=100){issue='Combined percentage fees must be below 100%.';for(const key of ['platform','payment'])form.elements[key].setAttribute('aria-invalid','true');}
  error.textContent=issue; error.hidden=!issue;
  if(issue){metrics.forEach(id=>write(id,'—'));decision.textContent='Enter valid inputs to see your estimate.';return false;}
  const y=window.calculateMaker(x);
  for(const id of ['profit','unitCost','sellingFees'])write(id,usd.format(y[id]));
  write('margin',pct(y.margin));write('goalPrice',y.goalPrice===null?'Not achievable':usd.format(y.goalPrice));
  decision.textContent=y.goalPrice===null?'Your target and percentage fees add up to 100% or more. Lower either one to estimate a price.':y.margin+1e-10>=y.target?`This price meets your ${pct(y.target)} target.`:`At these costs, you need at least ${usd.format(y.goalPrice)} to reach your ${pct(y.target)} target.`;
  return true;
}
form.addEventListener('input',render);
form.addEventListener('submit',e=>{e.preventDefault();if(!render())form.querySelector('[aria-invalid="true"]')?.focus();});
form.addEventListener('reset',()=>setTimeout(render,0));
render();
