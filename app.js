(()=>{'use strict';
const messages=window.GIFT_MESSAGES||[];
const app=document.getElementById('app'),slide=document.getElementById('slide'),message=document.getElementById('message'),subtitle=document.getElementById('subtitle'),emoji=document.getElementById('emoji'),hint=document.getElementById('hint'),photo=document.getElementById('photo'),photoWrap=document.getElementById('photoWrap');
let index=0,locked=false,startY=null,startX=null;
function render(){
 const item=messages[index]||{};const gift=item.type==='gift';app.classList.toggle('gift',gift);
 message.textContent=item.title||'';subtitle.textContent=item.subtitle||'';emoji.textContent=item.emoji||(gift?'✈️':'💀');
 hint.textContent=gift?'↑ Scorri a tuo rischio':'↑ Scorri verso l’alto';
 if(item.image&&typeof item.image==='string'){
  photoWrap.hidden=false;photo.src=item.image;photo.alt='Foto ricordo: '+(item.title||'');
 }else{photoWrap.hidden=true;photo.removeAttribute('src')}
 // Le note extra del regalo compaiono in fondo alla descrizione.
 if(gift&&item.footnote)subtitle.textContent+='\n\n'+item.footnote;
}
function next(){if(locked||!messages.length)return;locked=true;slide.classList.remove('enter');slide.classList.add('exit');setTimeout(()=>{index=(index+1)%messages.length;render();slide.classList.remove('exit');void slide.offsetWidth;slide.classList.add('enter');setTimeout(()=>{locked=false},280)},200)}
app.addEventListener('touchstart',e=>{if(e.touches.length!==1)return;startY=e.touches[0].clientY;startX=e.touches[0].clientX},{passive:true});
app.addEventListener('touchend',e=>{if(startY===null||!e.changedTouches.length)return;const dy=startY-e.changedTouches[0].clientY,dx=startX-e.changedTouches[0].clientX;startY=null;startX=null;if(dy>40&&Math.abs(dy)>Math.abs(dx)*1.15)next()},{passive:true});
app.addEventListener('wheel',e=>{e.preventDefault();if(e.deltaY>8)next()},{passive:false});
document.addEventListener('keydown',e=>{if(['ArrowDown','PageDown',' ','Enter'].includes(e.key)){e.preventDefault();next()}});
photo.addEventListener('error',()=>{photoWrap.hidden=true});
render();
})();
