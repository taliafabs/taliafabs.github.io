// Highlights the current section in the menu. Works for any links added to the menu. Written by Claude.
{
const links=[...document.querySelectorAll('nav a')], secs=links.map(l=>document.querySelector(l.getAttribute('href')));
let last=-1;
const mark=()=>{let k=0;secs.forEach((x,i)=>{if(x.getBoundingClientRect().top<140)k=i});if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)k=secs.length-1;if(k===last)return;last=k;links.forEach((l,i)=>i===k?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current'));
  // On a phone, a long menu scrolls sideways: keep the current link in view.
  const bar=links[k].parentElement;bar.scrollLeft=links[k].offsetLeft-(bar.clientWidth-links[k].offsetWidth)/2};
addEventListener('scroll',mark,{passive:true});addEventListener('resize',mark);mark();
}
