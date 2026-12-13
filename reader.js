let chapter=-1,bookOrder=false
const pagesOf=b=>b.pars.filter(x=>x.length<80)
function openBook(i){chapter=i;bookOrder=Math.random()<.5;go(14)}
function bookLink(i){return btn(t('Mélyolvasás · ','Read · ')+t(books[i].title.split(' • ')[0],books[i].et)+' ↗','openBook('+i+')','wide')}
function related(i,kind){let j=books.findIndex(b=>b[kind]===i);return j<0?'':bookLink(j)}
function bookGrid(query=''){
return books.map((b,i)=>{
let name=t(b.title,b.et),match=fold(t([b.title,...b.pars,...b.q,b.task].join(' '),[b.et,b.desc,...b.eq].join(' '))).includes(fold(query))
if(!match)return ''
let words=[...b.pars,...b.q,b.task].join(' ').split(/\s+/).length
return btn('<small>0'+(i+1)+' / '+t(words+' szó','Summary')+'</small><b>'+name.split(' • ')[0]+'</b><p>'+t(name.split(' • ')[1]||'',b.desc.split('. ')[0])+'</p>','openBook('+i+')','tile')
}).join('')||t('Nincs ilyen részlet.','No results.')
}
function sheetSource(b){return '<a target="_blank" rel="noopener noreferrer" href="'+b.url+'">'+b.source+' ↗</a>'}
function jumpPart(i){let el=$('#part'+i);el.scrollIntoView({block:'start'});el.focus({preventScroll:true})}
function keepPart(i){s.bookmark=[chapter,i];save();$('#saved').textContent=t('Elmentve · ','Saved · ')+pagesOf(books[chapter])[i]}
function resume(){let a=s.bookmark;openBook(a[0]);jumpPart(a[1])}
function respond(v){let q=t(books[chapter].q,books[chapter].eq);$('#outcome').innerHTML='<h3>'+t(v===1?'Jól következtettél':'Gondold át ezt is',v===1?'Good reasoning':'Consider this')+'</h3><p>'+q[3]+'</p>'}
function reader(){
if(chapter===-1)return '<p>'+t('Nyolc hosszabb fejezet, döntési feladatokkal. Az esetek fiktívek.','Eight English summaries with decisions. Switch to HU for full chapters.')+'</p>'+(!s.en&&s.bookmark?btn('Folytatás · '+pagesOf(books[s.bookmark[0]])[s.bookmark[1]],'resume()','cta'):'')+'<input id=booksearch type=search aria-label="Search chapters" placeholder="'+t('Keresés a fejezetek teljes szövegében…','Search summaries…')+'" oninput="document.getElementById(\'booklist\').innerHTML=bookGrid(this.value)"><div id=booklist class=grid>'+bookGrid()+'</div>'
let b=books[chapter],q=t(b.q,b.eq),j=-1
let h=btn(t('← Összes fejezet','← All summaries'),'openBook(-1)')+'<article class=longread><small>MENTIS / 0'+(chapter+1)+' · '+t('ESET ÉS ELEMZÉS','ENGLISH SUMMARY')+'</small><h1>'+t(b.title.split(' • ')[0],b.et)+'</h1>'
if(s.en)h+='<p>'+b.desc+'</p>'+btn('Read full chapter in Hungarian','s.en=false;go(14)')
else h+='<p>'+b.title.split(' • ')[1]+'</p><details class=toc><summary>Ugrás egy alfejezethez</summary>'+pagesOf(b).map((v,i)=>btn(v,'jumpPart('+i+')','wide')).join('')+'</details><div role=status id=saved></div>'+b.pars.map(v=>v.length<80?'<h2 id=part'+(++j)+' tabindex="-1"><small>0'+(j+1)+'</small> '+v+'</h2>'+btn('◇ Könyvjelző ide','keepPart('+j+')','pin'):'<p>'+v+'</p>').join('')
return h+'<div class=recall><small>'+t('TE KÖVETKEZEL','YOUR DECISION')+'</small><h3>'+q[0]+'</h3>'+(bookOrder?[1,2]:[2,1]).map(i=>btn(q[i],'respond('+i+')','wide')).join('')+'<div id=outcome aria-live=polite></div></div>'+(s.en?'':'<h2>Saját gyakorlat</h2><p>'+b.task+'</p>')+'<details><summary>'+t('Jegyzet a kapcsolódó leckéhez','Linked lesson notes')+'</summary>'+note(b.lesson)+'</details><p>'+sheetSource(b)+'</p><div class=row>'+btn(t('Szerepgyakorlat','Practice'),'pick('+b.role+',9)','cta')+btn(L[b.lesson][1],'start('+b.lesson+')')+btn(t('Következő fejezet →','Next →'),'openBook('+((chapter+1)%books.length)+')')+'</div></article>'}
function validBookmark(a){return a===undefined||(Array.isArray(a)&&a.length===2&&a.every(Number.isInteger)&&!!books[a[0]]&&!!pagesOf(books[a[0]])[a[1]])}
