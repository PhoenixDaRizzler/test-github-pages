(()=>{'use strict';
 const lists=[...document.querySelectorAll('[role=tablist]')];
 const aliases={support:'panel-support',pages:'panel-pages',addons:'panel-addons','panel-included':'included','panel-sizing':'sizing','panel-existing':'existing',demos:'demonstrations'};
 const controls=tab=>document.getElementById(tab.getAttribute('aria-controls'));
 const tabFor=id=>[...document.querySelectorAll('[role=tab]')].find(t=>controls(t)?.id===id);
 function select(tab,focus=false){
   for(const t of tab.closest('[role=tablist]').querySelectorAll('[role=tab]')){
     const active=t===tab; t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;const p=controls(t);if(p)p.hidden=!active;
   }
   if(focus)tab.focus();
 }
 for(const list of lists){
   const tabs=[...list.querySelectorAll('[role=tab]')];
   const initial=tabs.find(t=>t.getAttribute('aria-selected')==='true')||tabs[0];if(!initial)continue;select(initial);
   for(const [i,t] of tabs.entries()){
     t.addEventListener('click',()=>select(t));
     t.addEventListener('keydown',ev=>{
       const n=ev.key==='ArrowRight'?i+1:ev.key==='ArrowLeft'?i-1:ev.key==='Home'?0:ev.key==='End'?tabs.length-1:null;
       if(n===null)return;ev.preventDefault();select(tabs[(n+tabs.length)%tabs.length],true);
     });
   }
 }
 function route(){
   if(!location.hash)return;
   let id;try{id=decodeURIComponent(location.hash.slice(1));}catch(e){return;}
   const el=document.getElementById(aliases[id]||id);if(!el)return;
   if(el.tagName==='DETAILS')el.open=true;
   for(let n=el;n;n=n.parentElement){
     if(n.matches('details'))n.open=true;
     if(n.getAttribute('role')==='tabpanel'){const t=tabFor(n.id);if(t)select(t);}
   }
   el.scrollIntoView();
 }
 window.addEventListener('hashchange',route);route();
})();
