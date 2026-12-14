const glyphs=['M3 11 12 3 21 11V21H15V14H9V21H3Z','M12 6Q6 2 2 5V19Q6 16 12 20Q18 16 22 19V5Q18 2 12 6V20','M4 5H10L12 8H21V20H4Z','M4 9H16V21H4ZM8 5H20V17','M5 4H19V20H5ZM9 9H15M9 13H14','M4 20V7M9 20V3M14 20V6L19 19M2 21H22','M2 7H22M2 17H22M7 4V10M16 14V20','','M4 21Q4 14 12 14T20 21M16 7A4 4 0 1 1 8 7A4 4 0 1 1 16 7','M3 4H21V17H11L6 21V17H3ZM7 10H17','M9 3H15M10 3V10L4 20H20L14 10V3M8 14H16','M12 2A10 10 0 1 1 11.99 2M8 16L10 10L16 8L14 14Z','M5 4H19V21H5ZM8 12L11 15L16 9','M4 4H9V9H4ZM15 15H20V20H15ZM9 6H18V15M6 9V18H15']
glyphs[14]='M4 3H20V21L12 16L4 21ZM8 7H16M8 11H14';glyphs[15]='M12 3A9 9 0 1 0 12.01 3M12 7V12L15 15M3 12H6M18 12H21';glyphs[17]='M3 6L12 2L21 6L12 10ZM6 8V14Q12 18 18 14V8M21 6V12';glyphs[16]='M4 20L10 14M14 10L20 4M9 4H4V9M15 20H20V15M8 8L16 16';function icon(i){return '<svg class=icon aria-hidden="true" viewBox="0 0 24 24"><path d="'+glyphs[i]+'" /></svg>'}
function renderDesign(p){
document.querySelectorAll('nav button:not(.gh)').forEach(el=>{let m=(el.getAttribute('onclick')||'').match(/go\((\d+)\)/),i=m?+m[1]:14;el.insertAdjacentHTML('afterbegin',icon(i))})
let art=document.querySelector('section>svg')
if(art){art.outerHTML='<canvas id=iris aria-hidden=true></canvas>';eye()}
document.querySelectorAll('.quick .tile').forEach((el,k)=>{el.insertAdjacentHTML('afterbegin',badge(k))})
document.querySelectorAll('#people .tile').forEach((el,k)=>el.insertAdjacentHTML('afterbegin',badge(k%3)))
if(p===9&&person>=0){let a=document.querySelector('article');a.insertAdjacentHTML('afterbegin','<div class=steps>'+[0,1,2].map((v,i)=>'<span class="'+(i<=historyLog.length?'active':'')+'">'+t(['Nyitás','Válasz','Lezárás'],['Open','Respond','Close'])[i]+'</span>').join('')+'</div>')}
}
function badge(k){
let lines=''
for(let i=0;i<17;i++){let a=i*3;lines+=k===0?'<ellipse cx="46" cy="45" rx="'+(9+i*1.7)+'" ry="'+(12+i*1.6)+'" transform="rotate('+a+' 46 45)"/>':k===1?'<path d="M4 '+(22+i*3)+' C37 '+(90-i*5)+' 52 '+(-28+i*5)+' 88 '+(22+i*3)+'"/>':'<path d="M45 '+(3+i*1.9)+'L'+(87-i*2)+' 45 45 '+(87-i*2)+' '+(3+i*2)+' 45Z"/>'}
return '<svg aria-hidden="true" class=badge viewBox="0 0 90 90">'+lines+'</svg>'}
function eye(){
let canvas=$('#iris'),ctx=canvas.getContext('2d');if(!ctx)return
canvas.width=1080;canvas.height=840;ctx.scale(2,2);ctx.translate(270,210)
let seed=765,rand=()=>((seed=seed*16807%2147483647)/2147483647),gold=s.light?'#966523':'#ffce87',aqua=s.light?'#006465':'#6be7dc',ink=s.light?'#e7f2ef':'#081322'
function line(x,y,u,v,col,o,w=.6){ctx.globalAlpha=o;ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()}
function ring(r,col,o,d=[]){ctx.globalAlpha=o;ctx.strokeStyle=col;ctx.setLineDash(d);ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.stroke();ctx.setLineDash([])}
for(let i=0;i<620;i++){let x=rand()*520-260,y=rand()*408-204;ctx.fillStyle=aqua;ctx.globalAlpha=rand()*.45;ctx.fillRect(x,y,1,1)}
for(let i=0;i<360;i++){let a=i*Math.PI/180,r=i%30===0?183:i%5===0?176:170;line(166*Math.cos(a),166*Math.sin(a),r*Math.cos(a),r*Math.sin(a),i%30? aqua:gold,i%5?.28:.8)}
ring(161,aqua,.5);ring(190,aqua,.4,[1,5]);ring(131,gold,.5,[2,6])
for(let i=0;i<44;i++){let f=i/44;ctx.globalAlpha=.16;ctx.strokeStyle=i%8?aqua:gold;ctx.beginPath();ctx.moveTo(-237,0);ctx.bezierCurveTo(-95,-196+f*62,95,-196+f*62,237,0);ctx.bezierCurveTo(95,196-f*62,-95,196-f*62,-237,0);ctx.stroke()}
ctx.globalAlpha=1;ctx.beginPath();ctx.arc(0,0,118,0,7);ctx.fillStyle=ink;ctx.fill()
for(let i=0;i<1800;i++){let a=rand()*6.283,r=41+rand()*39,end=90+rand()*28,col=i%7?aqua:gold;for(let j=0;j<5;j++){let v=r+(end-r)/(5-j),b=a+(rand()-.5)*.045;line(r*Math.cos(a),r*Math.sin(a),v*Math.cos(b),v*Math.sin(b),col,.06+rand()*.52,.24+rand()*.6);a=b;r=v}}
for(let i=0;i<450;i++){let a=rand()*6.283,r=38+rand()*14;line(r*Math.cos(a),r*Math.sin(a),(r+rand()*30)*Math.cos(a+.014),(r+rand()*30)*Math.sin(a+.014),gold,rand()*.72)}
ring(118,aqua,.9);ring(121,gold,.66);ring(37,gold,.8);ring(29,aqua,.68,[1,3]);ring(7,gold,1)
for(let i=0;i<4;i++){ctx.rotate(Math.PI/2);line(132,0,205,0,gold,.7);line(13,0,23,0,aqua,.68);ctx.globalAlpha=1;ctx.fillStyle=gold;ctx.beginPath();ctx.arc(161,0,3,0,7);ctx.fill()}
}

