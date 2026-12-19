import { Scene, OrthographicCamera, Mesh, TubeGeometry, ShaderMaterial, WebGLRenderer } from 'three'
import { TrefoilKnot } from 'three/addons/curves/CurveExtras.js'

const canvas = document.querySelector('canvas')
const still = location.search === '?poster'
const button = document.querySelector('button')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
let playing = !motion.matches && !still
const reset = document.querySelector('#reset')
let drag, frame, last

function start() {
  const renderer = new WebGLRenderer({canvas, antialias:true, alpha:true, preserveDrawingBuffer:still})
  const scene = new Scene()
  const camera = new OrthographicCamera(-4,4,4,-4,.1,25)
  camera.position.z = 12
  const material = new ShaderMaterial({
    vertexShader:`
      varying vec3 n,p;
      varying vec2 st;
      void main(){
        st=uv;
        n=normalMatrix*normal;
        p=(modelViewMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      varying vec3 n,p;
      varying vec2 st;
      void main(){
        vec3 N=normalize(n);
        vec2 uv=st*vec2(108.,18.);
        vec2 delta=max(fwidth(uv),vec2(.0001));
        vec2 dist=abs(fract(uv-.5)-.5)/delta;
        vec2 lines=(1.-smoothstep(vec2(.18),vec2(1.35),dist))*(1.-smoothstep(.45,1.3,delta));
        float wire=max(lines.x,lines.y);
        float rim=pow(1.-abs(N.z),3.);
        float light=max(0.,dot(N,normalize(vec3(-.5,.8,.35))));
        float depth=smoothstep(-14.4,-10.6,p.z);
        vec3 base=vec3(.012,.048,.115)+vec3(.02,.12,.23)*light;
        vec3 ink=mix(vec3(.24,.53,.86),vec3(.96,.99,1.),.74*depth+.26*light);
        vec3 col=mix(base,ink,wire)+vec3(.32,.58,.8)*rim;
        gl_FragColor=vec4(col,1.);
      }`
  })
  const knot = new Mesh(new TubeGeometry(new TrefoilKnot(1),324,.69,54,true),material)
  scene.add(knot)
  const home = () => knot.rotation.set(.21,-.22,Math.PI+.13)
  home()
  const target = knot.rotation.clone()
  function render(){
    renderer.render(scene,camera)
  }
  function size(){
    const side=still?1024:Math.min(1050,Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2)))
    renderer.setSize(side,side,false)
    render()
  }
  function tick(now){
    const dt=Math.max(0,Math.min((now-last)/1000,.05))
    last=now
    if (playing && !drag) knot.rotation.z+=dt*.105
    const blend=motion.matches ? 1 : 1-Math.exp(-30*dt)
    let moving=false
    for(const axis of ['x','y']){
      const gap=target[axis]-knot.rotation[axis]
      if(Math.abs(gap)<.0005) knot.rotation[axis]=target[axis]
      else { knot.rotation[axis]+=gap*blend; moving=true }
    }
    render()
    frame=null
    if(moving || (playing && !drag)) frame=requestAnimationFrame(tick)
  }
  function schedule(){
    if(frame || document.hidden || still) return
    last=performance.now()
    frame=requestAnimationFrame(tick)
  }
  function update(){
    cancelAnimationFrame(frame)
    frame=null
    const label = playing?'Pause':'Play'
    button.title=label
    button.setAttribute('aria-label',label)
    button.querySelector('path').setAttribute('d',playing?'M8 5v14M16 5v14':'M6 4L19 12 6 20Z')
    render()
    schedule()
  }
  size()
  canvas.style.opacity=1
  document.querySelector('.model').style.backgroundImage='none'
  reset.hidden=button.hidden=still
  reset.onclick=()=>{home();target.copy(knot.rotation);update()}
  button.onclick=()=>{ playing=!playing; update() }
  canvas.onpointerdown=e=>{
    if(!e.isPrimary)return
    canvas.setPointerCapture(e.pointerId)
    drag=[e.clientX,e.clientY]
    update()
  }
  canvas.onpointermove=e=>{
    if(!drag || !e.isPrimary)return
    target.y+=(e.clientX-drag[0])*.01
    target.x+=(e.clientY-drag[1])*.01
    drag=[e.clientX,e.clientY]
    schedule()
  }
  canvas.onlostpointercapture=()=>{drag=null;update()}
  canvas.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return
    e.preventDefault()
    target[e.key==='ArrowLeft'||e.key==='ArrowRight'?'y':'x']+=['ArrowLeft','ArrowUp'].includes(e.key)?-.18:.18
    schedule()
  }
  motion.onchange=()=>{playing=!motion.matches;update()}
  document.addEventListener('visibilitychange',update)
  window.addEventListener('resize',size)
  canvas.onwebglcontextlost=()=>{cancelAnimationFrame(frame);canvas.style.opacity=0;reset.hidden=button.hidden=true;document.querySelector('.model').style.backgroundImage=''}
  canvas.onwebglcontextrestored=()=>location.reload()
  update()
  canvas.dataset.ready='true'
}
if(canvas.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:still})) start()
else canvas.hidden=true
