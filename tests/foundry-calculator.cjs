const assert = require('node:assert/strict');
const read = require('node:fs').readFileSync;
const scope = {}; require('node:vm').runInNewContext(read(__dirname+'/../public/tools/maker-margin/math.js','utf8'), scope); const calc = scope.calculateMaker;
const sample={materials:5.25,packaging:1.20,minutes:12,labor:30,other:.6,shipping:6.25,platform:6.5,payment:3,fixed:.45,price:32,target:45};
const close=(a,b)=>assert.ok(Math.abs(a-b)<=1e-8, a+' != '+b);
const y=calc(sample);
close(y.unitCost,13.05);close(y.sellingFees,3.49);close(y.profit,9.21);close(y.margin,.2878125);close(y.goalPrice,43.41);
assert.ok(calc({...sample,price:43.40}).margin<.45);
assert.ok(calc({...sample,price:43.41}).margin>=.45);
assert.equal(calc({...sample,materials:6.25}).goalPrice,45.61);
assert.equal(calc({...sample,target:92}).goalPrice,null);
assert.ok(calc({...sample,price:10}).profit<0);
const catalog=read(__dirname+'/../public/digital-factory/index.html','utf8');
assert.ok(catalog.includes('<h1>Digital Factory</h1>'));
assert.ok(catalog.includes('rel="canonical" href="https://www.floydmethod.com/digital-factory/"'));
const config=JSON.parse(read(__dirname+'/../vercel.json','utf8'));
for(const path of ['/digital-foundry','/digital-foundry/']){
 assert.ok(config.redirects.some(rule=>rule.source===path && rule.destination==='/digital-factory/' && rule.permanent));
}
for(const [page, product, campaign] of [['maker-margin','maker-margin','maker_margin'],['rental-property','rental-ops','rental_property_ops']]){
 const src=read(__dirname+'/../public/tools/'+page+'/index.html','utf8');
 assert.ok(src.includes('https://www.floydmethod.com/tools/'+page+'/'));
 assert.ok(src.includes('href="https://floyddesignstudio.gumroad.com/l/'+product+'?utm_source=floydmethod&amp;utm_medium=referral&amp;utm_campaign='+campaign+'"'));
 assert.ok(src.includes('id="main"'));
 assert.ok(src.includes('href="/digital-factory/"'));
 assert.ok(catalog.includes('href="/tools/'+page+'/"'));
 assert.ok(catalog.includes('href="https://floyddesignstudio.gumroad.com/l/'+product+'?utm_source=floydmethod&amp;utm_medium=referral&amp;utm_campaign='+campaign+'&amp;utm_content=digital_factory"'));
}
console.log('PASS: workbook sample, safe rounding, invalid target, margin sensitivity, canonical and Gumroad links.');
