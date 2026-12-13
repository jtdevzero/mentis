const exercises=[
[[5,13,2],[['90% siker','90% success'],['Kiinduló ár','Opening price'],['Másik szolgáltató','Other provider']],[['Keretezés','Framing'],['Horgony','Anchor'],['BATNA','BATNA']]],
[[14,0,4],[['Ki mondta először?','Who said it first?'],['Elfordult','Turned away'],['Két eltérő ok','Two possible causes']],[['Forrás','Source'],['Megfigyelés','Observation'],['Hipotézisek','Hypotheses']]],
[[7,8,11],[['Jól értem, hogy…?','Do I understand…?'],['Ezt nem vállalom.','I cannot take this on.'],['Tegnap csalódott voltam.','I felt disappointed yesterday.']],[['Pontosítás','Clarify'],['Határ','Boundary'],['Saját érzés','Own feeling']]]
]
let matches=[],turn=0
function matching(){let [refs,qs,labels]=exercises[mode-5],j=+s.en
if(turn===3)return '<h3>'+matches.filter((v,i)=>v===i).length+' / 3</h3>'+refs.map((id,i)=>'<h3>'+qs[i][j]+' → '+labels[i][j]+'</h3><p>'+L[id][8]+'</p>').join('')+btn(t('Új kör','Again'),'turn=0;matches=[];go(10)')
return '<small>'+ (turn+1)+'/3</small><h2>'+qs[turn][j]+'</h2>'+[0,1,2].map(n=>(n+turn*2+mode)%3).map(i=>btn(labels[i][j],'matches.push('+i+');turn++;go(10)','wide')).join('')}

