/* Phoenix Woodrow / progressively enhanced, dependency-free site controls. */
(function(){
'use strict';
document.documentElement.classList.add('js');
var trigger=document.getElementById('navToggle'), drawer=document.getElementById('mobilePanel'), wide=matchMedia('(min-width:768px)');
var navWide=matchMedia('(min-width:900px)');
var menuLabel=trigger&&trigger.querySelector('[data-menu-label]');
function menu(open,restore){
 if(!trigger||!drawer)return;
 drawer.hidden=!open;
 trigger.setAttribute('aria-expanded',String(open));
 if(menuLabel)menuLabel.textContent=open?'Close':'Menu';
 if(restore&&trigger.getClientRects().length)trigger.focus();
}
function markMobileCurrent(){
 var here=location.pathname.replace(/\/$/,'/index.html');
 var exact=location.hash;
 var links=Array.from(drawer.querySelectorAll('a'));
 var specific=links.some(function(a){var to=new URL(a.href);return to.pathname===here&&!!to.hash&&to.hash===exact;});
 links.forEach(function(a){
  var to=new URL(a.href);
  if(to.pathname===here&&(specific?to.hash===exact:!to.hash))a.setAttribute('aria-current',to.hash?'location':'page');
  else a.removeAttribute('aria-current');
 });
}
if(trigger&&drawer){
 trigger.addEventListener('click',function(){menu(drawer.hidden);});
 drawer.addEventListener('click',function(e){if(e.target.closest('a'))menu(false);});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!drawer.hidden){e.preventDefault();menu(false,true);}});
 document.addEventListener('click',function(e){if(!drawer.hidden&&!e.target.closest('.mast'))menu(false);});
 navWide.addEventListener('change',function(){menu(false);});
 window.addEventListener('hashchange',function(){menu(false);markMobileCurrent();});
 markMobileCurrent();
}
var tabs=Array.from(document.querySelectorAll('.seg-btn'));
function select(target){tabs.forEach(function(t){var on=t===target,p=document.getElementById(t.getAttribute('aria-controls'));t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;if(p){p.classList.toggle('is-active',on);p.hidden=!wide.matches&&!on;}});}
if(tabs.length){select(tabs.find(function(t){return t.getAttribute('aria-selected')==='true';})||tabs[0]);wide.addEventListener('change',function(){select(tabs.find(function(t){return t.getAttribute('aria-selected')==='true';})||tabs[0]);});}
tabs.forEach(function(t,i){t.addEventListener('click',function(){select(t);});t.addEventListener('keydown',function(e){var n=e.key==='ArrowRight'?i+1:e.key==='ArrowLeft'?i-1:e.key==='Home'?0:e.key==='End'?tabs.length-1:null;if(n!==null){e.preventDefault();var next=tabs[(n+tabs.length)%tabs.length];select(next);next.focus();}});});
var acc=Array.from(document.querySelectorAll('details[data-acc]'));function initDetails(){acc.forEach(function(d){d.open=wide.matches||d.hasAttribute('data-acc-open');});}initDetails();wide.addEventListener('change',initDetails);
var copy=document.getElementById('copyEmailBtn'),lab=document.getElementById('copyEmailLabel');
if(copy&&lab){var status=document.createElement('span');status.className='sr-only';status.setAttribute('role','status');copy.parentNode.appendChild(status);copy.addEventListener('click',async function(){var ok=false;try{if(!navigator.clipboard)throw new Error('Unavailable');await navigator.clipboard.writeText(copy.dataset.copy);ok=true;}catch(err){var tmp=document.createElement('textarea');tmp.value=copy.dataset.copy;tmp.setAttribute('readonly','');tmp.className='sr-only';document.body.appendChild(tmp);tmp.select();try{ok=document.execCommand('copy');}catch(ignore){}tmp.remove();copy.focus();}lab.textContent=ok?'Copied!':'Select email';status.textContent=ok?'Email address copied.':'Copy was unavailable. Select the email address to copy it manually.';setTimeout(function(){lab.textContent='Copy';},2400);});}
})();
if(document.body.classList.contains('index-page')){
 const showSample=()=>{
  if(!['#demo','#demoCode'].includes(location.hash))return;
  const source=document.getElementById('demo');if(!source)return;source.open=true;
  document.querySelector(location.hash)?.scrollIntoView();
 };
 window.addEventListener('hashchange',showSample);showSample();
}
if(document.body.classList.contains('404-page') && location.protocol!=='file:'){
 for(const a of document.querySelectorAll('a[href="404.html#main"]')){
  a.setAttribute('href',location.pathname+location.search+'#main');
 }
}
