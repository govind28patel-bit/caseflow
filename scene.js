/* Hero: two phones and glass loops, real geometry in three.js. */
const box=document.getElementById('gl'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fallback=()=>{box.innerHTML='<img src="img/hero.webp" alt="">'};
try{
const T=await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js');
const R=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(devicePixelRatio,innerWidth<700?1.5:1.75));R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;box.append(R.domElement);
const S=new T.Scene(),C=new T.PerspectiveCamera(28,1,.1,60);C.position.z=13;
/* studio light box, baked to an environment map */
{const E=new T.Scene();E.background=new T.Color(0x050604);const p=(c,i,x,y,z,w,h)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);E.add(m)};
p(0xffffff,7,-5,4,4,1.4,8);p(0xffffff,9,6,3,3,.8,9);p(0xcdeb45,4,0,-6,2,10,2);p(0xffffff,5,0,7,0,8,1.4);p(0xcdeb45,3,-7,-1,-3,2,7);p(0xffffff,1.2,2,0,9,5,2);
const g=new T.PMREMGenerator(R);S.environment=g.fromScene(E,.02).texture}
const sun=new T.DirectionalLight(0xffffff,1.6);sun.position.set(-3,5,6);S.add(sun);
const rr=(w,h,r)=>{const s=new T.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-Math.PI/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,Math.PI/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);return s};
const load=u=>new T.TextureLoader().loadAsync(u);
const [t1,t2]=await Promise.all([load('img/tex-home.jpg'),load('img/tex-sim.jpg')]);
const phone=t=>{const w=1.95,h=w*844/390,g=new T.Group();t.colorSpace=T.SRGBColorSpace;t.anisotropy=R.capabilities.getMaxAnisotropy();
const body=new T.ExtrudeGeometry(rr(w+.1,h+.1,.33),{depth:.17,bevelEnabled:true,bevelSize:.035,bevelThickness:.035,bevelSegments:5,curveSegments:22});body.translate(0,0,-.17);
g.add(new T.Mesh(body,new T.MeshStandardMaterial({color:0x8b8d86,metalness:1,roughness:.24})));
const bz=new T.Mesh(new T.ShapeGeometry(rr(w+.09,h+.09,.32),22),new T.MeshStandardMaterial({color:0x030303,roughness:.2,metalness:.3}));bz.position.z=.037;g.add(bz);
const sg=new T.ShapeGeometry(rr(w,h,.27),22),p=sg.attributes.position,u=sg.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/w+.5,p.getY(i)/h+.5);
const sc=new T.Mesh(sg,new T.MeshBasicMaterial({map:t,toneMapped:false}));sc.position.z=.041;g.add(sc);
const gl=new T.Mesh(sg,new T.MeshPhysicalMaterial({color:0,transparent:true,opacity:.07,roughness:.05,metalness:0,envMapIntensity:1.5,blending:T.AdditiveBlending,depthWrite:false}));gl.position.z=.046;g.add(gl);
const bm=new T.MeshStandardMaterial({color:0x9a9c94,metalness:1,roughness:.25});[[-1,.9,.24],[-1,.45,.4],[-1,-.05,.4],[1,.35,.62]].forEach(([s,y,l])=>{const b=new T.Mesh(new T.BoxGeometry(.05,l,.07),bm);b.position.set(s*(w/2+.09),y,-.085);g.add(b)});return g};
const A=phone(t1),B=phone(t2),L=new T.Group(),all=new T.Group();
const gm=new T.MeshPhysicalMaterial({color:0x9fd000,roughness:.1,metalness:.05,clearcoat:1,clearcoatRoughness:.03,emissive:0x5f8a00,emissiveIntensity:.42,envMapIntensity:1.05});
const loop=(pts,r)=>new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),true,'centripetal'),220,r,20,true),gm);
const ring=(rx,ry,x,y,z,tilt,r)=>{const o=[];for(let i=0;i<14;i++){const a=i/14*Math.PI*2,c=Math.cos(a)*rx,d=Math.sin(a)*ry*(1+.18*Math.sin(a*2));o.push([x+c*Math.cos(tilt)-d*Math.sin(tilt),y+c*Math.sin(tilt)+d*Math.cos(tilt),z+Math.sin(a)*.35])}return loop(o,r)};
L.add(ring(2.75,.78,.05,.25,-1.1,.2,.135),ring(2.65,.62,-.05,-1.15,-.95,-.09,.12));
all.add(L,A,B);S.add(all);
let wide=1;function size(){const w=box.clientWidth,h=box.clientHeight;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix();wide=w>1000;const vis=2*Math.tan(14*Math.PI/180)*13,vw=vis*C.aspect;
 if(w>700){all.scale.setScalar(Math.min(.86,vw/10.4));all.position.set(vw*.052,-1.12,0)}else{all.scale.setScalar(Math.min(.6,vw/4.9));all.position.set(0,-1.36,0)}}
size();addEventListener('resize',()=>{size();if(calm)frame(9)});
const ease=k=>1-Math.pow(1-Math.max(0,Math.min(1,k)),4);let mx=0,my=0,tx=0,ty=0;addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5},{passive:true});
function frame(t){const a=ease((t-.45)/1.5),b=ease((t-.75)/1.5),c=ease((t-.2)/2),s=calm?0:Math.min(1,scrollY/900);mx+=(tx-mx)*.05;my+=(ty-my)*.05;
 A.position.set(-1.02,-7*(1-a)-.12+Math.sin(t*.9)*.05,.55);A.rotation.set(-.1+(1-a)*1.6+my*.16+s*.5,.34+(1-a)*3.4+mx*.3,.1+s*.18);
 B.position.set(1.18,-7.5*(1-b)+.2+Math.sin(t*.8+1.4)*.06,-.35);B.rotation.set(-.06+(1-b)*1.4+my*.16+s*.3,-.36-(1-b)*3.2+mx*.3,-.13-s*.22);
 L.scale.setScalar(.4+.52*c);L.rotation.set(my*.12,(1-c)*2+mx*.22+Math.sin(t*.35)*.08,Math.sin(t*.3)*.03);L.visible=c>.01;all.rotation.z=s*-.1;R.render(S,C)}
window.__frame=frame;
if(calm||window.__still)frame(9);else{let on=1,t0=performance.now(),id=0;const tick=()=>{id=0;frame((performance.now()-t0)/1000);if(on&&!document.hidden)id=requestAnimationFrame(tick)};const wake=()=>{if(on&&!id&&!document.hidden)id=requestAnimationFrame(tick)};new IntersectionObserver(e=>{on=e[0].isIntersecting;wake()}).observe(box);document.addEventListener('visibilitychange',wake);wake()}
}catch(e){console.warn('3D hero unavailable',e);fallback()}
