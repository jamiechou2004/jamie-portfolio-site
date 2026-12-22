/* Optional presentation-language layer. Original English DOM is preserved in memory.
   Does not rewrite product screenshots, embedded experiences, URLs or product UI. */
(() => {
 'use strict';
 const dict=window.JAMIE_ZH||{}, key='jamie-portfolio-language';
 const supported=v=>v==='en'||v==='zh';
 const store=v=>{try{localStorage.setItem(key,v);}catch{}};
 // Language lives in localStorage only. Old ?lang= links still work once, then the parameter is removed from the address bar.
 const read=()=>{
  const url=new URL(location.href),q=url.searchParams.get('lang');
  if(url.searchParams.has('lang')){url.searchParams.delete('lang');history.replaceState(history.state,'',url.pathname+url.search+url.hash);}
  if(supported(q)){store(q);return q;}
  try{const s=localStorage.getItem(key);if(supported(s))return s;}catch{}return 'en';};
 let language=read();
 const originals=new WeakMap(), attributes=new WeakMap();
 const normalize=s=>s.replace(/\s+/g,' ').trim();
 const skip='script,style,svg,code,pre,iframe,[translate="no"],[data-language-switch]';
 // Text copied from an already-translated node (e.g. a dock built after i18n ran) must still know its English.
 const reverse=new Map();for(const k in dict)if(!reverse.has(dict[k]))reverse.set(dict[k],k);
 function english(value){const k=normalize(value);return reverse.has(k)?value.replace(k,reverse.get(k)):value;}
 function translated(value){const k=normalize(value);if(!Object.hasOwn(dict,k))return value;return value.replace(k,dict[k])===value?dict[k]:value.replace(k,dict[k]);}
 function text(node){
   if(!node.parentElement||node.parentElement.closest(skip)||!node.nodeValue.trim())return;
   let saved=originals.get(node);const current=node.nodeValue;
   if(!saved||current!==saved.en&&current!==saved.zh){const en=english(current);saved={en,zh:translated(en)};originals.set(node,saved);}
   const next=saved[language];if(current!==next)node.nodeValue=next;
 }
 function attr(el,name){
   if(!el.hasAttribute(name))return;
   let saved=attributes.get(el);if(!saved){saved={};attributes.set(el,saved);}
   const current=el.getAttribute(name);let pair=saved[name];
   if(!pair||current!==pair.en&&current!==pair.zh){const en=english(current);pair=saved[name]={en,zh:translated(en)};}
   if(current!==pair[language])el.setAttribute(name,pair[language]);
 }
 function visit(root){
   if(root.nodeType===Node.TEXT_NODE){text(root);return;}
   if(root.nodeType!==Node.ELEMENT_NODE||root.matches(skip))return;
   for(const name of ['aria-label','title','placeholder','alt','data-label','data-cursor-label'])attr(root,name);
   for(const node of root.childNodes)visit(node);
 }
 function syncLinks(){
  for(const a of document.querySelectorAll('a[href*="lang="]')){
   const raw=a.getAttribute('href');let u;try{u=new URL(raw,location.href);}catch{continue;}
   if(u.origin!==location.origin||!u.searchParams.has('lang'))continue;
   u.searchParams.delete('lang');a.setAttribute('href',u.pathname+u.search+u.hash);
  }
 }
 function controls(){
  document.documentElement.lang=language==='zh'?'zh-CN':'en';document.documentElement.dataset.language=language;
  const ball=document.querySelector('[data-language-toggle]');if(!ball)return;
  const target=language==='zh'?'English':'中文';
  ball.setAttribute('aria-label',language==='zh'?'Switch to English':'切换至中文');
  ball.querySelector('[data-language-target]').textContent=target;
 }
 let observer;
 function apply(){observer?.disconnect();visit(document.body);visit(document.querySelector('title'));controls();syncLinks();observer?.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','title','placeholder','alt','data-label','data-cursor-label']});}
 function choose(next){
  if(!supported(next)||next===language)return;language=next;store(next);apply();
  document.querySelector('[data-language-status]').textContent=next==='zh'?'已切换至中文':'Switched to English';
 }
 function start(){
  // One round button (globe), tap = switch between English and 中文. The capsule shape stays reserved for the dock.
  const bar=document.createElement('div');bar.className='language-switch';bar.dataset.languageSwitch='';
  bar.innerHTML='<button type="button" class="language-ball" data-language-toggle><svg class="language-globe" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="128" cy="128" r="96"/><path d="M88 128c0 37.46 13.33 70.92 34.33 93.49a7.9 7.9 0 0 0 11.34 0C154.67 198.92 168 165.46 168 128s-13.33-70.92-34.33-93.49a7.9 7.9 0 0 0-11.34 0C101.33 57.08 88 90.54 88 128Z"/><path d="M37.46 96h181.08M37.46 160h181.08"/></svg><span class="language-tip" data-language-target aria-hidden="true"></span></button><span class="language-status" data-language-status role="status" aria-live="polite"></span>';
  document.body.append(bar);
  const ball=bar.querySelector('[data-language-toggle]');
  ball.addEventListener('click',()=>{
   choose(language==='zh'?'en':'zh');
   ball.classList.remove('is-spun');void ball.offsetWidth;ball.classList.add('is-spun');
  });
  observer=new MutationObserver(records=>{
   observer.disconnect();for(const r of records){if(r.type==='childList')r.addedNodes.forEach(visit);else if(r.type==='characterData')text(r.target);else visit(r.target);}
   observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','title','placeholder','alt','data-label','data-cursor-label']});
  });apply();
  window.addEventListener('popstate',()=>{language=read();apply();});
  window.addEventListener('pageshow',()=>{language=read();apply();});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
