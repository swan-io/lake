// The index of the "Lake components" pages, as it was written for them: the same markup
// (index.html), styles (index.css) and script, so it looks and works the same.
// pages: the .mdx pages of the repo, as { title, slug }. Returns a function that undoes it.
export const mount = pages => {
const cleanups=[];
const listen=(target,type,fn)=>{target.addEventListener(type,fn);cleanups.push(()=>target.removeEventListener(type,fn))};
{
const GH='https://github.com/swan-io/lake/blob/main/packages/';
const ic=(n,c='')=>`<svg class="i ${c}"><use href="#i-${n}"/></svg>`;
const STATUS={ok:'Documented',ex:'Exploration',no:'Not documented'};
const GROUPS=[
 ['actions','Actions','Start something or copy a value.'],
 ['inputs','Inputs','Collect values in forms and settings.'],
 ['feedback','Feedback','Tell people what is happening and what it means.'],
 ['containers','Containers','Hold content on a surface or above the page.'],
 ['navigation','Navigation','Move between pages, views and actions.'],
 ['data','Data display','Show records, details and people.']
];
const C=[
 {g:'actions',n:'Button',f:'LakeButton.tsx',s:'ok',href:'button/index.html',audit:'button/audit.html',
  d:'Triggers an action: save, confirm, open or delete.',
  r:`<div class="row"><span class="lb s">Cancel</span><span class="lb p">Save</span></div>`},
 {g:'actions',n:'Copy button',f:'LakeCopyButton.tsx',s:'ok',href:'copy-button/index.html',
  d:'Copies a value like an IBAN or an ID in one click.',
  r:`<div class="cpf"><div><span class="t12">IBAN</span><div class="mono">FR76 1234 5678 9012</div></div><span class="icb on">${ic('copy')}</span><span class="ctip">Copied!</span></div>`},
 {g:'actions',n:'Link',f:'Link.tsx',s:'ok',href:'link/index.html',
  d:'Moves to another page of the app or opens a resource.',
  r:`<div class="lk">Funds are available once the <span>account holder is verified</span>.<br><span class="lk2">View account ${ic('arrow')}</span></div>`},
 {g:'inputs',n:'Text input',f:'LakeTextInput.tsx',s:'ok',href:'text-input/index.html',
  d:'Lets people type a single value, with its help and error text.',
  r:`<div><div class="lab">Account name</div><div class="inp foc">Main account<span class="caret"></span></div><div class="help">Shown on statements.</div></div>`},
 {g:'inputs',n:'Select',f:'LakeSelect.tsx',s:'ok',href:'select/index.html',
  d:'Picks one option from a list that opens under the field.',
  r:`<div><div class="inp foc">Opened${ic('chev')}</div><div class="menu"><div class="opt on">Opened${ic('check')}</div><div class="opt">Suspended</div><div class="opt">Closed</div></div></div>`},
 {g:'inputs',n:'Checkbox',f:'LakeCheckbox.tsx',s:'ok',href:'checkbox/index.html',
  d:'Turns an option on or off, alone or in a list.',
  r:`<div class="opts"><div class="row"><span class="chk on">${ic('check')}</span><span class="t14">Physical card</span></div><div class="row"><span class="chk on">${ic('check')}</span><span class="t14">Virtual card</span></div><div class="row"><span class="chk"></span><span class="t14">Withdrawals</span></div></div>`},
 {g:'inputs',n:'Radio group',f:'RadioGroup.tsx',s:'ok',href:'radio-group/index.html',
  d:'Picks exactly one option among a few visible ones.',
  r:`<div class="opts"><div class="row"><span class="rad on"></span><span class="t14">Individual</span></div><div class="row"><span class="rad"></span><span class="t14">Company</span></div><div class="row"><span class="rad"></span><span class="t14">Association</span></div></div>`},
 {g:'inputs',n:'Switch',f:'Switch.tsx',s:'ok',href:'switch/index.html',
  d:'Turns a setting on or off, with immediate effect.',
  r:`<div class="opts"><div class="row"><span class="t14">Card payments</span><span class="sw on"></span></div><div class="row"><span class="t14">Online payments</span><span class="sw on"></span></div><div class="row"><span class="t14">Withdrawals</span><span class="sw"></span></div></div>`},
 {g:'inputs',n:'Date picker',f:'DatePicker.tsx',src:'shared-business/src/components/DatePicker.tsx',s:'ok',href:'date-picker/index.html',
  d:'Picks a date or a range from a calendar.',
  r:(()=>{let h='<b>M</b><b>T</b><b>W</b><b>T</b><b>F</b><b>S</b><b>S</b>';const ds=[30,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20];ds.forEach((d,i)=>{h+=i===0?`<span class="o">${d}</span>`:d===8?`<span class="sel" data-d="8"></span>`:(d>8&&d<12)?`<span class="rg">${d}</span>`:`<span>${d}</span>`});return `<div class="cal"><div class="calh">December 2026<span>${ic('left')}${ic('right')}</span></div><div class="days">${h}</div></div>`})()},
 {g:'inputs',n:'Label',f:'LakeLabel.tsx',s:'ok',href:'label/index.html',
  d:'Names a field and lays out its help, error and actions.',
  r:`<div><div class="lab">Email address <i>Optional</i></div><div class="inp"><span class="ph">name@company.com</span></div><div class="help">We’ll send the invitation here.</div></div>`},
 {g:'feedback',n:'Alert',f:'LakeAlert.tsx',s:'ok',href:'alert/index.html',
  d:'Explains a situation on the page: info, success, warning or error.',
  r:`<div class="alert"><div class="row">${ic('ok')}<div><b>Account holder verified</b><p>Accounts can now receive transfers.</p></div></div></div>`},
 {g:'feedback',n:'Tag',f:'Tag.tsx',s:'ok',href:'tag/index.html',
  d:'Labels a status or a category in a word or two.',
  r:`<div class="tags"><span class="tag tg-pos">Enabled</span><span class="tag tg-war">Pending</span><span class="tag tg-neg">Suspended</span><span class="tag tg-gray">Closed</span><span class="tag tg-cur">Live</span></div>`},
 {g:'feedback',n:'Tooltip',f:'LakeTooltip.tsx',s:'ok',href:'tooltip/index.html',
  d:'Shows a short hint on hover or focus.',
  r:`<div><div class="tip">Includes card payments that aren’t booked yet.</div><div class="anchor">Available balance ${ic('info')}</div></div>`},
 {g:'feedback',n:'Toast',f:'ToastStack.tsx',src:'shared-business/src/components/ToastStack.tsx',s:'ok',href:'toast/index.html',
  d:'Confirms an action or reports an error, then goes away.',
  r:`<div class="toast"><div class="row">${ic('err')}<div><b>Couldn’t suspend the card</b><p>Try again in a few minutes.</p></div></div>${ic('x','x')}</div>`},
 {g:'feedback',n:'Loading view',f:'LoadingView.tsx',s:'ok',href:'loading-view/index.html',
  d:'Holds the place while content loads.',
  r:`<div class="ld"><span class="spin"></span></div>`},
 {g:'feedback',n:'Empty view',f:'EmptyView.tsx',s:'ok',href:'empty-view/index.html',
  d:'Says there is nothing here, and what to do next.',
  r:`<div class="ev"><span class="bi">${ic('search')}</span><b>No results</b><p>Try another search.</p></div>`},
 {g:'containers',n:'Tile',f:'Tile.tsx',s:'ok',href:'tile/index.html',
  d:'Groups related content on a white surface.',
  r:`<div class="tile"><b>Balance</b><div class="big">€12,480.00</div><div class="sep"></div><div class="t12">Available · Booked €12,920.00</div></div>`},
 {g:'containers',n:'Modal',f:'LakeModal.tsx',src:'shared-business/src/components/LakeModal.tsx',s:'ok',href:'modal/index.html',dim:1,
  d:'Focuses on one task or decision above the page.',
  r:`<div class="mod"><b>Close this account?</b><p>The balance must be zero before closing.</p><div class="row"><span class="lb s xs">Cancel</span><span class="lb ng xs">Close</span></div></div>`},
 {g:'navigation',n:'Tabs',f:'TabView.tsx',s:'ok',href:'tabs/index.html',
  d:'Switches between views of the same object.',
  r:`<div class="tabs"><div class="tabr"><span class="tab on">Accounts</span><span class="tab">Cards</span><span class="tab">Members <span class="cnt">12</span></span></div><div class="ln"><i style="width:80%"></i><i style="width:64%"></i><i style="width:72%"></i></div></div>`},
 {g:'navigation',n:'Breadcrumbs',f:'Breadcrumbs.tsx',s:'ok',href:'breadcrumbs/index.html',
  d:'Shows where you are and leads back up.',
  r:`<div class="bc">Accounts${ic('right')}<span>Acme SAS</span>${ic('right')}<span class="cur">Main</span></div>`},
 {g:'data',n:'List',f:'VirtualizedList.tsx',s:'ok',href:'list/index.html',
  d:'Shows many records in rows and columns, and scrolls through thousands.',
  r:`<div class="tbl"><div class="tr th"><span>Account</span><span>Status</span><span class="r">Balance</span></div><div class="tr"><span>Main account</span><span><span class="tag sm tg-pos">Opened</span></span><span class="r">€12,480.00</span></div><div class="tr hv"><span>Payroll</span><span><span class="tag sm tg-pos">Opened</span></span><span class="r">€3,200.00</span></div><div class="tr"><span>Savings</span><span><span class="tag sm tg-gray">Closed</span></span><span class="r">€0.00</span></div></div>`},
 {g:'data',n:'Read-only field list',f:'ReadOnlyFieldList.tsx',s:'ok',href:'read-only-field-list/index.html',
  d:'Shows the details of an object as label and value pairs.',
  r:`<div class="ro"><div class="rof"><div><span class="t12">IBAN</span><span class="mono">FR76 1234 5678 9012</span></div>${ic('copy')}</div><div class="rof"><div><span class="t12">BIC</span><span class="mono">SWNBFR22</span></div>${ic('copy')}</div></div>`},
 {g:'data',n:'Avatar',f:'Avatar.tsx',s:'ok',href:'avatar/index.html',
  d:'Stands for a person with their initials.',
  r:`<div class="col"><div class="avrow"><span class="av l av-lv">CM</span><span class="who"><b>Camille Martin</b><span class="t12">Legal representative</span></span></div><div class="avrow"><span class="av av-sh">JD</span><span class="av av-pk">LB</span><span class="av av-lv">AR</span></div></div>`}
];
// Status comes from the repo: a component is documented when its .mdx page exists.
C.forEach(c=>{const page=pages.find(p=>p.title===c.n);if(page){c.s='ok';c.href='#/'+page.slug}else{c.s='no';delete c.href}delete c.audit});
C.forEach(c=>{c.key=c.n.toLowerCase();c.src=c.src||('lake/src/components/'+c.f)});
const count=s=>s==='all'?C.length:C.filter(c=>c.s===s).length;

/* Coverage */
const pct=s=>(count(s)/C.length*100).toFixed(2)+'%';
document.getElementById('cov').innerHTML=`<dl class="stats"><div><dt>Components</dt><dd>${C.length}</dd></div><div><dt><i class="sd ok"></i>Documented</dt><dd>${count('ok')}</dd></div><div><dt><i class="sd ex"></i>In exploration</dt><dd>${count('ex')}</dd></div><div><dt><i class="sd no"></i>Not documented yet</dt><dd>${count('no')}</dd></div></dl>`;

/* Cards */
const card=c=>{
 const isDoc=!!c.href;const href=c.href||GH+c.src;
 return `<article class="card ${isDoc?'doc':''}" data-s="${c.s}" data-k="${c.key} ${c.f.toLowerCase()} ${c.g} ${c.d.toLowerCase()}">
<div class="ill ${c.dim?'dim':''}" aria-hidden="true"><div class="sc">${c.r}</div></div>
<div class="cb"><div class="ct"><h3><a class="cl" href="${href}"${isDoc?'':' aria-label="'+c.n+', source on GitHub"'}>${c.n}</a></h3><span class="st ${c.s}">${STATUS[c.s]}</span></div>
<p>${c.d}</p>
<div class="cf"><code>${c.f.replace('.tsx','')}</code>${c.audit?`<a class="aux" href="${c.audit}" aria-label="${c.n} audit">Audit</a>`:''}<span class="go ${isDoc?'':'ext'}" aria-hidden="true">${ic(isDoc?'arrow':'ext')}</span></div></div></article>`};
document.getElementById('groups').innerHTML=GROUPS.map(([id,t,p])=>`<section class="group" id="${id}"><div class="ghead"><h2>${t}</h2><span class="gc"></span><p>${p}</p></div><div class="grid">${C.filter(c=>c.g===id).map(card).join('')}</div></section>`).join('');

/* Filters */
const F=['all','ok','ex','no'];const FL={all:'All',ok:'Documented',ex:'Exploration',no:'Not documented'};
let st='all';try{const v=localStorage.getItem('lake-components-status');if(F.includes(v))st=v}catch(e){}
const seg=document.getElementById('seg'),panel=document.getElementById('fpanel'),stbtn=document.getElementById('stbtn'),fbar=document.getElementById('fbar'),q=document.getElementById('q');
seg.innerHTML=F.map(f=>`<button type="button" data-f="${f}">${FL[f]} <span class="n">${count(f)}</span></button>`).join('');
panel.innerHTML=`<div class="fphead">Filter by status</div>`+F.map(f=>`<button type="button" role="radio" data-f="${f}"><span class="dw ${f}"></span><span>${FL[f]}</span><span class="n">${count(f)}</span><svg class="i ck"><use href="#i-check"/></svg></button>`).join('');
const apply=()=>{
 const term=q.value.trim().toLowerCase();let shown=0;
 seg.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===st));
 panel.querySelectorAll('button').forEach(b=>{b.setAttribute('aria-checked',b.dataset.f===st);b.tabIndex=b.dataset.f===st?0:-1});
 stbtn.innerHTML=`<span class="d ${st}"></span>${st==='all'?'All':FL[st]} <span class="n">${count(st)}</span>${ic('chev')}`;
 stbtn.setAttribute('aria-label','Status: '+FL[st]);
 let firstSet=false;document.querySelectorAll('.group').forEach(g=>{g.classList.remove('first');let n=0;g.querySelectorAll('.card').forEach(c=>{const ok=(st==='all'||c.dataset.s===st)&&(!term||c.dataset.k.includes(term));c.hidden=!ok;if(ok)n++});g.hidden=!n;if(n&&!firstSet){g.classList.add('first');firstSet=true}g.querySelector('.gc').textContent=n;shown+=n});
 const e=document.getElementById('empty');e.classList.toggle('on',!shown);
 document.getElementById('emptyp').textContent=term?`No ${st==='all'?'':FL[st].toLowerCase()+' '}component matches “${q.value.trim()}”.`:`No component has this status yet.`;
 try{localStorage.setItem('lake-components-status',st)}catch(e){}
};
const setSt=f=>{st=f;apply();const fb=document.getElementById('fbar');if(fb.classList.contains('stuck')){const t=document.querySelector('.fsent');window.scrollTo({top:t.getBoundingClientRect().top+scrollY,behavior:'instant'})}};
seg.addEventListener('click',e=>{const b=e.target.closest('button');if(b)setSt(b.dataset.f)});
q.addEventListener('input',apply);
document.getElementById('clr').addEventListener('click',()=>{q.value='';apply();q.focus({preventScroll:true})});
document.getElementById('reset').addEventListener('click',()=>{q.value='';setSt('all')});
listen(document,'keydown',e=>{if(e.key==='/'&&document.activeElement!==q&&!e.metaKey&&!e.ctrlKey){e.preventDefault();q.focus({preventScroll:true})}else if(e.key==='Escape'&&document.activeElement===q&&q.value){q.value='';apply()}});

