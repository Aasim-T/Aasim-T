import {
  BoxGeometry, Color, EdgesGeometry, Float32BufferAttribute, InstancedMesh, LineBasicMaterial,
  LineSegments, Matrix4, MeshBasicMaterial, OrthographicCamera, Raycaster, Scene,
  Vector2, Vector3, WebGLRenderer
} from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

const base = 'https://raw.githubusercontent.com/Aasim-T/Aasim-T/activity/'
const $ = selector => document.querySelector(selector)
const canvas = $('canvas')
const clamp = (n,min,max) => Math.max(min,Math.min(max,n))
const colors = ['#1b3552','#355c85','#5684b1','#79addd','#abd6fa','#effaff']
const format = (date, fields={day:'numeric',month:'short',year:'numeric'}) =>
  new Date(date).toLocaleDateString('en-GB',{...fields,timeZone:'UTC'})
const countText = n => n.toLocaleString('en-US')+' contribution'+(n===1?'':'s')

function fallback(message) {
  $('#message').hidden = false
  $('#message').textContent = message
  $('#stage').hidden = $('.range').hidden = $('.day').hidden = true
  $('#dates').textContent = $('#total').textContent = ''
  $('#hint').textContent = 'Each block represents one day.'
  const img = $('#fallback')
  img.onerror = () => { img.hidden=true; $('#message').textContent='Calendar unavailable. Reload to try again.' }
  img.src = base+'skyline.svg'
  img.hidden = false
}

async function load(){
  const response = await fetch(base+'calendar.json',{signal:AbortSignal.timeout(12000)})
  if (!response.ok) throw Error('Calendar HTTP '+response.status)
  const data = await response.json()
  if (!Array.isArray(data) || data.length!==365 || data.some(({date,count},i)=>
    !Number.isSafeInteger(count) || count<0 || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    !Number.isFinite(Date.parse(date)) || (i && Date.parse(date)-Date.parse(data[i-1].date)!==86400000)
  )) throw Error('Incomplete calendar')
  return data
}

