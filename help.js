const patterns=[
['Pressure to decide','I need ten minutes. I’ll come back at eight.','I hear the urgency. I’m still taking that time.','now hurry answer immediately decide tonight urgent right deadline rush quickly'],
['Personal attacks','I missed that detail. I’m willing to fix it.','I’ll discuss the mistake. I won’t debate my worth.','always never useless stupid lazy idiot worthless loser dumb failure hopeless insult selfish'],
['Guilt trip','I care about you. I’m keeping my plans.','We can talk about our plans without making this a test of love.','loved love cared care prove real partner choose choosing selfish if trust would'],
['Repeated pressure','I already gave you my answer. It’s still no.','I’m going to step away from this conversation now.','again asked repeated keeps begging please just once more push pushing'],
['Unwanted request','No, that doesn’t work for me.','I understand you’re disappointed. My answer hasn’t changed.','favor request lend borrow money can could decline refuse no'],
['Keeping score','I appreciate what you did. I didn’t agree to a trade.','Let’s ask for what we need directly.','owe owed after everything favor debt done paid sacrifice thanks grateful'],
['Giving in','I want a say in this too. Here’s what I’d prefer.','Let’s look for something we can both agree to.','whatever prefer choice decide opinion agree give want wish'],
['Vague accusations','What happened that made you feel that way?','Give me one example so I can understand.','accusation distant inconsiderate controlling rude mean disrespectful disrespect specific'],
['Privacy pressure','I’m keeping that private. What’s worrying you?','I’m happy to talk. I’m keeping my password to myself.','phone messages password passcode pin location tracker tracking spying privacy private check email texts show hide hiding'],
['Blame','I’ll own what I did. How you respond is up to you.','Let’s stick to what each of us can change.','fault blame caused made yelled angry angry apologize sorry blamed'],
['Bad timing','This matters. Let’s talk privately after dinner.','Would tomorrow morning work better?','public tired exhausted late bed sleep work timing time'],
['Going in circles','Let’s pick one issue to settle first.','What’s the one thing we need to decide today?','circles topics issues endless argue argument arguing talking explaining rambling'],
['Uneven effort','I can take the lead on this one. What works for you?','Let’s agree on who does what before we start.','effort planning help initiative plan handle chores organize'],
['Physical pressure','I don’t want that. Stop.','I’m done discussing it. I need space.','sex intimacy physical touch kiss cuddle body bed consent sexual pressure intimate'],
['Changing agreements','We agreed on something different. What changed?','Let’s find a plan we both actually agree to.','agreement deal agreed promised changed promise rules fairness fair']
]
const safety='If you feel unsafe, skip the script. You don’t owe anyone a confrontation. Move somewhere safer if possible. In immediate danger, contact local emergency services if safe. Reach a trusted person or a local domestic abuse service from a safer device if you suspect monitoring.'
// Local nearest-neighbor text model. Weight rare terms more than common ones.
function words(t){return [...new Set(t.toLowerCase().match(/[a-z]{3,}/g)||[])].filter(w=>!'the and that this you are your for with can have but was don what out'.split(' ').includes(w))}
function matchText(t){
 const docs=patterns.flatMap((p,i)=>[p[3],lessons[i][3][1],...drills[i].map(r=>r[0])].map(line=>[i,words(line)]))
 const freq=new Map()
 for(const [,v] of docs)for(const w of v)freq.set(w,(freq.get(w)||0)+1)
 const terms=words(t),scores=patterns.map(()=>0)
 for(const [i,v] of docs){
 let sum=0
 for(const w of v)if(terms.includes(w))sum+=Math.log(docs.length/freq.get(w))
 scores[i]=Math.max(scores[i],sum/Math.sqrt(v.length))
 }
 return Math.max(...scores)>1?scores.indexOf(Math.max(...scores)):-1
}
function live(){
 main.innerHTML=`<article><div class="between"><h1>Live Help</h1>${btn('Clear','live()','secondary')}</div><p>What did they say? Type a line or pick a pattern. Text stays on this device and isn’t saved by OKRA.</p>
 <textarea aria-label="What did they say?" placeholder="If you really cared, you’d…" autocomplete="off" spellcheck="false" maxlength="800"></textarea>
 ${btn('Find a response '+icon('sparkles',18),'analyze()')}${btn('I feel unsafe','support()','secondary')}
 <div id="advice" aria-live="polite"></div><h3>Pick a pattern</h3>${patterns.map(([t],i)=>btn(t,`suggest(${i})`,'chip')).join('')}</article>`
}
function support(){sheet('Safety first','<p>'+safety+'</p>')}
function analyze(){
 const t=$('textarea').value
 if(/\b(hit|hurt|kill|beat|threat\w*|punch\w*|afraid|scared|weapon|gun|knife|regret|blocked|blocking|trapped|force\w*|rape\w*|danger\w*|unsafe|violent|chok\w*|strang\w*|suicid\w*|stalk\w*|track\w*)\b|won.t let me|or else|can.t leave/i.test(t)){
 $('#advice').innerHTML='';return support()
 }
 suggest(matchText(t))
}
function suggest(i){
 const p=patterns[i]
 $('#advice').innerHTML=p?`<div class="panel"><small>POSSIBLE MATCH</small><h2>${p[0]}</h2><p>Local text match only. Use what fits and is safe. Only acknowledge what’s true.</p><b>Try saying</b><h3 class="mint">“${p[1]}”</h3><b>If they push</b><h3>“${p[2]}”</h3>${btn(lessons[i][0]+icon('chevron-right'),`reference(${i})`,'secondary')}</div>`:'<p>No clear match. Pick a pattern below, or ask for a moment to think.</p>'
 $('#advice').scrollIntoView({block:'nearest'})
}