/* Mobile status picker */
const open=v=>{fbar.classList.toggle('open',v);document.body.classList.toggle('fopen',v);stbtn.setAttribute('aria-expanded',v);if(v)panel.querySelector('[aria-checked=true]').focus({preventScroll:true})};
stbtn.addEventListener('click',()=>open(!fbar.classList.contains('open')));
document.getElementById('fscrim').addEventListener('click',()=>open(false));
panel.addEventListener('click',e=>{const b=e.target.closest('button');if(b){setSt(b.dataset.f);open(false);stbtn.focus({preventScroll:true})}});
panel.addEventListener('keydown',e=>{const bs=[...panel.querySelectorAll('button')];let i=bs.indexOf(document.activeElement);
 if(e.key==='ArrowDown')i=(i+1)%bs.length;else if(e.key==='ArrowUp')i=(i-1+bs.length)%bs.length;else if(e.key==='Home')i=0;else if(e.key==='End')i=bs.length-1;
 else if(e.key==='Escape'){open(false);stbtn.focus({preventScroll:true});return}else return;e.preventDefault();bs[i].focus({preventScroll:true})});
listen(matchMedia('(min-width:761px)'),'change',()=>open(false));
apply();
/* Reveal cards as they enter the viewport, in reading order, once */
if('IntersectionObserver' in window&&matchMedia('(prefers-reduced-motion:no-preference)').matches){
 document.documentElement.classList.add('rv');
 const io=new IntersectionObserver(es=>{
  es.filter(e=>e.isIntersecting).map(e=>e.target).sort((a,b)=>{const ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();return ra.top-rb.top||ra.left-rb.left})
   .forEach((c,i)=>{c.style.setProperty('--d',Math.min(i*60,300)+'ms');c.classList.add('in');io.unobserve(c);c.addEventListener('transitionend',()=>c.style.removeProperty('--d'),{once:true})});
 },{rootMargin:'0px 0px -6% 0px'});
 document.querySelectorAll('.card').forEach(c=>io.observe(c));
 cleanups.push(()=>{io.disconnect();document.documentElement.classList.remove('rv')});
}
}
{const f=document.getElementById('fbar'),t=document.querySelector('.fsent');const so=new IntersectionObserver(([e])=>f.classList.toggle('stuck',!e.isIntersecting),{threshold:0});so.observe(t);cleanups.push(()=>so.disconnect())}
return ()=>{for(const fn of cleanups)fn();document.body.classList.remove('fopen')};
};
