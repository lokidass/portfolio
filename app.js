const $ = selector => document.querySelector(selector)
$('#pcb').innerHTML = `<g transform="rotate(-13 160 90)"><rect x="54" y="29" width="212" height="122" rx="9" fill="#0c242b" stroke="#69cab2"/>${[41,139].map(y=>Array.from({length:16},(_,i)=>`<circle cx="${70+i*12}" cy="${y}" r="3" stroke="#f4c478" stroke-width="2"/><path stroke="#29665f" d="M${70+i*12} ${y}V90"/>`).join('')).join('')}<rect x="44" y="69" width="42" height="42" fill="#ddd"/><rect x="135" y="53" width="84" height="74" fill="#b3c6c5"/><text x="147" y="96" font-family="monospace" fill="#32444b" font-size="19">ESP32</text><path stroke="#ecbf71" fill="none" stroke-width="3" d="M224 63h26v9h-20v9h20v9h-20v9h20v9h-20v9h22"/><circle cx="108" cy="73" r="5" fill="#ff7545"/><rect x="99" y="94" width="19" height="19" fill="#677"/></g>`
const panels={
  about:['About me','I’m Lokesh Chaudhary, a backend developer interested in embedded systems and IoT. I enjoy following data all the way from a sensor reading to an API response.'],
  backend:['Backend development','I build services that receive requests, validate inputs and return data to applications. Try the device API demo below to see a sample response.'],
  iot:['Embedded systems & IoT','I work with sensors and connected devices. Explore the controller and temperature demos below to see how software can control hardware and display readings.'],
  contact:['Contact','Contact details coming soon.'],
  api:['Device API','Try a simulated request for a device record.','GET /api/devices/01'],
  board:['LED controller','Toggle a simulated output pin.','Toggle LED'],
  sensor:['Sensor monitor','Sample a simulated temperature sensor.','Read sensor']
}
const dialog=$('dialog')
function showPanel(key){
  const [title,body,label]=panels[key]
  $('article').innerHTML=`<h2>${title}</h2><p>${body}</p>`+(label?`<button>${label}</button><pre aria-live="polite">${key==='board'?'○ LED off · LOW':'Ready'}</pre>`:'')
  let on=false,count=0
  if(label) $('article button').onclick=()=>{
    on=!on
    $('pre').textContent=key==='board'?(on?'🟢 LED on · HIGH':'○ LED off · LOW'):key==='api'?'200 OK\n'+JSON.stringify({id:'01',name:'Sensor 01',online:true},null,2):'Reading '+(++count)+' · '+(22+Math.random()*5).toFixed(1)+' °C'
  }
  dialog.showModal()
}
document.querySelectorAll('[data-panel]').forEach(el=>el.onclick=e=>{
  e.preventDefault()
  showPanel(el.dataset.panel)
})
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}


const hero = $('.hero')
const art = $('.art')
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
let split = 50
let target = 50
let frame = 0
let previousTime = 0

function animateSplit(time) {
  const elapsed = previousTime ? time - previousTime : 16
  previousTime = time
  split += (target - split) * (1 - Math.exp(-elapsed / 65))
  if (reducedMotion.matches || Math.abs(target - split) < 0.03) split = target
  art.style.setProperty('--split', split + '%')
  frame = split === target ? 0 : requestAnimationFrame(animateSplit)
}

function setSplit(value) {
  target = Math.max(0, Math.min(100, value))
  if (!frame) {
    previousTime = 0
    frame = requestAnimationFrame(animateSplit)
  }
}

function revealSide(event) {
  const bounds = art.getBoundingClientRect()
  const position = (event.clientX - bounds.left) / bounds.width
  setSplit(position >= 0.99 ? 0 : position <= 0.01 ? 100 : 100 * (1 - position))
}

hero.addEventListener('pointerenter', revealSide)
hero.addEventListener('pointermove', revealSide)
hero.addEventListener('pointerleave', () => setSplit(50))
hero.addEventListener('pointercancel', () => setSplit(50))

