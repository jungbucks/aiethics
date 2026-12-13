// Coordinates are shared by the drawn streets and the keyboard-accessible stops.
function drawCity(narrow) {
  const [w,h,k] = narrow ? [460,780,.83] : [1200,660,1.06];
  const stops = narrow ? [[136,180],[324,180],[230,404],[136,610],[324,610]]
                       : [[270,210],[600,184],[930,216],[395,456],[795,456]];
  const g=(x,y,s,a)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+a+'</g>';
  const path=(d,f,stroke='none',n=1,more='')=>'<path d="'+d+'" fill="'+f+'" stroke="'+stroke+'" stroke-width="'+n+'" '+more+'/>';
  const box=(x,y,w,h,f,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"/>';
  const oval=(x,y,a,b,f)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'"/>';
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const ink='#275267', cream='#fff8da', shade='#245c5633';
  let seed=14;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  const coast = narrow
    ? 'M21 135Q20 35 118 26Q240 10 347 27Q444 35 441 131L445 642Q445 746 333 748L131 750Q18 751 16 650Z'
    : 'M63 189Q78 38 235 32L390 38Q550 7 728 31L957 32Q1129 36 1144 196L1144 459Q1138 604 994 613L746 611Q597 645 446 610L220 614Q69 596 59 465Z';
  const line=(d,c,width,more='')=>path(d,'none',c,width,more);
  const waves=repeat(narrow?240:750,()=>g(rand()*(w+540)-270,rand()*(h+240)-120,.45+rand(),line('M0 0h12m4 0h3','#ffffff85',2,'stroke-linecap="round"')));
  let layers='<defs><linearGradient id="turf" x2=".3" y2="1"><stop stop-color="#d3e988"/><stop offset=".6" stop-color="#b5df73"/><stop offset="1" stop-color="#7ccc87"/></linearGradient></defs>'+waves;
  layers+=g(0,14,1,line(coast,'#80eadb88',56)+line(coast,'#bbfff0',35)+path(coast,'#258e96','#48bfbc',28));
  layers+=g(0,13,1,path(coast,'#e8a36a','#bc7e54',15))+g(0,6,1,line(coast,'#ffcf88',17))+path(coast,'url(#turf)','#fff0ba',14);
  layers+='<clipPath id="ground">'+path(coast,'white')+'</clipPath><g clip-path="url(#ground)">';
  layers+=repeat(narrow?250:520,()=>g(rand()*w,rand()*h,rand()+.3,path('M0 0l-2 -4 5 3 2 -5 1 6','#589e593b')));
  const pond=(x,y,s)=>g(x,y,s,
    oval(0,0,64,34,'#87b85f')+oval(-2,-3,59,32,'#fff0bc')+oval(-2,-3,54,28,'#49bbbf')+oval(0,2,49,22,'#77ded4')+
    line('M-37 -9h21M3 7h26M-21 13h9','#ffffffab',3)+oval(-28,5,8,4,'#41a972')+oval(-29,2,4,3,'#ffe6ee'));
  const court=(x,y,s)=>g(x,y,s,box(-50,-34,100,68,'#79bc84',9)+box(-46,-30,92,60,'#4a9f98',6)+
    line('M-40 -24H40V24H-40ZM0 -24V24M-40 -12H-20V12H-40M40 -12H20V12H40','#d7f1de',2)+
    line('M-10 0a10 10 0 1 0 20 0a10 10 0 1 0 -20 0','#d7f1de',2));
  if(narrow) layers+=pond(344,396,.56)+court(111,396,.73);
  else layers+=pond(926,458,1)+court(257,457,.97);
  // The loop, cross streets and roundabout are stroked together. No road ends at the shore.
  const loop=narrow
    ? 'M128 61H332Q417 61 417 146V627Q417 707 337 707H123Q43 707 43 627V146Q43 61 128 61Z'
    : 'M254 78H946Q1092 78 1092 218V432Q1092 571 946 571H254Q108 571 108 432V218Q108 78 254 78Z';
  const ring='M560 321a40 40 0 1 1 80 0a40 40 0 1 1 -80 0Z';
  const streets=loop+(narrow?'M43 274H417M43 496H417':'M108 321H560M640 321H1092'+ring);
  const lane=narrow?19:29;
  layers+=line(streets,'#71b26e',lane+16)+line(streets,'#ffeab8',lane+12)+line(streets,'#fff9df',lane+5)+line(streets,'#667c91',lane)+line(streets,'#fff6d5',narrow?1.6:2.2,'stroke-dasharray="9 10"');
  const crossing=(x,y)=>g(x,y,narrow?.66:1,repeat(6,i=>box(-9,i*4.4-12,18,2.6,'#fffcee',1)));
  layers+=narrow?crossing(96,274)+crossing(353,496):crossing(194,321)+crossing(467,321)+crossing(733,321)+crossing(1006,321)+crossing(422,78)+crossing(782,571);
  layers+='</g>';
  const fountain=(x,y)=>g(x,y,.72,oval(0,0,31,29,'#578f73')+oval(0,-3,30,28,cream)+oval(0,-4,25,22,'#45b6cd')+
    oval(0,0,22,15,'#87e8e8')+oval(0,1,12,6,'#e6ffff')+box(-4,-21,8,23,'#fff8de')+oval(0,-16,15,7,'#dc9f70')+
    oval(0,-20,16,6,cream)+line('M-16 -6Q-15 -47 0 -20Q10 -47 17 -6M0 -20V-41','#c5faff',3)+oval(0,-42,3,4,'white'));
  if(!narrow) layers+=fountain(600,321);
  const tree=(x,y,s)=>g(x,y,s,oval(7,1,17,6,shade)+box(-3,-22,6,24,'#955735',3)+oval(0,-24,15,20,'#27826a')+oval(-3,-29,13,16,rand()>.55?'#48b66c':'#69c855')+oval(-7,-35,5,6,'#b1e66b'));
  const pine=(x,y,s)=>g(x,y,s,oval(3,0,16,6,shade)+box(-3,-18,6,19,'#825239')+path('M0 -51L-16 -8Q0 1 16 -8Z','#187760')+path('M0 -51L-16 -8L-3 -11Z','#56b772')+path('M0 -51L-12 -23Q0 -16 12 -23Z','#319965'));
  const grove=(x,y,n,s=1)=>repeat(n,i=>(i%3?tree:pine)(x+22*i*s,y+rand()*14*s,(.72+rand()*.43)*s));
  const home=(x,y,c,s=.83)=>g(x,y,s,oval(8,0,29,8,shade)+box(-19,-30,39,31,cream)+box(11,-30,9,31,'#e0c995')+box(11,-52,6,25,'#996454')+path('M-25 -24L-10 -45H10L25 -24Z',c)+path('M10 -45L25 -24H14Z','#63283748')+box(-8,-17,10,18,ink)+box(6,-17,9,10,'#77bfc7'));
  const flowers=(x,y,n)=>repeat(n,()=>g(x+rand()*28,y+rand()*11,.7,oval(1,1,6,3,'#539d68')+oval(-1,-2,4,4,rand()>.5?'#fff4a5':'#ff9472')));
  const bench=(x,y)=>g(x,y,.8,oval(0,0,22,4,shade)+box(-13,-14,3,15,ink)+box(10,-14,3,15,ink)+box(-17,-16,34,7,'#b76b38',2)+box(-17,-7,34,5,'#fa9c54',2));
  const lamp=(x,y)=>g(x,y,narrow?.64:.88,oval(3,1,8,3,shade)+box(-2,-32,4,33,ink)+box(-5,-4,10,5,ink,2)+box(-6,-39,12,12,ink,2)+box(-4,-38,8,9,'#ffe68a',2)+path('M-8 -38L0 -45L8 -38Z',ink));
  const village=(x,y)=>home(x,y,'#ef7855')+home(x+37,y+18,'#ffb04a')+tree(x-24,y+10,.76);
  if(narrow) {
    layers+=grove(87,124,3,.73)+grove(208,175,3,.8)+grove(328,124,3,.72)+flowers(204,218,5)
      +grove(105,337,5,.59)+grove(270,341,6,.68)+home(129,346,'#ef7855',.63)
      +bench(110,445)+flowers(323,445,6)+grove(329,446,3,.72)
      +grove(175,567,6,.73)+home(215,581,'#44a4bc',.7)+grove(218,659,3,.6)
      +lamp(222,253)+lamp(391,480)+lamp(235,686)+flowers(202,96,4);
  } else {
    layers+=grove(162,213,3)+grove(349,161,6)+village(413,203)+grove(496,235,2,.85)
      +grove(665,170,4)+village(773,218)+grove(990,217,3)+grove(678,272,4,.85)
      +grove(339,280,5,.81)+bench(470,275)+bench(983,269)+flowers(184,279,7)
      +grove(147,403,4)+grove(220,517,4,.65)+grove(469,490,4)+grove(627,495,4,.8)
      +village(576,447)+bench(607,496)+flowers(565,503,7)
      +grove(860,397,7)+grove(944,511,4)+grove(250,607,7,.46)+grove(687,607,9,.42)
      +lamp(160,293)+lamp(517,293)+lamp(700,293)+lamp(1054,293)+lamp(282,539)+lamp(912,538);
  }
  const car=(x,y,c)=>g(x,y,narrow?.63:.9,box(-16,-6,34,17,shade,6)+box(-17,-9,34,16,c,6)+box(-9,-8,18,10,ink,4)+box(-5,-10,10,12,c,3)+box(12,-7,3,4,cream,1));
  function drive(x,y,color,start,end) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return car(x,y,color);
    return '<g>'+car(0,y,color)+'<animateTransform attributeName="transform" type="translate" from="'+start+' 0" to="'+end+' 0" dur="4.6s" fill="freeze"/></g>';
  }
  layers+=narrow?car(166,274,'#ffac2c')+car(262,496,'#f76558')+drive(180,707,cream,80,270):car(321,321,'#ff9147')+car(879,321,cream)+car(579,571,'#fa765c')+drive(670,78,'#ffc33f',355,925);
  const boat=(x,y,s)=>g(x,y,s,oval(2,4,27,7,'#178bad66')+path('M-23 -4H22L13 6H-13Z',cream)+path('M-2 -43V-9H-21Z','#ff7651')+path('M2 -33V-9H19Z','white'));
  const buoy=(x,y)=>g(x,y,.85,oval(1,3,10,4,'#2280ad88')+oval(0,-2,6,7,'#f85b48')+box(-6,-3,12,3,cream)+box(-1,-14,2,7,ink));
  layers+=narrow?boat(38,764,.73)+buoy(430,60):boat(66,90,1.05)+boat(1173,558,1.04)+boat(92,617,.8)+buoy(32,372)+buoy(1178,199);
  const bird=(x,y,s)=>g(x,y,s,line('M-11 -5Q-2 -5 0 1Q3 -6 11 -5','#ffffff',3,'stroke-linecap="round"'));
  layers+=narrow?bird(46,21,.77)+bird(62,5,.5):bird(1146,80,.86)+bird(1164,58,.64)+bird(77,553,.67);
  const windows=(x,y,count,c=ink)=>repeat(count,i=>box(x+i*19,y,13,18,c,2)+box(x+2+i*19,y+2,9,6,'#a7e5f4',1)+box(x+2+i*19,y+10,9,6,'#7cb9da'));
  const door=box(-12,-31,24,31,ink,3)+box(-9,-28,8,25,'#95dbea')+box(1,-28,8,25,'#68b3d3');
  const steps=box(-21,-2,42,6,'#d4ae85',2)+box(-26,3,52,5,cream,2);
  const cat=path('M-24 -9L-22 -28L-10 -18Q0 -21 10 -18L22 -28L24 -9Q27 16 0 16Q-27 16 -24 -9','#fff6db',ink,3)+oval(-10,-3,3,4,ink)+oval(10,-3,3,4,ink)+path('M-5 3Q0 10 5 3','none',ink,2.5);
  const wheel=x=>oval(x,0,9,9,'#23435a')+oval(x,0,4,4,'#a5c5cf');
  const art=[
    box(-52,-54,104,53,'#e69d4a',4)+box(-52,-55,92,53,'#ffda86',4)+path('M-62 -51L-37 -80H37L62 -51Z','#bc4946')+path('M-62 -55L-40 -86H36L49 -55Z','#fb7253')+box(-60,-55,120,8,'#9d483b',3)+windows(-45,-33,2)+windows(18,-33,2)+door+steps+g(0,-64,.99,cat)+g(36,-10,1,oval(0,0,15,15,'#bbeff5bb')+oval(0,0,14,14,ink)+oval(0,0,10,10,'#b9e4ed')+path('M9 10l12 14','none',ink,7)),
    repeat(3,i=>g((i-1)*38,0,1,box(-18,i===1?-89:-61,36,i===1?90:62,'#324880',5)+box(-18,i===1?-89:-61,30,i===1?90:62,'#5778c5',5)+repeat(i===1?5:3,j=>box(-14,-18-j*14,24,10,'#1b385e',2)+box(-11,-15-j*14,10,3,'#7deaff')+oval(6,-14-j*14,2,2,'#ffe783'))))+g(0,-67,1,oval(0,0,20,20,'#224875')+path('M4 -16L-12 3H-2L-6 17L12 -4H2Z','#ffe759'))+steps,
    box(-61,-46,122,46,'#fff0c9')+windows(-55,-32,6)+box(-65,-52,130,9,'#387e80',2)+box(-24,-69,48,69,'#ec9d60')+path('M-32 -65L0 -92L32 -65Z','#277c7b')+path('M-26 -67L0 -88L23 -67Z','#3bb59d')+oval(0,-51,14,14,ink)+oval(0,-51,11,11,cream)+path('M0 -59V-51L6 -48','none',ink,2.5)+door+steps+path('M0 -91V-109L22 -103L0 -97','#ff7255',ink,1.3),
    box(-60,-55,116,50,'#458062',4)+box(-55,-48,105,38,'#ceead5')+box(-66,-64,131,12,'#fff4cc',5)+box(-66,-60,131,9,'#289078',4)+box(-44,-38,107,42,'#177161',8)+box(-44,-41,102,38,'#ffc644',7)+box(-44,-33,100,21,'#2e5264',3)+repeat(5,i=>box(-41+i*19,-31,16,15,'#b4e8f1',2))+box(-44,-10,101,5,'#fff8dd')+wheel(-23)+wheel(39)+box(-67,-64,5,70,ink)+oval(-65,-67,18,18,ink)+oval(-65,-67,15,15,'#fffaf1')+box(-74,-76,18,16,'#28a379',3)+box(-72,-74,14,7,cream),
    box(-52,-65,104,64,'#714696',6)+box(-51,-65,92,61,'#a784dd',6)+box(-42,-56,74,43,'#403870',5)+repeat(12,i=>box(-37+i*5.5,-34-Math.sin(i*2)*10,3,15+Math.sin(i*2)*10,i%2?'#ff9fbd':'#60e5f1',2))+box(-57,-68,113,9,'#f6bdfe',3)+box(-56,-19,109,6,'#ffd0ce',3)+box(-27,-13,53,13,'#514176')+steps+oval(0,-66,25,25,'#5e458a')+path('M0 -87L6 -74L21 -72L10 -61L13 -47L0 -54L-13 -47L-10 -61L-21 -72L-6 -74Z','#ffdb74')
  ];

  const details=[
    // Terracotta tiles, little striped awnings and a brass magnifier.
    repeat(2,j=>repeat(3,i=>path('M'+(-43+i*6+j*74)+' -67l-4 8','none','#d9533c',2)))+
    repeat(2,j=>repeat(5,i=>box(-48+i*6.6+j*63,-38,6.6,8,i%2?cream:'#ed6250',2)))+
    path('M30 -14q2 -5 7 -5','none','white',2)+oval(42,-6,1.6,1.6,cream),
    // Receiver and small terminal lights.
    g(-39,-61,1,line('M0 0V-16',ink,3)+oval(0,-17,3,3,'#ff933b')+
      line('M-6 -22q-4 5 0 10M6 -22q4 5 0 10',ink,2))+
    repeat(3,i=>box(-52+38*i,-4,29,4,'#1e396c',2)),
    // Clock face, planters and front steps.
    repeat(4,i=>oval(Math.round(Math.sin(i*Math.PI/2)*9),-51+Math.round(Math.cos(i*Math.PI/2)*9),1,1,ink))+
    repeat(2,j=>g(-43+86*j,-4,1,box(-16,-3,32,7,'#bb744f',2)+repeat(6,i=>oval(-13+i*5,-5,4,4,i%2?'#389d77':'#4fb06a'))+repeat(3,i=>oval(-10+i*10,-7,2.5,2.5,i%2?'#ff9784':cream)))),
    // Bus shelter, reflection and rear lights.
    repeat(7,i=>box(-47+i*15,-62,8,6,'#79caa3',1))+box(49,-9,6,4,'#ff6642',2)+box(-44,-10,6,4,cream,2)+
    repeat(5,i=>path('M'+(-40+i*19)+' -18l8 -12h4l-8 12Z','#fff9e77f')),
    // Lit marquee and roof antenna.
    repeat(12,i=>oval(-49+8.5*i,-16,1.5,1.5,cream))+
    path('M-40 -68V-84M-45 -79H-35', 'none','#604083',3)+oval(-40,-85,3,3,'#ffed83')+
    repeat(2,i=>box(-42+70*i,-11,9,8,'#ffe38b',2))
  ];
  const buildings=art.map((a,i)=>oval(6,6,80,17,shade)+oval(0,2,78,15,'#dcaa65')+oval(0,-2,78,15,'#fff2c8')+
    path('M-55 1L-25 -11H41L64 2L38 9H-31Z','#b57e5638')+(!narrow && i===1 ? g(0,0,.88,a+details[i]) : a+details[i]));
  return {w,h,k,stops,layers,buildings};
}
