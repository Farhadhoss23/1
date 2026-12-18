/* আদর্শ খামার ২.০: ওজনের ইতিহাস ও খাবারের সারাংশ */
(function(){
  if (typeof db === 'undefined' || typeof render !== 'function' || typeof save !== 'function') return;
  if (!Array.isArray(db.weightLogs)) db.weightLogs = [];
  save();
  const nav=document.getElementById('tabs'), feedSection=document.getElementById('feed');
  if(!nav||!feedSection)return;
  const tab=document.createElement('button'); tab.type='button'; tab.dataset.tab='weight'; tab.textContent='ওজন';
  nav.insertBefore(tab,nav.querySelector('[data-tab="feed"]'));
  const section=document.createElement('section'); section.id='weight'; section.className='view hidden';
  section.innerHTML='<div class="panel"><h2>গরুর ওজনের নতুন রেকর্ড</h2><form id="weightForm"><div class="fields"><div><label>গরু *</label><select name="cattle" class="cattleOptions" required></select></div><div><label>ওজনের তারিখ *</label><input name="date" type="date" required></div><div><label>বর্তমান ওজন (কেজি) *</label><input name="weight" type="number" min="0.1" step="0.1" required placeholder="যেমন: ১৯০"></div></div><div style="margin-bottom:12px"><label>নোট (ঐচ্ছিক)</label><input name="note" placeholder="যেমন: সকালে খাবারের আগে ওজন"></div><button class="btn">ওজন সংরক্ষণ করুন</button></form></div><div class="panel"><h2>ওজন বৃদ্ধির ইতিহাস</h2><div id="weightList" class="tablewrap"></div></div>';
  feedSection.parentNode.insertBefore(section,feedSection);
  const summary=document.createElement('div'); summary.className='panel'; summary.id='feedSummary'; summary.innerHTML='<h2>খাবারের সারাংশ</h2><div id="feedSummaryContent"></div>'; feedSection.appendChild(summary);
  tab.addEventListener('click',()=>{document.querySelectorAll('#tabs button').forEach(x=>x.classList.toggle('active',x===tab));document.querySelectorAll('.view').forEach(x=>x.classList.toggle('hidden',x.id!=='weight'));});
  const originalRender=render;
  function renderEnhancements(){originalRender();const f=document.getElementById('weightForm');if(f&&f.elements.date&&!f.elements.date.value)f.elements.date.value=new Date().toLocaleDateString('en-CA');renderWeight();renderFeedSummary();}
  window.render=renderEnhancements;
  function renderWeight(){
    const target=document.getElementById('weightList'); if(!target)return;
    const rows=db.weightLogs.slice().sort((a,b)=>(b.date||'').localeCompare(a.date||''));
    if(!rows.length){target.innerHTML='<div class="empty">এখনো ওজনের রেকর্ড নেই। নতুন ওজন যোগ করলে এখানে পরিবর্তন দেখা যাবে।</div>';return;}
    target.innerHTML='<table><thead><tr><th>তারিখ</th><th>গরু</th><th>ওজন</th><th>আগের ওজন</th><th>পরিবর্তন</th><th>নোট</th><th></th></tr></thead><tbody>'+rows.map(x=>{const c=db.cattle.find(z=>z.id===x.cattle);const diff=Number(x.weight)-Number(x.previousWeight||0);const change=(diff>0?'+':'')+diff.toLocaleString('bn-BD',{maximumFractionDigits:1})+' কেজি';return '<tr><td>'+esc(x.date)+'</td><td>'+esc(c?(c.name||c.id):x.cattle)+'</td><td><b>'+Number(x.weight).toLocaleString('bn-BD')+' কেজি</b></td><td>'+Number(x.previousWeight||0).toLocaleString('bn-BD')+' কেজি</td><td>'+change+'</td><td>'+esc(x.note||'')+'</td><td><button class="btn danger" type="button" data-weight-delete="'+esc(x.id)+'">মুছুন</button></td></tr>';}).join('')+'</tbody></table>';
  }
  function renderFeedSummary(){
    const target=document.getElementById('feedSummaryContent');if(!target)return;
    const totalCost=db.feed.reduce((s,x)=>s+(Number(x.cost)||0),0);
    const totalQty=db.feed.reduce((s,x)=>s+(parseFloat(String(x.qty||'').replace(',','.'))||0),0);
    target.innerHTML='<div class="grid"><div class="stat"><small>মোট খাবারের রেকর্ড</small><strong>'+db.feed.length.toLocaleString('bn-BD')+' টি</strong></div><div class="stat"><small>পরিমাণের যোগফল*</small><strong>'+totalQty.toLocaleString('bn-BD',{maximumFractionDigits:2})+'</strong></div><div class="stat"><small>রেকর্ডকৃত খাবার খরচ</small><strong>'+taka(totalCost)+'</strong></div></div><p class="muted" style="font-size:12px;margin:10px 0 0">* পরিমাণের ঘরে সংখ্যাটি কেজিতে লিখলে যোগফল সঠিক হবে। বিভিন্ন এককের খাবার একসঙ্গে যোগ করলে তা আনুমানিক হতে পারে। খাবারের খরচ এখানে সারাংশ হিসেবে দেখানো হচ্ছে; আয়-ব্যয়ের খাতায় আলাদাভাবে যোগ করা হয়নি, তাই দ্বিগুণ গণনা হবে না।</p>';
  }
  document.getElementById('weightForm').addEventListener('submit',e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target).entries());const c=db.cattle.find(x=>x.id===d.cattle);if(!c){alert('আগে গরুর তালিকায় একটি গরু যোগ করুন।');return;}const previous=db.weightLogs.filter(x=>x.cattle===d.cattle).sort((a,b)=>(b.date||'').localeCompare(a.date||''))[0];const previousWeight=previous?Number(previous.weight):Number(c.weight)||0;db.weightLogs.push({id:'w-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),cattle:d.cattle,date:d.date,weight:Number(d.weight),previousWeight,note:d.note||''});c.weight=String(d.weight);save();e.target.reset();render();alert('ওজনের রেকর্ড সংরক্ষণ হয়েছে।');});
  document.getElementById('weightList').addEventListener('click',e=>{const id=e.target&&e.target.dataset&&e.target.dataset.weightDelete;if(!id)return;if(confirm('এই ওজনের রেকর্ডটি মুছে ফেলবেন?')){db.weightLogs=db.weightLogs.filter(x=>x.id!==id);save();render();}});
  render();
})();