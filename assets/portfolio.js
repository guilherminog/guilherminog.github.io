(() => {
  const video = document.querySelector('.network-film');
  const toggle = document.querySelector('.motion-toggle');
  if (!video || !toggle) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches;
  let visible = false;
  function sync() {
    if (!visible || paused || document.hidden) video.pause();
    else video.play().catch(() => {});
    toggle.textContent = paused ? 'Reproduzir' : 'Pausar';
    toggle.setAttribute('aria-label', paused ? 'Reproduzir animação' : 'Pausar animação');
    toggle.setAttribute('aria-pressed', String(paused));
  }
  toggle.addEventListener('click', () => { paused = !paused; sync(); });
  if ('IntersectionObserver' in window) new IntersectionObserver(([entry]) => {visible = entry.isIntersecting; sync();}, {threshold:.12}).observe(video);
  else {visible = true;sync();}
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener?.('change', event => {paused=event.matches;sync();});
  sync();
})();
(() => {
  const links = [...document.querySelectorAll('.nav .links a[href^="#"]')];
  const progress = document.querySelector('.reading-progress');
  let scheduled = false;
  const sections = links.map(a => [a, document.querySelector(a.getAttribute('href'))]).filter(([,el])=>el);
  function update() {
    scheduled = false;
    const doc = document.documentElement;
    const max = doc.scrollHeight - innerHeight;
    if (progress) progress.style.transform = 'scaleX('+(max>0 ? scrollY/max : 0)+')';
    let active = null;
    for (const [link,section] of sections) if (section.getBoundingClientRect().top <= 180) active = link;
    for (const [link] of sections) if (link === active) link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current');
  }
  function queue(){if (!scheduled){scheduled=true;requestAnimationFrame(update);}}
  addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);update();
})();
(() => {
  const video = document.querySelector('.film-education video');
  if (!video) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible=false, desired=!reduced.matches, systemPause=false;
  function sync() {
    if (visible && desired && !document.hidden) video.play().catch(()=>{});
    else if(!video.paused){systemPause=true;video.pause();}
  }
  video.addEventListener('play', ()=>{desired=true;});
  video.addEventListener('pause', ()=>{if(systemPause){systemPause=false;return;} if(visible&&!document.hidden)desired=false;});
  if ('IntersectionObserver' in window) new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();},{threshold:.2}).observe(video);
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener?.('change',e=>{desired=!e.matches;sync();});
})();
(() => {
 const box=document.getElementById('loglines');
 if (!box) return;
 const lines=['$ wazuh --monitor pops','[ok] agente conectado · PoP monitorado','[ok] dashboard atualizado','[alerta] evento correlacionado -> triagem','[ok] regra ajustada · ruído reduzido','[ok] manual entregue para a operação','$ dados -> decisão'];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let timer=null,inside=false,i=0,j=0;
 function clear(){if(timer!==null)clearTimeout(timer);timer=null;}
 function display(current=true){
   box.replaceChildren();
   lines.slice(0,i).forEach(line=>{
     const row=document.createElement('div');row.textContent=line;if(line.includes('[alerta]'))row.className='hot';box.appendChild(row);
   });
   if(current&&i<lines.length){const row=document.createElement('div');row.textContent=lines[i].slice(0,j);if(row.textContent.includes('[alerta]'))row.className='hot';box.appendChild(row);}
 }
 function tick(){
   timer=null;if(!inside||document.hidden||reduced.matches)return;
   if(i===lines.length){i=0;j=0;display();}
   else if(j<lines[i].length){j++;display();}
   else{i++;j=0;display();}
   timer=setTimeout(tick,i===lines.length?4200:j===0?340:44);
 }
 function sync(){
  clear();if(reduced.matches){i=lines.length;j=0;display(false);return;}
  if(i===lines.length){i=0;j=0;}if(inside&&!document.hidden)timer=setTimeout(tick,100);
 }
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{inside=entry.isIntersecting;sync();},{threshold:.05}).observe(box.closest('.terminal'));else{inside=true;sync();}
 document.addEventListener('visibilitychange',sync);reduced.addEventListener?.('change',sync);
 if(reduced.matches)sync();
})();
(() => {
 const hero = document.querySelector('.hero'), title = hero?.querySelector('h1'), lede = hero?.querySelector('.lede'), pic=hero?.querySelector('.portrait');
 if(!hero||!title||!lede||!pic)return;
 const wide=matchMedia('(min-width:1200px)');
 function align(){
  if(!wide.matches){hero.style.removeProperty('--hero-portrait-height');hero.style.removeProperty('--hero-portrait-offset');return;}
  const hr=hero.getBoundingClientRect(),tr=title.getBoundingClientRect(),lr=lede.getBoundingClientRect();
  hero.style.setProperty('--hero-portrait-offset', Math.max(0,tr.top-hr.top-parseFloat(getComputedStyle(hero).paddingTop))+'px');
  hero.style.setProperty('--hero-portrait-height', Math.max(280,lr.bottom-tr.top)+'px');
 }
 addEventListener('load',align);addEventListener('resize',align,{passive:true});document.fonts?.ready.then(align);align();
})();
(() => {
 const nav=document.querySelector('.nav-shell');if(!nav)return;
 function update(){document.documentElement.style.setProperty('--nav-height',nav.getBoundingClientRect().height+'px');}
 addEventListener('resize',update,{passive:true});document.fonts?.ready.then(update);update();
})();
(() => {
 const video=document.querySelector('.hero-video'),toggle=document.querySelector('.hero-motion-toggle'),hero=document.querySelector('.site-header');
 if(!video||!toggle||!hero)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let paused=reduced.matches||Boolean(navigator.connection?.saveData),visible=false;
 function sync(){
  if(paused||!visible||document.hidden)video.pause();else video.play().catch(()=>{});
  toggle.textContent=paused?'Reproduzir fundo':'Pausar fundo';
  toggle.setAttribute('aria-label',paused?'Reproduzir animação de fundo':'Pausar animação de fundo');toggle.setAttribute('aria-pressed',String(paused));
 }
 toggle.addEventListener('click',()=>{paused=!paused;sync();});
 if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync();},{threshold:.05}).observe(hero);else{visible=true;sync();}
 document.addEventListener('visibilitychange',sync);reduced.addEventListener?.('change',e=>{paused=e.matches;sync();});sync();
})();
