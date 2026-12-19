import { Scene, OrthographicCamera, Mesh, TubeGeometry, ShaderMaterial, WebGLRenderer } from 'three'
import { TrefoilKnot } from 'three/addons/curves/CurveExtras.js'

const canvas = document.querySelector('canvas')
const still = location.search === '?poster'
const button = document.querySelector('button')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
let playing = !motion.matches && !still
let drag, frame, last, time = 0

function start() {
  const renderer = new WebGLRenderer({canvas, antialias:true, alpha:true, preserveDrawingBuffer:still})
  const scene = new Scene()
  const camera = new OrthographicCamera(-4,4,4,-4,.1,25)
  camera.position.z = 12
  const material = new ShaderMaterial({
    uniforms: { clock: { value:0 } },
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
      uniform float clock;
      varying vec3 n,p;
      varying vec2 st;
      void main(){
        vec3 N=normalize(n);
        float rim=pow(1.-abs(N.z),2.);
        float key=max(0.,dot(N,normalize(vec3(-.45,.78,.38))));
        float spec=pow(max(0.,dot(N,normalize(vec3(-.3,.5,1.)))),14.);
        float phase=st.y*64.+st.x*12.;
        float wire=smoothstep(.1,.9,cos(phase*6.283))*(1.-smoothstep(.25,.65,fwidth(phase)));
        float flow=pow(.5+.5*cos(6.283*(st.x*5.-clock*.32)),6.);
        float depth=smoothstep(-13.8,-10.7,p.z);
        vec3 tint=mix(vec3(.24,.18,1.),vec3(.02,.68,1.),smoothstep(-2.6,.7,p.y-p.x*.4));
        tint=mix(tint,vec3(.22,1.,.8),smoothstep(.2,2.9,p.y-p.x*.4));
        vec3 col=tint*(.23+.52*key+.65*rim+.24*flow+wire*.32)*(.36+.72*depth);
        col+=vec3(.75,.94,1.)*(.52*spec+.55*rim+wire*(.18+.38*flow))*depth;
        gl_FragColor=vec4(col,1.);
      }`
  })
  const knot = new Mesh(new TubeGeometry(new TrefoilKnot(1),420,.69,96,true),material)
  scene.add(knot)
  knot.rotation.set(.16,-.17,.34)
  function render(){
    material.uniforms.clock.value=time
    renderer.render(scene,camera)
  }
  function size(){
    const side=still?1024:Math.min(1050,Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2)))
    renderer.setSize(side,side,false)
    render()
  }
  function tick(now){
    const dt=Math.min((now-last)/1000 || 0,.05)
    last=now
    time+=dt
    knot.rotation.z+=dt*.12
    render()
    frame=requestAnimationFrame(tick)
  }
  function update(){
    cancelAnimationFrame(frame)
    button.textContent=playing?'Ⅱ  Pause':'▶  Play'
    if(playing && !drag && !document.hidden && !still) frame=requestAnimationFrame(tick)
    else render()
  }
  size()
  canvas.style.opacity=1
  document.querySelector('.model').style.backgroundImage='none'
  button.hidden=still
  button.onclick=()=>{ playing=!playing; update() }
  canvas.onpointerdown=e=>{
    canvas.setPointerCapture(e.pointerId)
    drag=[e.clientX,e.clientY]
    update()
  }
  canvas.onpointermove=e=>{
    if(!drag)return
    knot.rotation.y+=(e.clientX-drag[0])*.01
    knot.rotation.x+=(e.clientY-drag[1])*.01
    drag=[e.clientX,e.clientY]
    render()
  }
  canvas.onlostpointercapture=()=>{drag=null;update()}
  canvas.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return
    e.preventDefault()
    knot.rotation[e.key==='ArrowLeft'||e.key==='ArrowRight'?'y':'x']+=['ArrowLeft','ArrowUp'].includes(e.key)?-.18:.18
    render()
  }
  motion.onchange=()=>{playing=!motion.matches;update()}
  document.addEventListener('visibilitychange',update)
  window.addEventListener('resize',size)
  canvas.onwebglcontextlost=()=>{cancelAnimationFrame(frame);canvas.style.opacity=0;button.hidden=true;document.querySelector('.model').style.backgroundImage=''}
  canvas.onwebglcontextrestored=()=>location.reload()
  update()
  canvas.dataset.ready='true'
}
if(canvas.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:still})) start()
else canvas.hidden=true
