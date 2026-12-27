(()=>{'use strict';
 const area=document.querySelector('#demo.code-cycle');
 if(!area)return;
 const visual=document.getElementById('demoCode'),button=document.getElementById('code-cycle-toggle');
 const status=document.getElementById('code-cycle-status'),readable=document.getElementById('demo-readable');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'),compact=matchMedia('(max-width: 959px)');
 const files=['html','css','js'];
 let i=0,chunks=[],length=0,count=0,hold=0,raf=0,last=0,enabled=false,paused=false,intersecting=true;
 function draw(){
  let available=Math.floor(count);
  for(const piece of chunks){piece.node.data=piece.full.slice(0,Math.max(0,available));available-=piece.full.length;}
 }
 function load(index,complete){
  const file=files[index],source=document.getElementById('source-cycle-'+file);
  const next=source.content.cloneNode(true),tree=document.createTreeWalker(next,NodeFilter.SHOW_TEXT);
  chunks=[];length=0;
  while(tree.nextNode()){const node=tree.currentNode,full=node.data;chunks.push({node,full});length+=full.length;}
  i=index;hold=3020;
  count=complete?length:Math.min(length,chunks.slice(0,1).reduce((n,p)=>n+p.full.length,0));
  visual.replaceChildren(next);
  area.dataset.codePhase=file;
  draw();
 }
 function eligible(){return enabled&&!paused&&intersecting&&!document.hidden;}
 function halt(){
  if(raf)cancelAnimationFrame(raf);
  raf=0;last=0;
  area.dataset.codePlaying='false';
 }
 function play(){
  if(!eligible()||raf)return;
  area.dataset.codePlaying='true';
  raf=requestAnimationFrame(tick);
 }
 function tick(now){
  raf=0;
  if(!eligible()){halt();return;}
  if(!last)last=now;
  const dt=Math.min(55,now-last);last=now;
  if(count<length){count=Math.min(length,count+dt/9);draw();}
  else if((hold-=dt)<=0){load((i+1)%files.length,false);}
  raf=requestAnimationFrame(tick);
 }
 function preference(){
  const allowed=!reduce.matches&&!compact.matches;
  button.hidden=!allowed;
  if(allowed){
   if(!enabled){enabled=true;visual.setAttribute('aria-hidden','true');readable.hidden=false;load(0,paused);}
   play();
  }else{
   enabled=false;halt();
   visual.removeAttribute('aria-hidden');readable.hidden=true;
   load(0,true);
  }
 }
 button.addEventListener('click',()=>{
  if(!enabled)return;
  paused=!paused;
  button.textContent=paused?'Resume code':'Pause code';
  if(paused){halt();count=length;draw();hold=3020;status.textContent='Code demonstration paused.';}
  else{status.textContent='Code demonstration resumed.';play();}
 });
 new IntersectionObserver(([entry])=>{
  intersecting=entry.isIntersecting;
  if(intersecting)play();else halt();
 }).observe(area);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)halt();else play();});
 function fallback(){
  const id=location.hash;
  if(!/^#(?:demo(?:Code)?|demo-title|code-(?:tab-)?(?:html|css|js|play)|code-cycle-toggle)$/.test(id))return;
  const target=compact.matches?'services':(id==='#demoCode'?'demoCode':'demo');
  if(id!=='#'+target){try {history.replaceState(history.state,'','#'+target);}catch(_) {}}
  document.getElementById(target)?.scrollIntoView();
 }
 reduce.addEventListener('change',preference);
 compact.addEventListener('change',()=>{preference();fallback();});
 window.addEventListener('hashchange',fallback);
 preference();fallback();
})();
