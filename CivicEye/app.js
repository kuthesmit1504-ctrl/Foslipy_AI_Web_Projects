const KEY='civiceye_reports_v1';
const $=id=>document.getElementById(id);
let reports=load();
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch{return []}}
function save(){localStorage.setItem(KEY,JSON.stringify(reports))}
function safe(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function render(){
 $('total-count').textContent=reports.length;
 const list=$('reports-list');
 if(!reports.length){list.innerHTML='<div class="empty">No reports yet. Your submitted reports will appear here.</div>';return}
 list.innerHTML=reports.slice().reverse().map(r=>`<article class="report-item">${r.photo?`<img src="${r.photo}" alt="Issue photo" style="width:64px;height:64px;object-fit:cover;border-radius:9px">`:''}<div style="flex:1;min-width:170px"><h3>${safe(r.category)}</h3><p>${safe(r.description)}</p><small>📍 ${safe(r.location)} · ${safe(r.date)} · ID ${safe(r.id)}</small></div><span class="status ${r.status==='Pending'?'pending':''}">${safe(r.status)}</span></article>`).join('');
}
$('report-form').addEventListener('submit',async e=>{
 e.preventDefault();$('form-error').textContent='';$('form-success').textContent='';
 const category=$('category').value,location=$('location').value.trim(),description=$('description').value.trim(),file=$('photo').files[0];
 if(!category||!location||description.length<10){$('form-error').textContent='Please complete all required fields. Description must be at least 10 characters.';return}
 if(file&&file.size>2*1024*1024){$('form-error').textContent='Please choose an image smaller than 2 MB.';return}
 let photo='';
 if(file){photo=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file)})}
 const report={id:Date.now().toString().slice(-7),category,location,description,photo,status:'Pending',date:new Date().toLocaleString()};
 reports.push(report);save();render();e.target.reset();$('form-success').textContent='Your report has been saved on this device.';$('my-reports').scrollIntoView({behavior:'smooth'});
});
$('clear-reports').addEventListener('click',()=>{if(!reports.length)return;if(confirm('Delete all locally saved reports?')){reports=[];save();render()}});
render();
