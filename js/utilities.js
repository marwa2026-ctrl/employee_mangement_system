const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const initials=n=>(n||'?').split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase();
const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:Store.get('settings',{}).currency||'USD',maximumFractionDigits:0}).format(Number(n)||0);
const dateFmt=d=>d?new Date(d+'T00:00:00').toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'}):'—';
const badge=s=>`<span class="status status-${String(s).toLowerCase().replace(/\s/g,'-')}">${esc(s)}</span>`;
function toast(message,kind='success'){const el=document.createElement('div');el.className='toast';el.innerHTML=`<i class="icon icon-${kind==='error'?'alert-circle':'check-circle-2'}"></i>${esc(message)}`;$('#toastRegion').append(el);setTimeout(()=>el.remove(),3300)}
function modal(title,body,footer=''){const m=$('#modal');m.innerHTML=`<div class="modal-header"><h2>${title}</h2><button class="icon-btn" data-close><i class="icon icon-x"></i></button></div><div class="modal-body">${body}</div>${footer?`<div class="modal-footer">${footer}</div>`:''}`;$('#modalBackdrop').classList.remove('hidden');$$('[data-close]').forEach(b=>b.onclick=closeModal)}
function closeModal(){$('#modalBackdrop').classList.add('hidden');$('#modal').innerHTML=''}
function activityHTML(a){return `<div class="activity"><div class="activity-dot"><i class="icon icon-activity"></i></div><div><b>${esc(a.title)}</b><small>${esc(a.detail||'PeopleFlow activity')} · ${new Date(a.time).toLocaleString()}</small></div></div>`}
function pageHead(title,desc,actions=''){return `<div class="page-heading"><div><div class="eyebrow">PEOPLEFLOW / WORKSPACE</div><h1>${title}</h1><p>${desc}</p></div><div class="heading-actions">${actions}</div></div>`}
function avatar(e){return `<span class="avatar" style="background:${['#dbeafe','#fce7f3','#dcfce7','#fef3c7','#ede9fe'][([...e.name].reduce((a,c)=>a+c.charCodeAt(0),0))%5]};color:#334155">${initials(e.name)}</span>`}
function csvDownload(name,rows){if(!rows.length){toast('There is no data to export','error');return}const csv=rows.map(r=>r.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\r\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download=name;a.click();URL.revokeObjectURL(a.href)}
function statCard(label,value,icon,foot){return `<div class="stat-card"><div class="stat-top">${label}<span class="stat-icon"><i class="icon icon-${icon}"></i></span></div><div class="stat-value">${value}</div><div class="stat-foot">${foot}</div></div>`}
function selectOptions(items,current){return items.map(x=>`<option ${x===current?'selected':''}>${esc(x)}</option>`).join('')}
