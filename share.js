/* ✦ARCHIVEz 静态分享站：无后端、无本地媒体依赖，直接部署 GitHub Pages */
(function(){
  const D=window.ARCHIVEZ_DATA;
  const $=s=>document.querySelector(s);
  const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const state={page:'首页',search:'',sort:'default',light:false};
  const ICONS={
    '首页':'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/>',
    '小工具':'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
    '插件':'<path d="M9 3v6M15 3v6M6 9h12v4a6 6 0 0 1-12 0z"/><path d="M12 19v2"/>',
    '说明':'<path d="M4 5h16v15H4z"/><path d="M8 3v17M12 9h5M12 13h5"/>'
  };
  function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._timer);t._timer=setTimeout(()=>t.classList.remove('show'),2600);}
  function applyTheme(){
    document.body.classList.toggle('light',state.light);
    const btn=$('#btnStar');
    if(btn){btn.textContent=state.light?'✧':'✦';btn.title=state.light?'切换深色模式':'切换亮色模式';}
  }
  function toggleLight(){state.light=!state.light;try{localStorage.setItem('archivez_light',state.light?'1':'0');}catch(e){}applyTheme();}
  function renderNav(){
    const pages=['首页',...D.categories];
    const items=pages.map(p=>'<button class="nav-item '+(state.page===p?'active':'')+'" data-page="'+esc(p)+'">'+
      '<svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true">'+(ICONS[p]||'')+'</svg>'+esc(p)+'</button>').join('');
    $('#nav').innerHTML=items+'<div class="nav-end"><span class="nav-divider"></span>'+
      '<button class="star-toggle" id="btnStar" title="'+(state.light?'切换深色模式':'切换亮色模式')+'">'+(state.light?'✧':'✦')+'</button></div>';
    $('#nav').querySelectorAll('button[data-page]').forEach(b=>b.onclick=()=>go(b.dataset.page));
    $('#btnStar').onclick=toggleLight;
  }
  function renderGreeting(){
    const h=new Date().getHours();
    let w='晚上好';
    if(h>=5&&h<9)w='早上好';else if(h>=9&&h<12)w='上午好';
    else if(h>=12&&h<14)w='中午好';else if(h>=14&&h<18)w='下午好';
    $('#greetMain').textContent=w;$('#greetSub').textContent='欢迎回来';
  }
  function items(){
    let arr=D.items.slice();
    if(state.page!=='首页')arr=arr.filter(x=>x.category===state.page);
    const q=state.search.trim().toLowerCase();
    if(q)arr=arr.filter(x=>(x.title+' '+x.subtitle+' '+(x.desc||'')+' '+(x.tags||[]).join(' ')).toLowerCase().includes(q));
    if(state.sort==='name')arr.sort((a,b)=>a.title.localeCompare(b.title,'zh'));
    if(state.sort==='category')arr.sort((a,b)=>a.category.localeCompare(b.category,'zh'));
    return arr;
  }
  function cardHtml(it,big){
    return '<div class="card card-share '+(big?'big':'')+'" data-id="'+esc(it.id)+'" title="'+esc(it.desc||'')+'">'+
      '<div class="link-monogram">'+esc(it.icon||it.title[0])+'</div>'+
      '<div class="card-shade"></div>'+
      '<div class="t-top"><div class="card-title">'+esc(it.title)+'</div>'+
      '<div class="card-title-italic link-url">'+esc(it.subtitle)+'</div></div>'+
      '<div class="t-bottom"><span class="card-title-italic">'+esc(it.meta)+'</span>'+
      '<span class="card-cta">'+esc(it.cta)+'</span></div>'+
      '</div>';
  }
  function aboutHtml(){
    return '<div class="about-panel">'+
      '<div class="about-card"><div class="card-title">关于这个站</div><div class="card-title-italic">ABOUT</div>'+
      '<p>这里收集了我用 AI 做的两个 Windows 小工具，以及 GitHub 上的两个浏览器 / 播放器插件。'+
      '『小工具』可以直接下载 exe；『插件』点击跳转到仓库查看安装说明与源码。</p></div>'+
      '<div class="about-card"><div class="card-title">来源与说明</div><div class="card-title-italic">SOURCE &amp; NOTE</div>'+
      '<p>插件作者：<a href="https://github.com/Dr1zzle0312" target="_blank" rel="noopener">github.com/Dr1zzle0312</a>。'+
      'exe 为 AI 辅助生成的本地小程序，仅供学习交流，下载运行前请自行确认安全性；本站不收集任何账号或数据。</p></div>'+
      '</div>';
  }
  function render(){
    const bg=(D.bgTitles||{})[state.page]||['HOME','首页'];
    $('#bgEn').textContent=bg[0];$('#bgZh').textContent=bg[1];
    const arr=items(),home=state.page==='首页';
    $('#mainTitle').textContent=home?D.brand:(state.page==='说明'?'关于':'全部'+state.page);
    $('#mainTitle').classList.toggle('brand',home);
    $('#mainSub').textContent=home?(D.tagline+' · '+D.items.length+' 项'):(state.page==='说明'?'关于本站 · 来源与说明':arr.length+' 项');
    const box=$('#container');
    if(state.page==='说明'){box.innerHTML=aboutHtml();return;}
    box.innerHTML=arr.length
      ?'<div class="grid '+(home?'home':'')+'">'+arr.map((x,i)=>cardHtml(x,home&&i===1)).join('')+'</div>'
      :'<div class="empty">'+(state.search?'没有匹配的内容':'暂无内容')+'</div>';
    box.querySelectorAll('.card').forEach(card=>card.onclick=()=>{
      const it=D.items.find(x=>x.id===card.dataset.id);
      if(!it)return;
      if(it.action==='download'){
        const a=document.createElement('a');a.href=it.href;a.download=it.href.split('/').pop();document.body.appendChild(a);a.click();a.remove();
        toast('开始下载 '+it.title);
      }else{
        window.open(it.href,'_blank','noopener');
      }
    });
  }
  function go(page){
    state.page=page;state.search='';$('#searchInput').value='';
    $('#searchPop').style.display='none';$('#sortPop').style.display='none';
    try{history.replaceState(null,'','#'+encodeURIComponent(page));}catch(e){}
    renderNav();render();
  }
  $('#btnSearch').onclick=()=>{
    const p=$('#searchPop');p.style.display=p.style.display==='none'?'flex':'none';
    $('#sortPop').style.display='none';
    if(p.style.display==='flex')setTimeout(()=>$('#searchInput').focus(),40);
  };
  $('#searchInput').oninput=e=>{state.search=e.target.value;render();};
  $('#btnSort').onclick=()=>{
    const p=$('#sortPop');p.style.display=p.style.display==='none'?'flex':'none';
    $('#searchPop').style.display='none';
    p.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.sort===state.sort));
  };
  $('#sortPop').querySelectorAll('button').forEach(b=>b.onclick=()=>{
    state.sort=b.dataset.sort;$('#sortPop').style.display='none';render();
  });
  try{state.light=localStorage.getItem('archivez_light')==='1';}catch(e){}
  if(/[?&]light=1\b/.test(location.search))state.light=true;
  if(/[?&]dark=1\b/.test(location.search))state.light=false;
  const hash=decodeURIComponent(location.hash.slice(1));
  if(D.categories.includes(hash)||hash==='首页')state.page=hash;
  applyTheme();renderNav();renderGreeting();render();
  setInterval(renderGreeting,60000);
})();