function start(data){
  if(!canvas.getContext('webgl2',{antialias:true,alpha:true})) {
    fallback('WebGL 2 is unavailable. Showing the yearly preview.')
    return
  }
  $('#message').hidden=true
  $('#stage').hidden=$('.range').hidden=$('.day').hidden=false
  const renderer=new WebGLRenderer({canvas,antialias:true,alpha:true})
  renderer.setPixelRatio(Math.min(2,devicePixelRatio))
  const scene=new Scene()
  const camera=new OrthographicCamera(-1,1,1,-1,.1,240)
  const controls=new OrbitControls(camera,canvas)
  controls.minPolarAngle=.05
  controls.maxPolarAngle=Math.PI*.46
  controls.minZoom=.28
  controls.maxZoom=6
  controls.zoomToCursor=true
  controls.enableDamping=false
  // Bake the light into local face colors. All days share one geometry and draw call.
  const geometry=new BoxGeometry(.91,1,.91)
  const tint=[]
  const {normal,position}=geometry.attributes
  for(let i=0;i<normal.count;i++){
    const light=normal.getY(i)>0 ? 1 : (normal.getX(i)? .36 : .68)*(position.getY(i)>0?1:.46)
    tint.push(light,light,light)
  }
  geometry.setAttribute('color',new Float32BufferAttribute(tint,3))
  // Draw the edges on each box face without a second draw call per day.
  const material=new MeshBasicMaterial({vertexColors:true})
  material.defines={USE_UV:""}
  material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 edge=min(vUv,1.-vUv)/max(fwidth(vUv),vec2(.00001));
      float line=1.-smoothstep(.05,1.1,min(edge.x,edge.y));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.53,.76,1.),.48*line);
    `)
  }
  const blocks=new InstancedMesh(geometry,material,365)
  const outline=new LineSegments(new EdgesGeometry(geometry),new LineBasicMaterial({color:0xffffff}))
  scene.add(blocks,outline)
  const ray=new Raycaster()
  const matrix=new Matrix4()
  const pointer=new Vector2()
  const tip=$('#tip')
  const labels=$('#labels')
  const buttons=[...document.querySelectorAll('.range button')]
  let days,centers,peak,index,selected,weekCount,annotations,top,down,frame

  // Project HTML labels into screen space so the text remains upright as the camera turns.
  function project(v){
    const q=v.clone().project(camera)
    return [(1+q.x)*canvas.clientWidth/2,(1-q.y)*canvas.clientHeight/2]
  }
  function render(){
    frame=0
    renderer.render(scene,camera)
    const w=canvas.clientWidth,h=canvas.clientHeight
    const [x,y]=project(centers[index])
    tip.hidden=x<0 || x>w || y<0 || y>h
    const left=clamp(x-tip.offsetWidth/2,6,w-tip.offsetWidth-6)
    const bottom=clamp(y-13,tip.offsetHeight+6,h-6)
    tip.style.transform='translate('+left+'px,'+(bottom-tip.offsetHeight)+'px)'
    const occupied=[]
    for(const {point,node} of annotations){
      const [px,py]=project(point)
      node.hidden=px<25 || px>w-25 || py<14 || py>h-(w<650?73:23) ||
        occupied.some(([a,b])=>Math.abs(a-px)<52 && Math.abs(b-py)<18) ||
        (!tip.hidden && px>left-25 && px<left+tip.offsetWidth+25 && Math.abs(py-bottom)<36)
      if(!node.hidden){
        node.style.transform='translate('+px+'px,'+py+'px) translate(-50%,-50%)'
        occupied.push([px,py])
      }
    }
  }
  function draw(){if(!frame) frame=requestAnimationFrame(render)}
  controls.addEventListener('change',draw)
  function resize(){
    const w=canvas.clientWidth,h=canvas.clientHeight
    renderer.setSize(w,h,false)
    const units=Math.max((weekCount+4)/w,(top+(weekCount<7?6:8))/(h-106))
    camera.left=-units*w/2
    camera.right=units*w/2
    camera.top=units*h/2
    camera.bottom=-units*h/2
    camera.updateProjectionMatrix()
    draw()
  }
  function reset(){
    camera.zoom=1
    const long=weekCount>20
    const narrow=long && canvas.clientWidth<620
    const direction=new Vector3(long ? .21 : .47,.84,1).normalize()
    controls.target.set(0,top*.36-(long ? 2.25 : .8),0)
    camera.position.copy(controls.target).addScaledVector(direction,90)
    // A steeper overhead angle exposes the back rows on phones.
    if(narrow) camera.position.y+=22
    camera.updateProjectionMatrix()
    controls.update()
    draw()
  }

  function inspect(i,pin=false){
    if(pin) selected=i
    index=i
    const {date,count}=days[i]
    const point=centers[i]
    outline.position.set(point.x,point.y/2,point.z)
    outline.scale.set(1.02,point.y+.02,1.02)
    $('#date').textContent=format(date,{weekday:'short',day:'numeric',month:'short',year:'numeric'})
    $('#count').textContent=countText(count)
    $('#prev').disabled=i===0
    $('#next').disabled=i===days.length-1
    tip.textContent=format(date,{month:'short',day:'numeric'})+' · '+countText(count)
    if(pin) $('#announcement').textContent=format(date)+', '+countText(count)
    draw()
  }
  function jump(i){
    inspect(clamp(i,0,days.length-1),true)
    const [x,y]=project(centers[selected])
    if(x<18 || x>canvas.clientWidth-18 || y<35 || y>canvas.clientHeight-70){
      const delta=centers[selected].clone().sub(controls.target)
      controls.target.add(delta)
      camera.position.add(delta)
      controls.update()
    }
  }
  function setRange(n){
    days=data.slice(-n)
    const offset=new Date(days[0].date).getUTCDay()
    weekCount=Math.ceil((n+offset)/7)
    top=weekCount>20 ? 8.6 : 4.5
    peak=days.reduce((winner,d,i)=>d.count>=days[winner].count ? i : winner,0)
    const max=days[peak].count||1
    $('#dates').textContent=format(days[0].date)+' – '+format(days.at(-1).date)
    $('#total').textContent=countText(days.reduce((s,d)=>s+d.count,0))
    for(const button of buttons) button.setAttribute('aria-pressed',String(+button.value===n))
    labels.replaceChildren()
    annotations=[]
    blocks.count=n
    centers=days.map(({date,count},i)=>{
      const strength=Math.sqrt(count/max)
      const height=.22+top*strength
      const x=Math.floor((i+offset)/7)-(weekCount-1)/2
      const z=(i+offset)%7-3
      matrix.makeScale(1,height,1).setPosition(x,height/2,z)
      blocks.setMatrixAt(i,matrix)
      blocks.setColorAt(i,new Color(colors[Math.ceil(strength*5)]))
      if(n===30 ? z===-3 : date.endsWith('-01')){
        const node=document.createElement('span')
        node.textContent=format(date,n===30?{month:'short',day:'numeric'}:{month:'short'})
        labels.append(node)
        annotations.push({point:new Vector3(x,0,4.6),node})
      }
      return new Vector3(x,height,z)
    })
    blocks.instanceMatrix.needsUpdate=blocks.instanceColor.needsUpdate=true
    blocks.computeBoundingSphere()
    inspect(peak,true)
    resize()
    reset()
  }
  function hit(event){
    const r=canvas.getBoundingClientRect()
    pointer.set((event.clientX-r.left)/r.width*2-1,1-(event.clientY-r.top)/r.height*2)
    ray.setFromCamera(pointer,camera)
    return ray.intersectObject(blocks,false)[0]?.instanceId
  }
  canvas.addEventListener('pointerdown',e=>{
    down=e.isPrimary ? [e.clientX,e.clientY] : null
    inspect(selected)
  })
  canvas.addEventListener('pointermove',e=>{
    if(e.buttons || e.pointerType==='touch') return
    const i=hit(e)
    canvas.style.cursor=i===undefined?'grab':'pointer'
    if((i??selected)!==index) inspect(i??selected)
  })
  canvas.addEventListener('pointerleave',()=>inspect(selected))
  canvas.addEventListener('pointerup',e=>{
    if(down && Math.hypot(e.clientX-down[0],e.clientY-down[1])<5){
      const i=hit(e)
      if(i!==undefined) inspect(i,true)
    }
    down=null
  })
  function zoom(factor){
    camera.zoom=clamp(camera.zoom*factor,controls.minZoom,controls.maxZoom)
    camera.updateProjectionMatrix()
    draw()
  }
  $('#plus').onclick=()=>zoom(1.25)
  $('#minus').onclick=()=>zoom(.8)
  $('#reset').onclick=reset
  $('#prev').onclick=()=>jump(selected-1)
  $('#next').onclick=()=>jump(selected+1)
  $('#peak').onclick=()=>jump(peak)
  for(const button of buttons) button.onclick=()=>setRange(+button.value)
  canvas.onkeydown=e=>{
    const step={ArrowLeft:-1,ArrowRight:1,ArrowDown:7,ArrowUp:-7}[e.key]
    if(step) jump(selected+step)
    else if(e.key==='+'||e.key==='=') zoom(1.25)
    else if(e.key==='-') zoom(.8)
    else if(e.key.toLowerCase()==='r') reset()
    else return
    e.preventDefault()
  }
  setRange(canvas.clientWidth<620?90:365)
  const observer=new ResizeObserver(resize)
  observer.observe(canvas)
  canvas.addEventListener('webglcontextlost',()=>{
    observer.disconnect()
    controls.dispose()
    fallback('The 3D view stopped. Reload to retry.')
  })
}
load().then(start).catch(error=>{
  console.error(error)
  fallback('The 3D view is unavailable. Showing the yearly preview.')
})
