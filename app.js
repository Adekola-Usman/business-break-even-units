// Self-contained client-side tool: no accounts, analytics or third-party dependencies.
function calculate(){ const v={};
const el_fixed=document.getElementById('fixed'); if(el_fixed.value.trim()==='') throw new Error('Enter fixed costs.'); v.fixed=Number(el_fixed.value);if(!Number.isFinite(v.fixed)) throw new Error('Enter a valid number for fixed costs.');
const el_price=document.getElementById('price'); if(el_price.value.trim()==='') throw new Error('Enter sale price per unit.'); v.price=Number(el_price.value);if(!Number.isFinite(v.price)) throw new Error('Enter a valid number for sale price per unit.');
const el_variable=document.getElementById('variable'); if(el_variable.value.trim()==='') throw new Error('Enter variable cost per unit.'); v.variable=Number(el_variable.value);if(!Number.isFinite(v.variable)) throw new Error('Enter a valid number for variable cost per unit.');
const result=(Math.ceil(v.fixed/(v.price-v.variable)));
return result;
}
const resultEl=document.getElementById('result');
const errorEl=document.getElementById('error');
function render(){ try{ const r=calculate(); if(typeof r==='number'&&!Number.isFinite(r))throw new Error('Result undefined for these inputs. Check for division by zero or unsupported values.');const format=window.APP_UNIT;let display=typeof r==='number'? new Intl.NumberFormat('en-NG',{maximumFractionDigits:3}).format(r):String(r);if(typeof r==='number') {if(format==='percent')display+=' %';else if(format==='hours')display+=' hours';else if(format==='days')display+=' days';else if(format==='months')display+=' months';else if(format==='minutes')display+=' min';else if(format==='seconds')display+=' sec';else if(format==='pixels')display+=' px';else if(format==='integer')display=String(Math.round(r));else if(format==='rem')display+=' rem';else if(format==='currency')display=''+display;}resultEl.textContent=display||'(empty)'; errorEl.textContent='';}catch(err){resultEl.textContent='—';errorEl.textContent=err.message;}}
document.getElementById('calculate').addEventListener('click',render);
document.getElementById('reset').addEventListener('click',()=>{document.querySelectorAll('input,textarea').forEach(e=>e.value='');resultEl.textContent='—';errorEl.textContent='';});
document.getElementById('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(resultEl.textContent)}catch(e){errorEl.textContent='Clipboard unavailable; select the result manually.'}});
document.querySelectorAll('input,textarea').forEach(e=>e.addEventListener('input',render));
render();
