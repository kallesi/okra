const reduced=matchMedia('(prefers-reduced-motion: reduce)')
function enter(direction=1){
 if(reduced.matches||!main.animate)return
 main.getAnimations().forEach(a=>a.cancel())
 main.animate([{opacity:.25,transform:'translateX('+direction*24+'px)'},{opacity:1,transform:'none'}],
 {duration:230,easing:'cubic-bezier(.18,.8,.2,1)'})
}
function setupMobile(){
 // Safari can ignore viewport scale limits.
 for(const type of ['gesturestart','gesturechange'])document.addEventListener(type,e=>e.preventDefault(),{passive:false})
 document.addEventListener('touchmove',e=>{if(e.touches.length>1)e.preventDefault()},{passive:false})
 document.addEventListener('wheel',e=>{if(e.ctrlKey)e.preventDefault()},{passive:false})
 document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&['+','=','-','0'].includes(e.key))e.preventDefault()})
 document.addEventListener('contextmenu',e=>{if(!e.target.closest('textarea,input,a'))e.preventDefault()})
 document.addEventListener('pointerdown',e=>{
  const button=e.target.closest('button:not(:disabled)')
  if(!button||reduced.matches||!button.animate)return
  button.animate([{scale:1},{scale:.965,offset:.34},{scale:1}],{duration:210,easing:'ease-out'})
 })
 let drag
 dialog.addEventListener('pointerdown',e=>{
  if(!e.target.matches('.handle')||!e.isPrimary)return
  dialog.setPointerCapture(e.pointerId)
  drag={y:e.clientY,id:e.pointerId}
  dialog.classList.add('dragging')
 })
 dialog.addEventListener('pointermove',e=>{
  if(drag?.id===e.pointerId)dialog.style.transform='translateY('+Math.max(0,e.clientY-drag.y)+'px)'
 })
 function release(e){
  if(drag?.id!==e.pointerId)return
  const dismiss=e.type==='pointerup'&&e.clientY-drag.y>62
  drag=null
  dialog.classList.remove('dragging')
  dialog.style.transform=''
  if(dismiss)dialog.close()
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture'])dialog.addEventListener(type,release)
 dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return
  const r=dialog.getBoundingClientRect()
  if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)dialog.close()
 })
}
function launch(){
 setupMobile()
 try{if(localStorage.okra1||localStorage.okraWelcome)return go(0)}catch{}
 document.body.classList.add('welcome')
 main.innerHTML=`<section class="launch">
 <div class="scene"><div class="brand"><img src="logo.svg" alt="">OKRA</div>${wizard}</div>
 <div class="invitation"><small>MEET PIP, YOUR GUIDE</small><h1>Find your footing.</h1>
 <p>Practice what to say when a conversation gets tough. Try a reply, see how it lands, and build your skills one turn at a time.</p>
 ${btn('Start assessment '+icon('arrow-right',18),'begin(true)')}
 <span>15 questions · About 3 minutes</span>
 ${btn('Explore first','begin(false)','secondary')}
 ${restoreControl()}</div></section>`
}
function begin(test){
 try{localStorage.okraWelcome='1'}catch{}
 document.body.classList.remove('welcome')
 go(0)
 if(test)assess()
}
function restoreControl(){
 return `<button class="restore" onclick="this.nextElementSibling.click()">${icon('rotate-ccw',17)} Restore from JSON</button><input hidden type="file" accept=".json,application/json" onchange="readBackup(this)">`
}
function backup(){
 const json=JSON.stringify({app:'OKRA',version:1,progress:s},null,2)
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([json],{type:'application/json'}))
 link.download='OKRA-'+new Date().toISOString().slice(0,10)+'.json'
 document.body.append(link);link.click();link.remove()
 setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
function validateBackup(data){
 const number=n=>Number.isSafeInteger(n)&&n>=0
 const record=v=>v!==null&&typeof v==='object'&&!Array.isArray(v)
 if(data?.app!=='OKRA'||data.version!==1||!record(data.progress))throw Error()
 const {done,base,results,xp,streak,day,seen}=data.progress
 if(![done,xp,streak,day].every(number)||done>lessons.length||!Array.isArray(base)||
    base.length>lessons.length||base.some(v=>typeof v!=='boolean')||
    !record(results)||!record(seen))throw Error()
 for(const [key,value] of Object.entries(results)){
  if(!/^(?:[0-9]|1[0-4])-[02-9]-[01]$/.test(key)||typeof value!=='boolean')throw Error()
 }
 for(const [key,value] of Object.entries(seen)){
  if(!/^(?:[0-9]|1[0-4])-[02-9]$/.test(key)||!number(value))throw Error()
 }
 return {done,base,results,xp,streak,day,seen}
}
async function readBackup(input){
 const file=input.files[0]
 if(!file)return
 input.value=''
 try{
  if(file.size>100000)throw Error()
  const restored=validateBackup(JSON.parse(await file.text()))
  sheet('Restore progress?',`<p>This file contains ${restored.done} completed lessons, ${restored.base.length} assessment answers and ${restored.xp} XP. Restoring replaces the progress on this device.</p><button class="primary" id="confirmRestore">Restore progress</button>${btn('Cancel','dialog.close()','secondary')}`)
  $('#confirmRestore').onclick=()=>{
   try{localStorage.okra1=JSON.stringify(restored)}
   catch{return sheet('Storage unavailable','<p>Enable browser storage and try again. Your progress is unchanged.</p>')}
   s=restored;persistent=true;begin(false)
   sheet('Progress restored',guide('You’re back. Your lessons, scores, XP and streak history are ready.'))
  }
 }catch{sheet('Couldn’t restore','<p>Choose an OKRA JSON backup. Your progress is unchanged.</p>')}
}
async function updateApp(button){
 button.disabled=true
 const status=$('#updateStatus')
 status.textContent='Checking for updates…'
 try{
  const reg=await navigator.serviceWorker.getRegistration()
  if(!reg||!navigator.onLine)throw Error()
  await reg.update()
  const worker=reg.installing||reg.waiting||reg.active
  if(!worker)throw Error()
  await new Promise((resolve,reject)=>{
   const timer=setTimeout(()=>reject(Error()),30000)
   const channel=new MessageChannel()
   channel.port1.onmessage=e=>{
    clearTimeout(timer)
    e.data===true?resolve():reject(Error())
   }
   function ready(){
    if(worker.state==='redundant')return reject(Error())
    if(worker.state!=='activated')return
    worker.removeEventListener('statechange',ready)
    status.textContent='Refreshing offline files…'
    worker.postMessage('refresh',[channel.port2])
   }
   worker.addEventListener('statechange',ready)
   ready()
  })
  location.reload()
 }catch{
  button.disabled=false
  status.textContent='Update unavailable. Check your connection and try again. Progress is unchanged.'
 }
}
