const $=q=>document.querySelector(q), main=$('main'), dialog=$('dialog')
const icon=(name,size=21)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`
const labels=['Learn','Practice','Live Help','Library','Progress']
const symbols=['pause','cloud','scan-eye','repeat-2','shield','scale','heart','target','key-round','hand','timer','speech','compass','heart','layers']
const wizard='<img class="wiz" src="wizard.svg" alt="Pip the wizard">'
const guide=t=>`<div class="guide">${wizard}<div><small>PIP</small>${t}</div></div>`
const btn=(t,fn,cls='primary')=>`<button class="${cls}" onclick="${fn}">${t}</button>`
const tile=i=>`<span class="tile c${i%5}">${icon(symbols[i],28)}</span>`
const bar=n=>`<div class="track"><div style="width:${n}%"></div></div>`
const pct=a=>a.length?Math.round(a.filter(Boolean).length/a.length*100)+'%':'—'
const fresh=()=>({done:0,base:[],results:{},xp:0,streak:0,day:0,seen:{}})
let s=fresh(),persistent=true,tab=0,level=0,game
try{Object.assign(s,JSON.parse(localStorage.okra1||'{}'))}catch{persistent=false}
const today=()=>{let d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000}
function save(){try{localStorage.okra1=JSON.stringify(s)}catch{persistent=false}stats()}
function stats(){
 $('#stats').innerHTML=btn(`<span class="fire">${icon('flame')} ${today()-s.day>1?0:s.streak}</span><span class="xp">${icon('zap')} ${s.xp} XP</span>`,'go(4)','counts')+btn(icon('settings',23),'settings()','gear')
 $('.gear').ariaLabel='Settings'
}
function reward(n){
 if(s.day!==today()){s.streak=s.day===today()-1?s.streak+1:1;s.day=today()}
 s.xp+=n;save()
 if(!reduced.matches)$('.xp').animate?.([{scale:1},{scale:1.16,color:'#ffcf56'},{scale:1}],280)
}
function sheet(title,body){
 dialog.innerHTML=`<div class="handle"></div><div class="between"><h2>${title}</h2><button aria-label="Close" onclick="dialog.close()">${icon('x')}</button></div>`+body
 dialog.showModal();dialog.scrollTop=0
}
function settings(){
 sheet('Settings',`<div class="tools">
 ${btn(icon('download',18)+' Back up to JSON','backup()','secondary')}${restoreControl()}
 ${btn(icon('rotate-ccw',18)+' Update app','updateApp(this)','secondary')}</div>
 <p id="updateStatus" role="status">Updates reload the app. Saved progress stays on this device. Backups contain progress only.</p><h3>Install OKRA</h3><p>Open the browser menu and choose Install app, or use Share → Add to Home Screen on iPhone. Open once online to cache all lessons.</p><h3>On this device</h3><p>${persistent?'Only progress is saved here. Anyone using this browser can see it.':'Storage unavailable. Progress may disappear when you leave.'} Live Help text stays in memory until you clear it or leave the tab in OKRA.</p>${btn('Clear progress','resetPrompt()','secondary')}<details><summary>Reading & credits</summary><p>Original practice inspired by Robert Glover’s No More Mr. Nice Guy, Manuel J. Smith’s When I Say No, I Feel Guilty, Robert Greene’s The 48 Laws of Power and Athol Kay’s The Married Man Sex Life Primer. These are selected ideas, not clinical advice.</p><p><a href="https://www.cci.health.wa.gov.au/Resources/Looking-After-Yourself/Assertiveness">CCI · Assert Yourself!</a><br><a href="https://www.nhs.uk/live-well/getting-help-for-domestic-violence/">NHS · Getting help</a><br><a href="LICENSES.txt">Fonts & icons</a></p></details>`)
}
function resetPrompt(){sheet('Erase all progress?',`<p>This permanently removes your scores, streak, XP and completed lessons on this device.</p>${btn('Erase everything','s=fresh();save();go(0)')}`)}
function go(n){
 const direction=n<tab||game?-1:1
 dialog.close();game=null;tab=n;level=Math.min(2,Math.floor(s.done/5))
 if(!$('nav').children.length)$('nav').innerHTML=labels.map((t,i)=>btn(icon(['book-open','dumbbell','messages-square','library-big','chart-no-axes-column-increasing'][i])+t,`go(${i})`,i===n?'active':'')).join('')
 $('nav').style.setProperty('--tab',n)
 document.querySelectorAll('nav button').forEach((b,i)=>{
  b.classList.toggle('active',i===n)
  b.setAttribute('aria-current',i===n?'page':'false')
 })
 stats();[learn,practice,live,library,progress][n]();window.scrollTo(0,0);enter(direction)
}
function chooseLevel(){sheet('Choose level',levels.map((l,i)=>btn(`Level ${i+1} · ${l} ${icon(i*5>s.done?'lock-keyhole':'chevron-right')}`,`level=${i};dialog.close();learn();enter()`,'choice')).join(''))}
function learn(){
 let count=Math.min(5,Math.max(0,s.done-level*5)),baseline=s.base.length<15
 main.innerHTML=`<section class="hero"><div>${btn('Level '+(level+1)+' '+icon('chevron-down',16),'chooseLevel()','pill')}<h1>${levels[level]}</h1>
 ${baseline?`<p>Get your starting score in 15 quick questions.</p>${btn((s.base.length?'Resume':'Start')+' assessment '+icon('arrow-right',18),'assess()')}`:`<p>${count} of 5 lessons complete</p>${bar(count*20)}`}</div>${wizard}</section>
 <div class="between section"><h2>Lesson path</h2><span>${count} / 5 completed</span></div>
 <div class="path">${lessons.map(([t,d],i)=>Math.floor(i/5)===level?`<button onclick="intro(${i})" class="row ${i===s.done?'current':''}">${tile(i)}<div><small>LESSON ${i+1}</small><strong>${t}</strong><span class="desc">${d}</span></div>${i===s.done?'<b class="primary">'+icon('play',15)+' Start</b>':i<s.done?icon('circle-check',24):icon('lock-keyhole',20)}</button>`:'').join('')}</div>
 ${level<2?btn('Level '+(level+2)+' · '+levels[level+1]+icon('chevron-right'), 'level++;learn();enter();window.scrollTo(0,0)','nextLevel'):''}`
}
function intro(i){
 if(i>s.done)return sheet('Lesson locked',`<p>Finish ${lessons[s.done][0]} to move forward. Every skill is also available in the library.</p>${btn('Go to next lesson',`intro(${s.done})`)}`)
 sheet(lessons[i][0],guide(lessons[i][2])+btn('Begin lesson '+icon('play',16),`start('lesson',${i},0)`))
}
function data(i,j){
 if(!j)return lessons[i].slice(3)
 const [q,a,b,r,c,d]=drills[i][j-1]
 return [['',q,a,b],['',r,c,d]]
}
function results(i){return Object.entries(s.results).filter(([k])=>k.startsWith(i+'-')).map(([,v])=>v)}
function nextDrill(i){
 let choices=Array.from({length:8},(_,k)=>k+2)
 return choices.sort((a,b)=>(s.seen[i+'-'+a]||0)-(s.seen[i+'-'+b]||0))[0]
}
function skillList(fn,score=false){
 return lessons.map(([t,d],i)=>{
 const a=results(i),n=a.length,rate=a.filter(Boolean).length/n
 const rank=!n?'Unrated':n<4?'Early estimate':rate<.5?'Needs work':rate<.8?'Developing':n<10?'On track':'Strong'
 return btn(tile(i)+`<div><strong>${t}</strong><span>${score?rank+' · '+n+'/18 rated':d}</span>${score?bar((rate||0)*100):''}</div>`+(score?pct(a):icon('chevron-right')),`${fn}(${i})`,'row skill')
 }).join('')
}
function weak(){return lessons.map((_,i)=>i).sort((a,b)=>{let value=i=>{let v=results(i);return (v.filter(Boolean).length+1)/(v.length+2)+(s.base[i]===false?-.15:0)+v.length*.008};return value(a)-value(b)})[0]}
function practice(){
 let i=weak()
 main.innerHTML=`<h1>Practice</h1>${guide(`Try <b>${lessons[i][0]}</b> next. Two turns. No hints until you pick.${btn('Practice now '+icon('arrow-right',16),'train('+i+')')}`)}<h2>Choose a skill</h2>${skillList('train',true)}`
}
function train(i){start('practice',i,nextDrill(i))}
function library(){
 main.innerHTML=`<h1>Library</h1><p>15 skills · 150 conversations · 300 rounds</p>${skillList('reference')}`
}
function reference(i){
 const [title,,desc]=lessons[i], [a,b]=data(i,0)
 sheet(title,`<p>${desc}</p><small>EXAMPLE</small>${[a,b].map(x=>`<p>“${x[1]}”</p><p class="mint">“${x[2]}”</p>`).join('')}${btn('Practice this skill',`train(${i})`)}`)
}
function progress(){
 const all=Object.values(s.results)
 main.innerHTML=`<h1>Progress</h1><div class="grid">${[['Starting score',s.base.length===15?pct(s.base):'—'],['First try',pct(all)],['Lessons',s.done+'/15']].map(([t,v])=>`<div class="panel">${t}<h2>${v}</h2></div>`).join('')}</div>
 ${s.base.length<15?btn((s.base.length?'Resume':'Start')+' assessment','assess()'):''}
 <details><summary>How scoring works</summary><p>Starting score covers 15 decisions, one per skill. First try counts your first answer to each of 18 separate lesson and practice prompts per skill. Lesson and practice replays earn XP only. Starting check reviews are unscored. Ratings are tentative below four answers. Under 50% needs work, 50–79% is developing, and 80% or higher is on track, becoming strong after ten answers. These scores reflect quiz performance only.</p><p>Earn 10 XP for a good pick and 5 for reviewing a miss. Answer daily to keep your streak.</p></details>
 <h2>Skill breakdown</h2>${skillList('breakdown',true)}`
}
function review(i){start('review',i,1)}
function breakdown(i){
 const v=results(i)
 sheet(lessons[i][0],`<p>Initial check · ${s.base[i]===undefined?'Pending':s.base[i]?'Correct':'Missed'}</p><p>First tries · ${v.filter(Boolean).length} correct out of ${v.length}</p>${s.base[i]===undefined?'':btn('Replay starting check + follow-up','review('+i+')','secondary')}${guide(lessons[i][2])}${btn('Practice',`train(${i})`)}`)
}
function assess(){start('assessment',s.base.length,1)}
function start(mode,i,j){
 dialog.close();game={mode,i,j,k:0,points:0};question()
}
function question(){
 let {mode,i,j,k}=game,base=mode==='assessment',q=data(i,j)[k]
 let options=q[4]?[0,1,2]:[0,1]
 for(let n=options.length-1;n>0;n--){let m=Math.floor(Math.random()*(n+1));[options[n],options[m]]=[options[m],options[n]]}
 let prev=data(i,j)[0]
 main.innerHTML=`<article><div class="between"><button aria-label="Exit" onclick="go(tab)">${icon('x')}</button><b>${base?'Starting assessment':lessons[i][0]}</b><span>${base?i+1+' / 15':k+1+' / 2'}</span></div>${bar(base?i/15*100:k*50)}
 ${k?`<div class="history">“${prev[1]}”<br>You · ${prev[2]}</div>`:''}
 <p>${q[0]}</p><h2 class="bubble">“${q[1]}”</h2><h3>Pick your move</h3>
 ${options.map(x=>btn(q[x+2],`answer(${x},this)`,'choice o'+x)).join('')}<div id="feedback" aria-live="polite"></div></article>`
 window.scrollTo(0,0);enter()
}
function answer(x,el){
 let {mode,i,j,k}=game,base=mode==='assessment',q=data(i,j)[k]
 if(base)s.base.push(x===0)
 else if(mode!=='review')s.results[[i,j,k].join('-')]??=x===0
 let xp=game.mode==='review'?0:x?5:10;game.points+=xp;if(xp)reward(xp)
 if(base){if(i===14){
   go(4)
   const target=weak()
   return sheet('Starting score · '+pct(s.base),guide('You hit '+s.base.filter(Boolean).length+' of 15. '+(s.base.every(Boolean)?'Clean sweep. Try a tougher conversation.':'Start with '+lessons[target][0]+'. Tap any skill in Progress to replay its starting check.'))+btn('Practice '+lessons[target][0],'train('+target+')')+btn('See breakdown','dialog.close()','secondary'))
  }return assess()}
 document.querySelectorAll('.choice').forEach(b=>b.disabled=true)
 if(x)el.classList.add('bad')
 $('.o0').classList.add('good')
 $('#feedback').innerHTML=guide(`<b>${x?'Try the highlighted move.':'Solid move.'} ${xp?'+'+xp+' XP':''}</b><p>${q[5+x]||lessons[i][2]}</p>${btn(k?'Finish':'Continue','advance()')}`)
 $('#feedback').scrollIntoView({block:'nearest',behavior:reduced.matches?'auto':'smooth'})
}
function advance(){
 let {i,j,mode,points}=game
 if(!game.k){game.k++;return question()}
 if(mode==='lesson'&&i===s.done)s.done++
 if(mode==='review')return go(4)
 s.seen[i+'-'+j]=Date.now();save()
 main.innerHTML=`<article class="finish">${wizard}<h1>${mode==='lesson'?'Lesson':'Practice'} complete</h1><h2 class="mint">+${points} XP</h2><p>${lessons[i][0]} · ${pct(results(i))} first-try accuracy</p>${btn(mode==='lesson'?'Back to path':'Next conversation',mode==='lesson'?'go(0)':'train('+i+')')}${btn('View progress','go(4)','secondary')}</article>`
 window.scrollTo(0,0);enter()
}
launch()
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js')
