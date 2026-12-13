const $ = id => document.getElementById(id);
const names = ['고양이 탐정 사무소', '데이터 센터', '윤리시티 학교', '마을버스 정류장', '아이돌 기획사'];
const colors = ['#ad4223','#3458aa','#16675e','#286631','#79469c'];
const small = matchMedia('(orientation:portrait) and (max-aspect-ratio: 4/5)');
const done = id => {
  try { return localStorage.getItem('ethicity.passport.v1.'+id) === '1'; }
  catch { return false; }
};
function render() {
  const {w,h,k,stops,layers,buildings}=drawCity(small.matches);
  const map=$('map');
  map.style.setProperty('--ratio',w/h);
  map.innerHTML='<div class="island"><svg width="100%" height="100%" viewBox="0 0 '+w+' '+h+'" aria-hidden="true">'+layers+'</svg></div>';
  const island=map.firstElementChild;
  island.classList.toggle('tall',small.matches);
  games.forEach((game,i)=>{
    const b=document.createElement('button'), [x,y]=stops[i];
    b.className='place';
    b.style.cssText='left:'+100*x/w+'%;top:'+100*y/h+'%;width:'+180*k*100/w+'%;--tone:'+colors[i];
    b.setAttribute('aria-haspopup','dialog');
    b.innerHTML='<svg viewBox="-90 -112 180 140" aria-hidden="true">'+buildings[i]+'</svg><span class="pin"><strong>'+names[i]+'</strong><small>'+game.topic+'</small></span>';
    b.onclick=()=>openGame(i);
    island.append(b);
  });
  refresh();
}
function refresh(){
  let count=0;
  document.querySelectorAll('.place').forEach((b,i)=>{
    const complete=done(games[i].id);
    b.classList.toggle('complete',complete);
    b.setAttribute('aria-label',names[i]+' · '+games[i].title+' · '+games[i].topic+(complete?' · 완주':''));
    if(complete) count++;
  });
  $('score').innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v5a6 6 0 0 1-12 0zM6 6H2q0 7 5 6m11-6h4q0 7-5 6m-5 3v5m-5 0h10" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="#ffcc62"/></svg>완주 '+count+' / 5';
}
const dialog=document.querySelector('dialog');
function info(game,inDialog) {
  return '<img class="poster" src="city/'+game.id+'.webp" alt=""><div class="copy"><b>'+game.topic+'</b><h2'+(inDialog?' id="title"':'')+'>'+game.title+'</h2><p>'+game.about+'</p><a class="start" href="'+game.url+'">게임 시작하기 <span aria-hidden="true">→</span></a></div><img class="qr" src="city/'+game.id+'.png" alt="'+game.title+' 접속 QR 코드">';
}
function openGame(i) {
  $('detail').innerHTML=info(games[i],true);
  dialog.showModal();
  dialog.scrollTop=0;
}
$('close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog) dialog.close()};
$('list').innerHTML=games.map(game=>'<article>'+info(game,false)+'</article>').join('');
function view() {
  const list=location.hash==='#games';
  $('list').hidden=!list;
  $('map').hidden=list;
  $('toggle').querySelector('span').textContent=list?'지도 보기':'목록 · QR';
  document.body.classList.toggle('listing',list);
}
$('toggle').onclick=()=>{location.hash=$('list').hidden?'games':'city'};
window.addEventListener('hashchange',view);
small.addEventListener('change',render);
window.addEventListener('pageshow',refresh);
window.addEventListener('storage',refresh);
render();
view();
