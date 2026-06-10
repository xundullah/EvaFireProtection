/* ===== Eva Fire Protection — shared script ===== */
function makeSlider(rootId, autoMs){
  const root=document.getElementById(rootId);
  if(!root)return;
  const track=root.querySelector('.slides');
  const dotsWrap=root.querySelector('.dots');
  const count=track.children.length;
  let i=0,timer=null;
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if(dotsWrap){
    for(let k=0;k<count;k++){
      const b=document.createElement('button');
      b.setAttribute('aria-label','Slide '+(k+1));
      if(k===0)b.className='on';
      b.onclick=()=>{go(k);reset();};
      dotsWrap.appendChild(b);
    }
  }
  const dots=dotsWrap?[...dotsWrap.children]:[];

  function go(n){
    i=(n+count)%count;
    track.style.transform='translateX(-'+(i*100)+'%)';
    dots.forEach((d,x)=>d.classList.toggle('on',x===i));
  }
  const next=()=>go(i+1), prev=()=>go(i-1);
  function reset(){if(timer){clearInterval(timer);start();}}
  function start(){if(!reduce&&autoMs)timer=setInterval(next,autoMs);}

  const nb=root.querySelector('.next'), pb=root.querySelector('.prev');
  if(nb)nb.onclick=()=>{next();reset();};
  if(pb)pb.onclick=()=>{prev();reset();};

  let x0=null;
  root.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});
  root.addEventListener('touchend',e=>{
    if(x0===null)return;
    const dx=e.changedTouches[0].clientX-x0;
    if(Math.abs(dx)>40){dx<0?next():prev();reset();}
    x0=null;
  });
  root.addEventListener('mouseenter',()=>timer&&clearInterval(timer));
  root.addEventListener('mouseleave',start);
  start();
}

document.addEventListener('DOMContentLoaded',()=>{
  makeSlider('hero',6000);
  makeSlider('svc',7000);

  const burger=document.getElementById('burger');
  const navlinks=document.getElementById('navlinks');
  if(burger&&navlinks){
    burger.onclick=()=>navlinks.classList.toggle('open');
    navlinks.querySelectorAll('a').forEach(a=>a.onclick=()=>navlinks.classList.remove('open'));
  }

  const send=document.getElementById('send');
  if(send){
    send.onclick=()=>{
      const n=(document.getElementById('cn')||{}).value?.trim()||'';
      const note=document.getElementById('note');
      if(!n){note.textContent='Please add your name so we know who to reply to.';note.style.color='#ef8e1f';return;}
      note.textContent='Thanks '+n+' — this is a demo form. Connect it to your email or a form plugin to receive enquiries.';
      note.style.color='#1f9d4d';
    };
  }
});
