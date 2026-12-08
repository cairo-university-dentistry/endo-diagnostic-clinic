/* v9 "premium diorama" clinic (2026-12-08).
   The clinic sits on a plinth like a scale model: textured floors, two-tone walls with a walnut cap,
   sculpted furniture, soft shadows, ambient occlusion and a gentle glow on lamps and screens.
   Camera, controls, room size and furniture footprints are unchanged, so walking and collisions
   in scene-v03.js still match. */
let active=null;
const THREE_URL="https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js";
const JSM="https://cdn.jsdelivr.net/npm/three@0.160.1/examples/jsm/";
export async function mountClinic3D(stage,getPosition){
 if(!stage)return;if(!window.WebGLRenderingContext){const msg=stage.querySelector(".walk-status");if(msg)msg.textContent="3D clinic requires WebGL in this browser.";return}
 let T;try{T=await import(THREE_URL)}catch(e){console.warn("3D clinic unavailable",e);const msg=stage.querySelector(".walk-status");if(msg)msg.textContent="Unable to load the 3D clinic. Please refresh.";return}
 /* helpers loaded together; each one is optional and the clinic still renders without it */
 const opt=p=>import(JSM+p).catch(()=>({}));
 const [{RoundedBoxGeometry:RoundedBox},{RoomEnvironment},{EffectComposer},{RenderPass},{GTAOPass},{UnrealBloomPass},{OutputPass}]=await Promise.all([
  opt("geometries/RoundedBoxGeometry.js"),opt("environments/RoomEnvironment.js"),opt("postprocessing/EffectComposer.js"),opt("postprocessing/RenderPass.js"),opt("postprocessing/GTAOPass.js"),opt("postprocessing/UnrealBloomPass.js"),opt("postprocessing/OutputPass.js")]);
 if(!stage.isConnected||document.querySelector(".walk-stage")!==stage)return;
 if(active)active.dispose();
 const lowPower=(stage.clientWidth||window.innerWidth||1000)<760;   // same measure as isMobile(), so the phone camera always has the outer floor
 const scene=new T.Scene();scene.background=new T.Color(0x0f1619);
 const camera=new T.OrthographicCamera(-8.8,8.8,6.5,-6.5,.1,80);
 camera.position.set(13,17,19);camera.lookAt(0,0,0);
 const renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:lowPower?"low-power":"high-performance"});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)); /* phones: render at 2x so small furniture stays crisp */
 renderer.outputColorSpace=T.SRGBColorSpace;
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.95;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 renderer.domElement.className="webgl-clinic";
 stage.insertBefore(renderer.domElement,stage.firstChild);

 /* ---------- light ---------- */
 scene.add(new T.HemisphereLight(0xfff4e6,0x2b2420,1.15));
 const key=new T.DirectionalLight(0xffe3c2,2.5);key.position.set(-6,14,8);key.castShadow=true;
 key.shadow.mapSize.set(2048,2048);
 Object.assign(key.shadow.camera,{left:-11,right:11,top:10,bottom:-10,near:1,far:42});key.shadow.bias=-.0005;key.shadow.normalBias=.025;key.shadow.radius=5;
 scene.add(key);
 const fill=new T.DirectionalLight(0xc4e2ff,.5);fill.position.set(9,6,-6);scene.add(fill);
 if(RoomEnvironment){const pm=new T.PMREMGenerator(renderer);scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=.4;pm.dispose()}

 /* ---------- materials ---------- */
 const cache=new Map();
 function M(color,o={}){const k=color+JSON.stringify(o);if(cache.has(k))return cache.get(k);
  const m=new T.MeshStandardMaterial({color,roughness:o.r??.6,metalness:o.m??0});
  if(o.e){m.emissive=new T.Color(o.ec??color);m.emissiveIntensity=o.e}
  if(o.op!=null){m.transparent=true;m.opacity=o.op}
  if(o.map)m.map=o.map;else if(!o.e&&o.op==null){const auto=surfaceFor(color,m.roughness);if(auto){m.map=auto;if(auto===fabric)m.roughness=Math.max(m.roughness,.82)}}
  cache.set(k,m);return m}
 /* wood and upholstery get a fine surface texture automatically, so furniture doesn't read as flat plastic */
 let woodGrain=null,fabric=null;
 function surfaceFor(color,r){if(!woodGrain)return null;
  if(color===C.wood||color===C.woodDark||color===C.cap)return woodGrain;
  if((color===C.mint||color===C.mintDeep)&&r>=.5)return fabric;return null}
 const C={plinth:0x1e2427,brass:0xc9a46a,wallLow:0x6f9a90,wallUp:0xeae2d3,cap:0x4a3527,ivory:0xf1ede4,porcelain:0xe4e7e2,mint:0x7fc0b2,mintDeep:0x5a9d90,wood:0xb88a5c,woodDark:0x7a5537,steel:0xc4ccd0,dark:0x1c2529,glass:0xbfe0e6,leaf:0x4f8a5c,leafDark:0x3a6e49,terracotta:0xc77b55,skin:0xc6957d,red:0xa24b52,teal:0x5f9d93};
 const steel=M(C.steel,{r:.25,m:.9});

 /* ---------- procedural textures (no downloads) ---------- */
 function canvasTex(w,h,draw,rx=1,ry=1){const c=document.createElement("canvas");c.width=w;c.height=h;draw(c.getContext("2d"),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t}
 const rnd=(a=>()=>(a=(a*16807)%2147483647)/2147483647)(7);
 const planks=canvasTex(512,512,(g,w,h)=>{const rows=8,ph=h/rows;for(let r=0;r<rows;r++){let x=-rnd()*200;while(x<w){const len=180+rnd()*160,l=52+rnd()*10;g.fillStyle=`hsl(30,${38+rnd()*8}%,${l}%)`;g.fillRect(x,r*ph,len,ph);g.strokeStyle="rgba(70,40,20,.10)";for(let i=0;i<5;i++){g.beginPath();const y=r*ph+4+rnd()*(ph-8);g.moveTo(x,y);g.bezierCurveTo(x+len*.3,y+rnd()*6-3,x+len*.6,y+rnd()*6-3,x+len,y);g.stroke()}g.fillStyle="rgba(50,30,15,.45)";g.fillRect(x,r*ph,2,ph);x+=len}g.fillStyle="rgba(50,30,15,.5)";g.fillRect(0,r*ph,w,2)}},2.6,2.2);
 const tiles=canvasTex(256,256,(g,w,h)=>{g.fillStyle="#bfc8c3";g.fillRect(0,0,w,h);for(let i=0;i<900;i++){g.fillStyle=`rgba(${rnd()<.5?120:255},${rnd()<.5?140:255},${130},${.05+rnd()*.08})`;g.fillRect(rnd()*w,rnd()*h,2,2)}g.fillStyle="#a3ada8";g.fillRect(0,0,w,3);g.fillRect(0,0,3,h);g.fillRect(0,h/2,w,2);g.fillRect(w/2,0,2,h)},4.5,4);
 woodGrain=canvasTex(256,256,(g,w,h)=>{g.fillStyle="#f6efe6";g.fillRect(0,0,w,h);for(let i=0;i<70;i++){const x=rnd()*w;g.strokeStyle=`rgba(${90+rnd()*40|0},${55+rnd()*25|0},30,${.05+rnd()*.1})`;g.lineWidth=.6+rnd()*1.8;g.beginPath();g.moveTo(x,0);for(let y=0;y<=h;y+=16)g.lineTo(x+Math.sin(y*.03+i)*3+rnd()*1.5,y);g.stroke()}for(let i=0;i<3;i++){const cx=rnd()*w,cy=rnd()*h;g.strokeStyle="rgba(100,60,30,.1)";for(let k=1;k<5;k++){g.beginPath();g.ellipse(cx,cy,k*2.2,k*7,0,0,Math.PI*2);g.stroke()}}});
 fabric=canvasTex(128,128,(g,w,h)=>{g.fillStyle="#f2f2f2";g.fillRect(0,0,w,h);for(let y=0;y<h;y+=2){g.fillStyle=`rgba(0,0,0,${y%4?.05:.09})`;g.fillRect(0,y,w,1)}for(let x=0;x<w;x+=2){g.fillStyle=`rgba(255,255,255,${x%4?.05:.1})`;g.fillRect(x,0,1,h)}for(let i=0;i<500;i++){g.fillStyle=`rgba(0,0,0,${rnd()*.06})`;g.fillRect(rnd()*w,rnd()*h,1,1)}},3,3);
 const sign=canvasTex(512,128,(g,w,h)=>{g.fillStyle="#3b2a1f";g.fillRect(0,0,w,h);g.fillStyle="#e3c58e";g.font="bold 64px Inter, system-ui, sans-serif";g.textAlign="center";g.fillText("ENDO",w/2,70);g.font="600 20px Inter, system-ui, sans-serif";g.fillText("D I A G N O S T I C   C L I N I C",w/2,104)});
 const xray=canvasTex(256,160,(g,w,h)=>{g.fillStyle="#0b1316";g.fillRect(0,0,w,h);const gr=g.createRadialGradient(w/2,h/2,10,w/2,h/2,w/1.6);gr.addColorStop(0,"rgba(120,150,160,.35)");gr.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=gr;g.fillRect(0,0,w,h);for(let i=0;i<12;i++){const x=24+i*18.5,up=i>1&&i<10;g.fillStyle="rgba(230,240,240,.85)";g.beginPath();g.ellipse(x,h/2-22,7,up?18:14,0,0,Math.PI*2);g.fill();g.beginPath();g.ellipse(x,h/2+22,7,up?18:14,0,0,Math.PI*2);g.fill();g.fillStyle="rgba(200,215,220,.45)";g.fillRect(x-2,h/2-62,4,26);g.fillRect(x-2,h/2+36,4,26)}});

 /* ---------- geometry helpers ---------- */
 function rgeo(w,h,d,r){const m=Math.min(w,h,d);return RoundedBox&&m>=.06?new RoundedBox(w,h,d,3,Math.min(r??.06,m*.3)):new T.BoxGeometry(w,h,d)}
 function add(mesh,x=0,y=0,z=0,parent=scene){mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh}
 const box=(w,h,d,x,y,z,mat,r,parent)=>add(new T.Mesh(rgeo(w,h,d,r),mat),x,y,z,parent);
 const cyl=(rt,rb,h,x,y,z,mat,seg=28,parent)=>add(new T.Mesh(new T.CylinderGeometry(rt,rb,h,seg),mat),x,y,z,parent);
 const sph=(r,x,y,z,mat,parent)=>add(new T.Mesh(new T.SphereGeometry(r,20,14),mat),x,y,z,parent);
 function lathe(pts,x,y,z,mat,parent){return add(new T.Mesh(new T.LatheGeometry(pts.map(([a,b])=>new T.Vector2(a,b)),32),mat),x,y,z,parent)}
 function glowLight(color,intensity,dist,x,y,z){const l=new T.PointLight(color,intensity,dist,1.8);l.position.set(x,y,z);scene.add(l);return l}

 /* ---------- plinth and floors ---------- */
 const plinth=box(16.6,.5,11.4,0,-.31,0,M(C.plinth,{r:.8}),.12);
 const plinthTrim=box(16.64,.035,11.44,0,-.1,0,M(C.brass,{r:.35,m:.8}),.01);
 const shadowCatcher=new T.Mesh(new T.PlaneGeometry(60,60),new T.ShadowMaterial({opacity:.32}));shadowCatcher.rotation.x=-Math.PI/2;shadowCatcher.position.y=-.57;shadowCatcher.receiveShadow=true;scene.add(shadowCatcher);
 function floor(w,d,x,z,map,y=-.05){const f=new T.Mesh(new T.PlaneGeometry(w,d),M(0xffffff,{r:.55,map}));f.rotation.x=-Math.PI/2;f.position.set(x,y,z);f.receiveShadow=true;scene.add(f);return f}
 /* floors no longer overlap at the same height (the overlaps flickered) */
 floor(6.45,9.1,-4.13,0,planks);           // waiting area: warm oak planks (x -7.355 … -0.905)
 floor(8.905,9.1,3.5475,0,tiles);          // operatory: light tiles (x -0.905 … 8.0)
 floor(3.05,3.05,6.42,-3.0,tiles,-.044);   // radiology alcove, a hair above the operatory floor
 /* phones: the floor carries on past the diorama edge, so the follow camera never shows black void */
 if(lowPower){plinth.visible=plinthTrim.visible=false;shadowCatcher.visible=false;
  /* same white tiles as the operatory, same tile size, and the grid lined up with the operatory floor so it reads as one floor */
  const tw=8.905/4.5,td=9.1/4,outer=tiles.clone();outer.repeat.set(56/tw,56/td);outer.offset.set((.905-28)/tw,(4.55-28)/td);outer.needsUpdate=true;
  const ground=new T.Mesh(new T.PlaneGeometry(56,56),M(0xffffff,{r:.55,map:outer}));ground.rotation.x=-Math.PI/2;ground.position.y=-.075;ground.receiveShadow=true;scene.add(ground);
  /* where the clinic ends: the floor outside fades into darkness, like a spotlight on the clinic */
  const FX0=-7.355,FX1=8.0,FZ0=-4.55,FZ1=4.55,BW=.3;   // clinic floor rectangle and border width
  const vig=canvasTex(512,512,(g,w,h)=>{const img=g.createImageData(w,h),px=img.data;
   for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=(i+.5)/w*56-28,z=(j+.5)/h*56-28;
    const dx=Math.max(FX0-BW-x,0,x-FX1-BW),dz=Math.max(FZ0-BW-z,0,z-FZ1-BW),d=Math.hypot(dx,dz),k=Math.min(1,d/3.2);
    const a=d<=0?0:.45+.5*k*k*(3-2*k);const o=(j*w+i)*4;px[o]=15;px[o+1]=22;px[o+2]=25;px[o+3]=Math.round(a*255)}
   g.putImageData(img,0,0)});
  vig.wrapS=vig.wrapT=T.ClampToEdgeWrapping;
  const shade=new T.Mesh(new T.PlaneGeometry(56,56),new T.MeshBasicMaterial({map:vig,transparent:true,depthWrite:false}));shade.rotation.x=-Math.PI/2;shade.position.y=-.064;scene.add(shade);
  /* a teal curb with a gold inlay all round the clinic floor (same colours as the carpet) */
  const curbM=M(0x2f5f57,{r:.6}),goldM=M(C.brass,{r:.3,m:.8,e:.35,ec:0xc9a46a});
  for(const [w,d,x,z] of [[FX1-FX0+2*BW,BW,(FX0+FX1)/2,FZ1+BW/2],[FX1-FX0+2*BW,BW,(FX0+FX1)/2,FZ0-BW/2],[BW,FZ1-FZ0,FX1+BW/2,0],[BW,FZ1-FZ0,FX0-BW/2,0]])box(w,.06,d,x,-.05,z,curbM,.01);
  for(const [w,d,x,z] of [[FX1-FX0+.06,.06,(FX0+FX1)/2,FZ1+.03],[.06,FZ1-FZ0+.06,FX1+.03,0]])box(w,.066,d,x,-.05,z,goldM,.005)}
 /* carpet runner from the waiting area to the foot of the dental chair, with woven chevrons pointing the way */
 {const runnerTex=len=>{const t=canvasTex(512,128,(g,w,h)=>{g.fillStyle="#4f8d82";g.fillRect(0,0,w,h);
    for(let i=0;i<2600;i++){g.fillStyle=`rgba(${rnd()<.5?0:255},${rnd()<.5?40:255},40,${.03+rnd()*.04})`;g.fillRect(rnd()*w,rnd()*h,2,1)}
    g.fillStyle="#e3c58e";g.fillRect(0,8,w,5);g.fillRect(0,h-13,w,5);g.fillStyle="#2f5f57";g.fillRect(0,0,w,6);g.fillRect(0,h-6,w,6)});t.repeat.set(len/2,1);return t};
  const runner=(len,x,z,rotY)=>{const m=new T.Mesh(new T.BoxGeometry(len,.018,.8),M(0xffffff,{r:.95,map:runnerTex(len)}));m.position.set(x,-.032,z);m.rotation.y=rotY;m.receiveShadow=true;scene.add(m);return m};
  /* one straight runner: from the waiting area (clear of the round rug) to the foot of the chair, chevrons point toward the chair */
  const a=new T.Vector2(-2.55,2.5),b=new T.Vector2(2.55,2.5),len=a.distanceTo(b);   // straight, parallel to the walls, passing just in front of the chair's foot
  runner(len,(a.x+b.x)/2,(a.y+b.y)/2,-Math.atan2(b.y-a.y,b.x-a.x))}

 /* ---------- walls: sage wainscot, cream plaster, walnut cap ---------- */
 function wall(len,x,z,alongX){const w=alongX?len:.18,d=alongX?.18:len;
  box(w,.9,d,x,.4,z,M(C.wallLow,{r:.7}),.02);box(w,1.16,d,x,1.43,z,M(C.wallUp,{r:.85}),.02);
  box(alongX?len+.04:.24,.07,alongX?.24:len+.04,x,2.04,z,M(C.cap,{r:.5}),.02);
  box(alongX?len:.03,.03,alongX?.03:len,x+(alongX?0:.1),.86,z+(alongX?.1:0),M(C.ivory,{r:.4}),.01)}
 wall(14.45,.725,-4.45,true);               // back wall incl. radiology alcove
 wall(9,-6.45,0,false);                     // left wall
 wall(3.05,7.9,-3.0,false);                 // radiology side wall
 for(const [x,z,w,d] of [[0,-4.33,14.4,.04],[-6.33,0,.04,8.9]])box(w,.12,d,x,.02,z,M(0x5c4636,{r:.5}),.01); // skirting

 /* window with blinds and daylight on the left wall */
 box(.12,1.22,2.6,-6.36,1.25,.35,M(0xf3efe6,{r:.4}),.03);
 const day=new T.Mesh(new T.PlaneGeometry(2.36,1.0),M(0xd6eef7,{e:1.1,ec:0xbfe3f2,r:.2}));day.rotation.y=Math.PI/2;day.position.set(-6.29,1.25,.35);scene.add(day);
 for(let i=0;i<9;i++)box(.02,.03,2.34,-6.25,.82+i*.105,.35,M(0xf7f4ee,{r:.5}),.01);
 const sun=new T.SpotLight(0xdff2ff,9,10,.8,.85,1.3);sun.position.set(-6.1,1.8,.35);sun.target.position.set(-3.6,0,.6);scene.add(sun,sun.target);

 /* ---------- reception (footprint -4.1,-2.5 · 3.4 × 1.0) ---------- */
 box(3.4,.92,1.0,-4.1,.42,-2.5,M(C.woodDark,{r:.55}),.08);
 for(let x=-5.72;x<=-2.5;x+=.13)box(.07,.82,.04,x,.43,-1.99,M(C.wood,{r:.5}),.02);
 box(3.56,.07,1.12,-4.1,.92,-2.5,M(0xf4f1ea,{r:.25}),.03);
 box(.85,.5,.05,-4.4,1.25,-2.75,M(C.dark,{r:.4}),.03);box(.75,.4,.01,-4.4,1.26,-2.72,M(0x9fd3d6,{e:.6,ec:0x7cc4c9}),.005);cyl(.04,.07,.18,-4.4,1.0,-2.78,steel,16);
 sph(.08,-3.2,1.0,-2.4,M(C.brass,{r:.3,m:.8}));
 pot(-5.55,.96,-2.55,.12,.5);
 /* clinic sign on the back wall */
 box(2.2,.56,.06,-4.1,1.55,-4.33,M(C.cap,{r:.5}),.03);
 const signFace=new T.Mesh(new T.PlaneGeometry(2.1,.5),new T.MeshStandardMaterial({map:sign,roughness:.5,emissive:0xffffff,emissiveMap:sign,emissiveIntensity:.25}));signFace.position.set(-4.1,1.55,-4.288);scene.add(signFace);

 /* ---------- waiting area (seats at -4.9 / -3.45, 1.65) ---------- */
 const sofa=M(C.mint,{r:.75}),sofaDeep=M(C.mintDeep,{r:.75});
 box(2.6,.3,1.0,-4.17,.24,1.68,sofaDeep,.1);
 for(const x of [-4.87,-3.47]){box(1.22,.18,.82,x,.45,1.6,sofa,.09);box(1.22,.62,.22,x,.72,2.08,sofa,.1)}
 for(const x of [-5.5,-2.84])box(.18,.48,1.0,x,.5,1.68,sofaDeep,.08);
 for(const x of [-5.3,-3.05])for(const z of [1.25,2.1])cyl(.035,.025,.14,x,.03,z,M(C.brass,{r:.3,m:.8}),12);
 /* tufted backs, piping and seat seams */
 const tuft=M(C.mintDeep,{r:.5,m:.1}),pipe=M(0x4f8a7f,{r:.6});
 for(const x of [-4.87,-3.47]){for(const dx of [-.33,0,.33])for(const y of [.6,.86])sph(.028,x+dx,y,1.965,tuft);
  box(1.18,.025,.025,x,.545,1.19,pipe,.01);box(1.18,.025,.025,x,1.035,2.0,pipe,.01)}
 for(const x of [-5.5,-2.84])box(.2,.025,1.02,x,.745,1.68,pipe,.01);
 box(.42,.18,.08,-5.1,.72,1.95,M(0xe8b65f,{r:.8}),.06);  // cushion
 /* side table with a lamp */
 cyl(.28,.28,.05,-6.0,.58,1.65,M(C.wood,{r:.45}),32);cyl(.04,.04,.56,-6.0,.29,1.65,M(C.woodDark),12);
 cyl(.07,.1,.3,-6.0,.76,1.65,M(C.ivory,{r:.3}),20);
 const shade=lathe([[.0,.0],[.16,0],[.1,.2],[0,.2]],-6.0,.9,1.65,M(0xfff1d6,{e:.9,ec:0xffd9a0,r:.6}));
 glowLight(0xffcf8a,2.2,3.2,-6.0,1.05,1.65);
 /* round rug */
 const rug=new T.Mesh(new T.CylinderGeometry(1.45,1.45,.02,48),M(0xd8cbb4,{r:.95}));add(rug,-4.15,-.035,2.3);rug.castShadow=false;
 const rugRing=new T.Mesh(new T.TorusGeometry(1.3,.025,6,64),M(C.mintDeep,{r:.9}));rugRing.rotation.x=Math.PI/2;add(rugRing,-4.15,-.02,2.3);rugRing.castShadow=false;
 /* plants */
 function pot(x,y,z,r=.3,h=.38){lathe([[0,0],[r*.75,0],[r,h],[r*.9,h],[0,h]],x,y,z,M(C.terracotta,{r:.8}));
  const n=Math.round(7+r*12);for(let i=0;i<n;i++){const a=i/n*Math.PI*2+rnd(),t=.4+rnd()*.6;const leaf=new T.Mesh(new T.SphereGeometry(r*.75,10,8),M(rnd()<.5?C.leaf:C.leafDark,{r:.7}));leaf.scale.set(.45,1.25,.45);leaf.rotation.set(Math.cos(a)*.5*t,0,Math.sin(a)*.5*t);add(leaf,x+Math.cos(a)*r*.45*t,y+h+r*.9*t,z+Math.sin(a)*r*.45*t)}}
 pot(-5.75,-.05,3.4,.34,.42);
 pot(-1.55,-.05,4.08,.26,.34);   // nudged forward to clear the carpet runner
 /* water cooler */
 box(.4,.95,.4,-5.95,.43,-.9,M(C.ivory,{r:.4}),.06);cyl(.15,.15,.42,-5.95,1.12,-.9,M(0x9fd6ea,{op:.6,r:.05}),24);
 /* wall art: two small prints left of the clinic sign (sign spans x -5.2 … -3.0); they used to overlap the sign at the same depth and the green one flickered through it */
 for(const [x,c] of [[-6.0,0xe8b65f],[-5.5,C.mintDeep]]){box(.42,.62,.04,x,1.55,-4.32,M(0xf6f2ea,{r:.5}),.01);box(.32,.5,.01,x,1.55,-4.3,M(c,{r:.8}),.005)}

 /* ---------- partition (x -1.1, z -4.2…0.8): oak base, frosted glass ---------- */
 box(.16,.62,5,-1.1,.26,-1.7,M(C.wood,{r:.5}),.04);
 box(.06,.62,4.9,-1.1,.88,-1.7,M(C.glass,{op:.35,r:.1}),.02);
 box(.18,.05,5.04,-1.1,1.21,-1.7,M(C.wood,{r:.5}),.02);
 /* clock and hand sanitiser */
 cyl(.27,.27,.05,-2.05,1.53,-4.3,M(C.ivory,{r:.3}),40).rotation.x=Math.PI/2;
 for(const [len,rot] of [[.17,.6],[.12,-1.2]]){const hnd=box(.02,len,.01,-2.05,1.53+len*.4,-4.27,M(C.dark),.004);hnd.rotation.z=rot}
 box(.22,.38,.12,-1.65,.95,-4.3,M(C.ivory,{r:.3}),.04);

 /* ---------- operatory: dental chair (footprint 2.1, 0.8) ---------- */
 const shell=M(0xf4f5f2,{r:.35}),uph=M(C.mint,{r:.55});
 const chairStart=scene.children.length;
 lathe([[0,0],[.62,0],[.62,.05],[.5,.1],[0,.1]],2.1,-.05,.75,shell);           // floor plate
 lathe([[0,0],[.22,0],[.2,.55],[.16,.6],[0,.6]],2.1,.05,.75,shell);              // pedestal
 box(1.0,.16,1.7,2.1,.7,.85,shell,.07);                                          // seat shell
 box(.98,.17,1.5,2.1,.86,.75,uph,.08);                                           // seat cushion
 /* backrest hinges at the back of the seat and rises up and away from it (a reclined dental chair) */
 const back=new T.Group();back.position.set(2.1,.86,.05);back.rotation.x=.72;scene.add(back);
 box(.98,.17,1.45,0,.12,-.72,shell,.07,back);box(.92,.12,1.36,0,.25,-.72,uph,.08,back);
 box(.58,.14,.36,0,.32,-1.62,uph,.08,back);                                       // headrest
 /* quilted channels on the upholstery, like a real treatment chair */
 const seam=M(0x5a9d90,{r:.7,m:0});
 for(const dx of [-.22,.22]){box(.02,.012,1.3,dx,.316,-.72,seam,.004,back);add(new T.Mesh(new T.BoxGeometry(.02,.012,1.42),seam),2.1+dx,.946,.75)}
 for(const dz of [-.3,.25])add(new T.Mesh(new T.BoxGeometry(.9,.012,.02),seam),2.1,.946,.75+dz);
 box(.82,.15,.62,2.1,.6,2.15,shell,.06);box(.78,.12,.58,2.1,.72,2.15,uph,.07);     // leg rest
 for(const x of [1.5,2.7])box(.12,.1,.9,x,1.05,.55,M(0xd7dcda,{r:.4}),.05);       // armrests
 /* the chair was built oversized next to the human models: shrink it to 72 % around its base */
 const CHAIR_PIVOT=new T.Vector3(2.1,-.05,.75),CHAIR_S=.72;
 {const g=new T.Group();g.position.copy(CHAIR_PIVOT);g.scale.setScalar(CHAIR_S);
  for(const o of scene.children.slice(chairStart)){scene.remove(o);o.position.sub(CHAIR_PIVOT);g.add(o)}scene.add(g)}
 /* delivery unit and handpieces */
 cyl(.05,.05,.95,3.15,.45,-.2,steel,16);box(.62,.1,.4,3.15,1.0,-.2,shell,.05);
 for(let i=0;i<3;i++){const hp=cyl(.022,.03,.36,2.95+i*.18,1.2,-.2,M(i===1?0x87b7c9:0xdfe5e7,{r:.3,m:.4}),14);hp.rotation.z=.25}
 /* spittoon */
 cyl(.06,.06,.9,3.45,.45,.9,shell,16);lathe([[0,0],[.22,0],[.3,.12],[.27,.13],[.18,.03],[0,.03]],3.45,.92,.9,M(0xf4f6f4,{r:.15}));
 cyl(.06,.05,.14,3.72,1.0,.85,M(0xbfe8ef,{op:.7,r:.05}),16);
 /* doctor's stool */
 for(let i=0;i<5;i++){const a=i/5*Math.PI*2;const leg=box(.32,.04,.06,1.45+Math.cos(a)*.15,.02,-.95+Math.sin(a)*.15,M(C.dark,{r:.4}),.02);leg.rotation.y=-a}
 cyl(.03,.03,.45,1.45,.25,-.95,steel,12);cyl(.24,.22,.1,1.45,.5,-.95,M(C.mintDeep,{r:.6}),28);
 /* operatory light on a floor pole (pole footprint .1,-2.7) */
 cyl(.07,.09,2.35,.1,1.12,-2.7,M(0xf1f2ef,{r:.35}),20);lathe([[0,0],[.3,0],[.26,.06],[0,.06]],.1,-.05,-2.7,shell);
 /* one continuous arm from the pole top to a hanging lamp head above the headrest */
 {const ax=.1,az=-2.7,bx=2.1,bz=-.75,dx=bx-ax,dz=bz-az,len=Math.hypot(dx,dz);
  sph(.1,ax,2.3,az,M(0xe9ebe7,{r:.3}));
  const arm=box(len,.09,.09,(ax+bx)/2,2.3,(az+bz)/2,M(0xf1f2ef,{r:.35}),.04);arm.rotation.y=-Math.atan2(dz,dx);
  sph(.08,bx,2.3,bz,M(0xe9ebe7,{r:.3}));cyl(.035,.035,.22,bx,2.18,bz,M(0xf1f2ef,{r:.35}),12)}
 const lampHead=box(.7,.14,.34,2.1,2.02,-.75,M(0xf4f5f3,{r:.3}),.07);
 box(.06,.06,.3,1.7,2.02,-.75,M(C.dark,{r:.5}),.02);box(.06,.06,.3,2.5,2.02,-.75,M(C.dark,{r:.5}),.02);
 const lampFace=new T.Mesh(new T.PlaneGeometry(.58,.24),M(0xfff6dd,{e:2.2,ec:0xfff0c8}));lampFace.rotation.x=Math.PI/2;lampFace.position.set(2.1,1.945,-.75);scene.add(lampFace);
 /* soft mat under the chair */
 const mat=new T.Mesh(new T.CylinderGeometry(1.5,1.5,.015,48),M(0xa9c4bd,{r:.9}));add(mat,2.1,-.04,.6);mat.castShadow=false;
 const chairLight=new T.SpotLight(0xfff0d0,5,5,.5,.7,1.4);chairLight.position.set(2.1,1.95,-.75);chairLight.target.position.set(2.1,.7,.1);scene.add(chairLight,chairLight.target);
 /* instrument trolley (footprint .05,1.7) */
 box(1.3,.06,.75,.05,1.0,1.7,M(0xf1f2ef,{r:.3}),.03);box(1.2,.05,.65,.05,.45,1.7,M(0xf1f2ef,{r:.3}),.03);
 for(const x of [-.53,.63])for(const z of [1.4,2.0]){cyl(.022,.022,.98,x,.5,z,steel,10);sph(.045,x,.0,z,M(C.dark))}
 box(.9,.03,.5,.05,1.05,1.7,M(0xbcd9e6,{r:.4}),.02);
 for(let i=0;i<5;i++){const t=box(.025,.02,.38,-.28+i*.14,1.08,1.7,steel,.008);t.rotation.y=.12}
 box(.22,.12,.16,.5,1.11,1.55,M(0x7ec8e3,{r:.6}),.03);   // glove box

 /* ---------- cabinets with sink (footprint 5.45,-2.1 · 1.2 × 2.7) ---------- */
 box(1.2,.9,2.7,5.45,.4,-2.1,M(0xf3f1ec,{r:.4}),.05);
 box(1.32,.07,2.84,5.45,.88,-2.1,M(0xe9e3d8,{r:.2}),.03);
 for(const z of [-3.1,-2.1,-1.1]){box(.03,.78,.86,4.84,.42,z,M(0xf7f6f2,{r:.4}),.015);box(.04,.04,.36,4.8,.7,z,M(C.brass,{r:.3,m:.8}),.015)}
 box(.6,.04,.5,5.45,.915,-2.65,M(0xcfd6d8,{r:.2,m:.6}),.02);                      // sink
 const tap=cyl(.025,.025,.3,5.7,1.05,-2.65,steel,12);const spout=box(.28,.04,.04,5.58,1.2,-2.65,steel,.015);
 for(const [z,c] of [[-1.6,0x7ec8e3],[-1.35,0xe8a0b8],[-1.1,0x9ad3a5]])box(.2,.12,.16,5.25,.98,z,M(c,{r:.6}),.03);
 box(.06,.03,2.5,4.86,.12,-2.1,M(0xd5f0e6,{e:1.2,ec:0xc8f0e0}),.01);              // toe-kick light
 /* monitor on a stand showing a radiograph */
 cyl(.06,.09,.7,3.95,1.25,-3.45,steel,16);
 box(1.18,.78,.07,3.95,2.0,-3.42,M(C.dark,{r:.35}),.04);
 const scr=new T.Mesh(new T.PlaneGeometry(1.06,.66),new T.MeshStandardMaterial({map:xray,emissive:0xffffff,emissiveMap:xray,emissiveIntensity:.9,roughness:.3}));scr.position.set(3.95,2.0,-3.38);scene.add(scr);
 /* x-ray light box and diplomas on the back wall */
 box(.95,.6,.06,2.45,1.45,-4.33,M(0xe8eceb,{r:.4}),.02);
 const box2=new T.Mesh(new T.PlaneGeometry(.85,.5),new T.MeshStandardMaterial({map:xray,emissive:0xffffff,emissiveMap:xray,emissiveIntensity:1.1}));box2.position.set(2.45,1.45,-4.295);scene.add(box2);
 for(const x of [.95,1.45]){box(.4,.3,.03,x,1.55,-4.32,M(C.woodDark,{r:.5}),.01);box(.32,.22,.01,x,1.55,-4.3,M(0xf7f3e8,{r:.7}),.004)}
 /* wall sconces */
 for(const x of [-2.6,.2,3.3]){box(.14,.24,.1,x,1.75,-4.3,M(C.brass,{r:.3,m:.8}),.03);const s=lathe([[0,0],[.12,0],[.07,.16],[0,.16]],x,1.82,-4.22,M(0xfff3d9,{e:1.6,ec:0xffdca0}));glowLight(0xffd59a,1.4,2.6,x,1.85,-4.05)}

 /* ---------- radiology alcove ---------- */
 lathe([[0,0],[.42,0],[.42,.05],[0,.05]],6.25,-.05,-2.5,M(0xe7e9e6,{r:.4}));
 cyl(.13,.15,1.75,6.25,.83,-2.5,M(0xf2f3f0,{r:.35}),24);
 box(1.0,.18,.7,6.25,1.62,-2.5,M(0xf2f3f0,{r:.35}),.07);
 box(.5,.42,.16,5.9,1.35,-2.2,M(0xe2e6e5,{r:.35}),.06);
 sph(.06,6.25,1.2,-2.1,M(0x6fd3c4,{e:1.4,ec:0x6fd3c4}));
 box(1.5,.7,.6,6.3,.3,-3.85,M(0xf0eee8,{r:.4}),.05);
 box(.6,1.2,.05,7.3,.8,-1.75,M(0x9db7c0,{op:.55,r:.1}),.02);                         // lead glass screen

 /* ---------- characters ---------- */
 function character(shirt,px,pz){
  const g=new T.Group();
  const body=new T.Mesh(new T.CylinderGeometry(.31,.35,.83,16),M(shirt));body.position.y=.75;g.add(body);
  const head=new T.Mesh(new T.SphereGeometry(.26,18,14),M(C.skin,{r:.7}));head.position.y=1.42;g.add(head);
  const hair=new T.Mesh(new T.SphereGeometry(.263,18,10,0,Math.PI*2,0,Math.PI*.43),M(C.dark));hair.position.y=1.49;g.add(hair);
  for(const dx of [-.17,.17]){const leg=new T.Mesh(new T.CylinderGeometry(.1,.11,.5,10),M(C.dark));leg.position.set(dx,.19,0);g.add(leg)}
  g.position.set(px,0,pz);scene.add(g);return g;
 }
 const doctor=character(C.teal,-3.4,2.4);
 {const p0=getPosition();if(p0)doctor.position.set((p0.x/100-.5)*12.2,0,(p0.y/100-.5)*8.2)}   // appear at the spawn spot instead of gliding in from the waiting area
 /* Doctor in a white coat over teal scrubs, with arms and a stethoscope; same footprint as before. */
 (function dressDoctor(g){
  const coat=M(0xf6f7f4,{r:.7});
  const body=g.children[0];body.material=coat;
  body.geometry.dispose();body.geometry=new T.CylinderGeometry(.3,.38,.9,24);body.position.y=.72;
  const collar=new T.Mesh(new T.CylinderGeometry(.17,.27,.12,20),M(C.teal));collar.position.y=1.17;g.add(collar);
  for(const dx of [-.37,.37]){
   const sleeve=new T.Mesh(new T.CapsuleGeometry(.09,.44,5,12),coat);sleeve.position.set(dx,.83,0);sleeve.rotation.z=dx>0?-.12:.12;g.add(sleeve);
   const hand=new T.Mesh(new T.SphereGeometry(.085,12,10),M(C.skin,{r:.7}));hand.position.set(dx*1.1,.5,0);g.add(hand);
  }
  const steth=new T.Mesh(new T.TorusGeometry(.17,.016,8,24,Math.PI*1.25),M(0x22313a));steth.position.set(0,1.05,.2);steth.rotation.set(.35,0,Math.PI*1.12);g.add(steth);
  const badge=new T.Mesh(new T.BoxGeometry(.1,.07,.01),M(C.teal));badge.position.set(.15,.98,.31);g.add(badge);
 })(doctor);
 const patient=character(C.red,-3.45,.65);
 // Optional imported patient asset: retain procedural patient if the files are not uploaded yet.
 let patientAnimator=null,doctorAnimator=null;
 /* The doctor uses the same rigged human as the patient, re-dressed: jacket → white coat, trousers → teal scrubs. */
 const recolored=new Map();
 function doctorTexture(src){if(!src?.image)return null;if(recolored.has(src))return recolored.get(src);
  const N=1024,c=document.createElement("canvas");c.width=c.height=N;const g=c.getContext("2d",{willReadFrequently:true});g.drawImage(src.image,0,0,N,N);
  const d=g.getImageData(0,0,N,N),px=d.data;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=(y*N+x)*4,r=px[i],gr=px[i+1],b=px[i+2],mx=Math.max(r,gr,b),mn=Math.min(r,gr,b);
   if(mx-mn>26||mx>150)continue;const u=x/N,v=y/N,l=(r+gr+b)/3;
   if(u<.6&&v<.6){const w=Math.min(252,212+l*.45);px[i]=w;px[i+1]=w;px[i+2]=w-5}            // jacket → white coat
   else if(u>=.6&&v<.4){const k=.6+l/200;px[i]=58*k;px[i+1]=132*k;px[i+2]=124*k}}          // trousers → teal scrubs
  g.putImageData(d,0,0);const t=new T.CanvasTexture(c);t.flipY=src.flipY;t.colorSpace=src.colorSpace;t.wrapS=src.wrapS;t.wrapT=src.wrapT;t.anisotropy=4;recolored.set(src,t);return t}
 function placeHuman(model,holder,height,dress,done){
  {
   model.updateMatrixWorld(true);
   const bounds=new T.Box3().setFromObject(model);
   const size=bounds.getSize(new T.Vector3());
   if(!size.y||!Number.isFinite(size.y)){humanReady();return}
   const center=bounds.getCenter(new T.Vector3());
   model.position.set(-center.x,-bounds.min.y,-center.z);
   const wrapper=new T.Group();
   wrapper.scale.setScalar(height/size.y);
   wrapper.add(model);
   model.traverse(o=>{if(!o.isMesh)return;o.castShadow=true;o.receiveShadow=true;
    if(dress){const one=m=>{const n=m.clone();const t=doctorTexture(m.map);if(t)n.map=t;return n};o.material=Array.isArray(o.material)?o.material.map(one):one(o.material)}});
   holder.children.forEach(o=>o.visible=false);
   holder.add(wrapper);
   import("./patient-animation.js?v=7").then(m=>{if(!stage.isConnected)return;const a=m.createPatientAnimator(model);done(a);
    const rest=holder===patient?{reclined:!!(s.patientSeated&&!s.patientTransfer)}:{};for(let i=0;i<40;i++)a.pose({...rest,dt:.016});   // settle out of the T-pose before showing
    humanReady()}).catch(humanReady);
  }
 }
 /* the people stay hidden behind a short "preparing" card until both human models are posed, so the old block figures never flash */
 doctor.visible=patient.visible=false;
 const prep=document.createElement("div");prep.className="walk-prep";
 prep.innerHTML='<div style="display:grid;gap:12px;justify-items:center"><div>PREPARING THE CLINIC…</div><div style="width:170px;height:4px;border-radius:4px;background:#ffffff1f;overflow:hidden"><div class="walk-prep-bar" style="height:100%;width:4%;background:linear-gradient(90deg,#c9a46a,#f2d9a6);border-radius:4px;transition:width .35s"></div></div><div class="walk-prep-pct" style="font-size:11px;letter-spacing:.12em;opacity:.75">0%</div></div>';
 prep.style.cssText="position:absolute;inset:0;z-index:6;display:grid;place-items:center;background:radial-gradient(ellipse at 55% 35%,#394a4b,#111719 72%);color:#d9c69e;font-size:12px;letter-spacing:.2em;transition:opacity .45s;pointer-events:none";
 stage.appendChild(prep);
 const prepBar=prep.querySelector(".walk-prep-bar"),prepPct=prep.querySelector(".walk-prep-pct");
 function setPrep(f){const p=Math.max(4,Math.min(100,Math.round(f*100)));prepBar.style.width=p+"%";prepPct.textContent=Math.min(99,p)+"%"}
 let humansPending=2;
 const HUMAN_S=1.06;   // people slightly larger so they match the furniture (user asked for a very small step)
 function humanReady(){if(--humansPending>0)return;humansPending=0;setPrep(1);doctor.visible=patient.visible=true;prep.style.opacity="0";setTimeout(()=>prep.remove(),500)}
 /* the card waits for the real people; the simple figures appear only if the download fails (or stalls for 90 s) */
 setTimeout(()=>{if(humansPending>0){humansPending=1;humanReady()}},90000);
 /* one download for both people: the doctor is a skinned clone of the patient model, re-dressed */
 Promise.all([import(JSM+"loaders/GLTFLoader.js"),import(JSM+"utils/SkeletonUtils.js")]).then(([{GLTFLoader},SkeletonUtils])=>{
  if(!stage.isConnected)return;
  const weight={gltf:.04,bin:.62,jpeg:.34},done=new Set();
  const manager=new T.LoadingManager();
  manager.onProgress=url=>{const k=Object.keys(weight).find(e=>url.toLowerCase().includes("."+e));if(k)done.add(k);setPrep([...done].reduce((a,k)=>a+weight[k],0)*.95)};
  new GLTFLoader(manager).load("./assets/patient/scene.gltf",gltf=>{
   if(!stage.isConnected)return;
   const docModel=SkeletonUtils.clone(gltf.scene);
   placeHuman(gltf.scene,patient,1.72*HUMAN_S,false,a=>patientAnimator=a);
   placeHuman(docModel,doctor,1.76*HUMAN_S,true,a=>doctorAnimator=a);
  },undefined,()=>{console.info("ENDO: human model unavailable, using the simple figures");humansPending=1;humanReady()});
 }).catch(()=>{humansPending=1;humanReady()});
 const seatedPosition=new T.Vector3(-3.45,0,.65);
 /* where the patient's hips rest on the 72 % chair: on the cushion (top ≈ .67), just in front of the backrest hinge */
 const treatmentPosition=new T.Vector3(2.1,.75,.42);
 /* lying back in the chair: the body is tilted back about the hips to follow the backrest, legs out along the leg rest */
 const RECLINE=.8,HIP=.95*HUMAN_S;
 function seatOnChair(){patient.rotation.set(-RECLINE,0,0);patient.position.set(treatmentPosition.x,treatmentPosition.y-HIP*Math.cos(RECLINE),treatmentPosition.z+HIP*Math.sin(RECLINE))}
 patient.position.copy(seatedPosition); patient.rotation.y=Math.PI;
 if(s.patientSeated&&!s.patientTransfer)seatOnChair();   // re-opening the clinic later: the patient is already in the chair
 let patientJourney=null;
 const journeyPoints=[new T.Vector3(-3.45,0,2.95),new T.Vector3(-2.15,0,.65),new T.Vector3(-2.15,0,3.5),new T.Vector3(.85,0,3.5),new T.Vector3(3.65,0,3.5),new T.Vector3(3.65,0,.35),new T.Vector3(3.15,0,-.45),new T.Vector3(treatmentPosition.x,0,treatmentPosition.z)];   // walks on the floor; settles onto the seat when the walk ends
 /* phones: the camera keeps the approved angle but moves closer and follows the doctor (desktop is unchanged) */
 const isMobile=()=>stage.clientWidth<760;
 const CAM_OFF=new T.Vector3(13,17,19),camTarget=new T.Vector3(),snapR=new T.Vector3(),snapU=new T.Vector3(),snapF=new T.Vector3(),snapP=new T.Vector3();let camInit=false;
 const mobileZoom=()=>(14.8*stage.clientWidth/stage.clientHeight)/5.8;   // about 5.8 m of the room across the screen
 const beginJourney=()=>{patientJourney={start:performance.now()};focusPatient=false;patient.rotation.set(0,0,0);if(isMobile())return;camera.zoom=(stage.clientWidth<900?Math.min(0.68,(stage.clientWidth/stage.clientHeight)*0.92):2.05);camera.position.set(13,17,19);focusTarget.set(0,0,0);camera.lookAt(focusTarget);camera.updateProjectionMatrix()};
 stage.addEventListener("patient-to-chair",beginJourney);
 // Complete-body stand-in patient arms (used only if the imported model is unavailable).
 for(const dx of [-.36,.36]){
  const arm=new T.Mesh(new T.CapsuleGeometry(.105,.48,5,9),M(C.red));
  arm.position.set(dx,1.01,0);arm.rotation.z=dx>0?-.16:.16;patient.add(arm);
  const hand=new T.Mesh(new T.SphereGeometry(.105,10,8),M(C.skin,{r:.7}));
  hand.position.set(dx*1.19,.65,0);patient.add(hand);
 }
 let focusPatient=false;let focusStart=0;const focusTarget=new T.Vector3(0,0,0);stage.addEventListener("patient-focus",()=>{focusPatient=true;focusStart=performance.now()});
 // patient ring
 const ring=new T.Mesh(new T.RingGeometry(.44,.53,40),new T.MeshBasicMaterial({color:0xc8ad7c,side:T.DoubleSide,transparent:true}));
 ring.rotation.x=-Math.PI/2;ring.position.set(-3.45,.025,.65);scene.add(ring);
 /* guide arrow: gold chevrons on the floor at the doctor's feet, pointing to where he needs to go */
 const marker=new T.Group();
 {const sh=new T.Shape();sh.moveTo(0,.26);sh.lineTo(.24,-.04);sh.lineTo(.13,-.04);sh.lineTo(0,.12);sh.lineTo(-.13,-.04);sh.lineTo(-.24,-.04);sh.closePath();
  const geo=new T.ShapeGeometry(sh);geo.scale(1.6,1.6,1);geo.rotateX(-Math.PI/2);geo.rotateY(Math.PI);   // flat on the floor, tip along +z
  for(let i=0;i<3;i++){const m=new T.Mesh(geo,new T.MeshBasicMaterial({color:0xf2b544,toneMapped:false,transparent:true,depthWrite:false}));m.position.z=.62+i*.3;m.renderOrder=5;marker.add(m)}
  const halo=new T.Mesh(new T.RingGeometry(.4,.52,48),new T.MeshBasicMaterial({color:0xf2b544,toneMapped:false,transparent:true,opacity:.9,depthWrite:false}));halo.rotation.x=-Math.PI/2;halo.renderOrder=5;marker.add(halo)}
 scene.add(marker);
 /* edge glow: a soft gold light rises from the clinic edge when the doctor walks up to it (front and right edges are open) */
 const glowTex=canvasTex(256,64,(g,w,h)=>{const v=g.createLinearGradient(0,h,0,0);v.addColorStop(0,"rgba(255,214,140,1)");v.addColorStop(.25,"rgba(242,181,68,.55)");v.addColorStop(1,"rgba(242,181,68,0)");g.fillStyle=v;g.fillRect(0,0,w,h);
  g.globalCompositeOperation="destination-in";const u=g.createLinearGradient(0,0,w,0);u.addColorStop(0,"rgba(0,0,0,0)");u.addColorStop(.3,"#000");u.addColorStop(.7,"#000");u.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=u;g.fillRect(0,0,w,h)});
 glowTex.wrapS=glowTex.wrapT=T.ClampToEdgeWrapping;
 /* lies flat on the floor just outside the edge (bright at the edge, fading outward), so it never covers the doctor */
 const mkGlow=()=>{const g=new T.PlaneGeometry(2.6,.7);g.rotateX(Math.PI/2);g.translate(0,0,.35);   // bright texture row at the edge (z 0), fading outward to local +z
  const m=new T.Mesh(g,new T.MeshBasicMaterial({map:glowTex,color:0xffc65a,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide,toneMapped:false}));m.renderOrder=6;m.visible=false;scene.add(m);return m};
 const glowFront=mkGlow(),glowRight=mkGlow();glowRight.rotation.y=Math.PI/2;
 const EDGE_FRONT=4.55,EDGE_RIGHT=8.0;
 function edgeGlow(){const near=(gap)=>Math.max(0,Math.min(1,1-(gap-.36)/.5));   // full when the doctor touches the edge, gone half a metre away
  const f=near(EDGE_FRONT-doctor.position.z),r=near(EDGE_RIGHT-doctor.position.x);
  glowFront.visible=f>0;glowFront.material.opacity=f;glowFront.position.set(Math.min(EDGE_RIGHT-1.1,doctor.position.x),-.012,EDGE_FRONT);
  glowRight.visible=r>0;glowRight.material.opacity=r;glowRight.position.set(EDGE_RIGHT,-.012,Math.min(EDGE_FRONT-1.1,doctor.position.z))}
 /* screen-edge pointer when the patient is outside the (mobile follow) view */
 const pointer=document.createElement("div");pointer.className="walk-pointer";pointer.innerHTML='<span class="walk-pointer-arrow">➤</span>';stage.appendChild(pointer);
 const pointerArrow=pointer.firstChild;
 function nearPatient(p){return s.patientSeated?Math.hypot(p.x-70,p.y-54)<26:Math.hypot(p.x-22,p.y-58)<18}
 /* every solid object casts and receives soft shadows; flat decals, glass and the ring do not */
 scene.traverse(o=>{if(o.isMesh&&o!==ring&&o!==shadowCatcher&&!o.material.isMeshBasicMaterial&&!o.material.transparent&&!o.geometry.isPlaneGeometry&&!o.geometry.isCircleGeometry){o.castShadow=true;o.receiveShadow=true}else if(o.isMesh&&o!==shadowCatcher){o.castShadow=false}});

 /* ---------- post-processing: ambient occlusion + gentle bloom ---------- */
 let composer=null,gtao=null,bloom=null;
 if(EffectComposer&&RenderPass&&OutputPass){
  try{
   /* multisampled target: without it the composer drops the renderer's antialiasing and every edge is jagged */
   composer=new EffectComposer(renderer,new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,samples:4}));
   composer.addPass(new RenderPass(scene,camera));
   /* ambient occlusion only on desktop: with the moving phone camera its screen-space noise made the floor and walls shimmer */
   if(GTAOPass&&!lowPower){gtao=new GTAOPass(scene,camera,1,1);gtao.output=GTAOPass.OUTPUT.Default;gtao.blendIntensity=.85;gtao.updateGtaoMaterial({radius:.45,distanceExponent:1.4,thickness:1.2,scale:1,samples:lowPower?8:16});gtao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:lowPower?4:8,rings:2,samples:lowPower?8:16});composer.addPass(gtao)}
   if(UnrealBloomPass&&!lowPower){bloom=new UnrealBloomPass(new T.Vector2(1,1),.22,.35,1.15);composer.addPass(bloom)}
   composer.addPass(new OutputPass());
  }catch(e){console.warn("ENDO: post-processing unavailable",e);composer=null}
 }

 let disposed=false,raf=0,last=0,docWalk=0;
 function suppressIdle(){return patient.position.x>0}
 function size(){if(disposed)return;const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);if(composer){composer.setPixelRatio(renderer.getPixelRatio());composer.setSize(w,h)}const aspect=w/h;camera.left=-7.4*aspect;camera.right=7.4*aspect;camera.top=7.4;camera.bottom=-7.4;camera.zoom=isMobile()?mobileZoom():(w<900?Math.min(0.68,(w/h)*0.92):2.05);if(!isMobile()&&!focusPatient){camera.position.copy(CAM_OFF);camera.lookAt(0,0,0)}camera.updateProjectionMatrix()}
 const ro=new ResizeObserver(size);ro.observe(stage);size();
 function frame(t){if(disposed)return;if(!stage.isConnected||document.querySelector(".walk-stage")!==stage){dispose();return}
 const delta=Math.min(.06,(t-(last||t))/1000);last=t;
 patientAnimator?.pose({walking:!!patientJourney,reclined:!patientJourney&&s.patientSeated,pain:false,dt:delta});
 const p=getPosition();let docMoving=false;if(p){const tx=(p.x/100-.5)*12.2,tz=(p.y/100-.5)*8.2;doctor.position.x+=(tx-doctor.position.x)*.25;doctor.position.z+=(tz-doctor.position.z)*.25;if(Math.abs(tx-doctor.position.x)+Math.abs(tz-doctor.position.z)>.04){docMoving=true;doctor.rotation.y=Math.atan2(tx-doctor.position.x,tz-doctor.position.z)}}
 docWalk=docMoving?.35:Math.max(0,docWalk-delta);   // keep the stride going between joystick steps
 doctorAnimator?.pose({walking:docWalk>0,dt:delta});
 if(patientJourney){
 const elapsed=performance.now()-patientJourney.start;
 const segment=Math.min(journeyPoints.length-2,Math.floor(elapsed/1100));
 const u=Math.min(1,(elapsed-segment*1100)/1100);
 const smooth=u*u*(3-2*u);
 patient.position.lerpVectors(journeyPoints[segment],journeyPoints[segment+1],smooth);
 const direction=journeyPoints[segment+1].clone().sub(journeyPoints[segment]);
 patient.rotation.y=Math.atan2(direction.x,direction.z);
 if(segment<journeyPoints.length-2)patient.position.y+=Math.abs(Math.sin(elapsed*.012))*.025;
 ring.position.x=patient.position.x;ring.position.z=patient.position.z;
 if(elapsed>=(journeyPoints.length-1)*1100){patientJourney=null;seatOnChair();stage.dispatchEvent(new Event("patient-seated"))}
 }else if(!suppressIdle()){patient.position.y=seatedPosition.y+Math.sin(t*.0017)*.012}
 ring.material.opacity=.55+.25*Math.sin(t*.003);
 const showMarker=!patientJourney&&!focusPatient&&!s.patientTransfer&&!(p&&nearPatient(p));
 marker.visible=showMarker;
 edgeGlow();
 if(showMarker){marker.position.set(doctor.position.x,.02,doctor.position.z);marker.rotation.y=Math.atan2(patient.position.x-doctor.position.x,patient.position.z-doctor.position.z);
  for(let i=0;i<3;i++){const ch=marker.children[i],f=((t*.0011)+i/3)%1;ch.position.z=.7+f*.8;ch.material.opacity=.35+Math.sin(f*Math.PI)*.65}}
 if(isMobile()){
  let goal,ease=0;
  if(focusPatient){const u=Math.min(1,(t-focusStart)/1700);ease=u*u*(3-2*u);goal=patient.position.clone()}
  else goal=(patientJourney?patient.position:doctor.position).clone();
  goal.y=.9;   // centre the camera on the character's body (no edge clamping: the outer floor fills the view)
  if(!lowPower){goal.x=Math.max(-4.6,Math.min(4.4,goal.x));goal.z=Math.max(-2.2,Math.min(1.6,goal.z))}   // window narrowed after opening: no outer floor, so keep the view inside the room
  if(!camInit){camTarget.copy(goal);camInit=true}else camTarget.lerp(goal,.08);
  camera.zoom=mobileZoom()*(1+.45*ease);camera.updateProjectionMatrix();
  /* snap the view to whole screen pixels so textures and edges don't crawl while the camera glides */
  camera.position.copy(CAM_OFF);camera.lookAt(0,0,0);camera.updateMatrixWorld();
  const R=snapR.setFromMatrixColumn(camera.matrixWorld,0),U=snapU.setFromMatrixColumn(camera.matrixWorld,1),F=snapF.setFromMatrixColumn(camera.matrixWorld,2);
  const pxW=(camera.right-camera.left)/camera.zoom/(stage.clientWidth*renderer.getPixelRatio());
  const a=Math.round(camTarget.dot(R)/pxW)*pxW,b=Math.round(camTarget.dot(U)/pxW)*pxW,c=camTarget.dot(F);
  snapP.copy(R).multiplyScalar(a).addScaledVector(U,b).addScaledVector(F,c);
  camera.position.copy(snapP).add(CAM_OFF);camera.updateMatrixWorld();
 }else if(focusPatient){camera.position.lerp(new T.Vector3(6,7,9),.09);focusTarget.lerp(new T.Vector3(-3.45,1,.65),.09);camera.lookAt(focusTarget);const u=Math.min(1,(t-focusStart)/1700);camera.zoom=(stage.clientWidth<900?Math.min(0.48,(stage.clientWidth/stage.clientHeight)*0.88):1.9)+(stage.clientWidth<900?0.08:1.0)*u*u*(3-2*u);camera.updateProjectionMatrix()}
 {const v=patient.position.clone();v.y+=1.2;v.project(camera);
  const off=showMarker&&(Math.abs(v.x)>.9||Math.abs(v.y)>.9);pointer.classList.toggle("show",off);
  if(off){const k=Math.min(.84/Math.abs(v.x||1e-6),.78/Math.abs(v.y||1e-6),1);
   pointer.style.left=((v.x*k+1)/2*100)+"%";pointer.style.top=((1-v.y*k)/2*100)+"%";
   pointerArrow.style.transform="rotate("+Math.atan2(-v.y,v.x)+"rad)"}}
 if(composer)composer.render();else renderer.render(scene,camera);
 raf=requestAnimationFrame(frame)}
 function dispose(){if(disposed)return;disposed=true;cancelAnimationFrame(raf);ro.disconnect();scene.traverse(o=>{o.geometry?.dispose();if(o.material){const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(m=>{m.map?.dispose();m.dispose()})}});composer?.dispose?.();gtao?.dispose?.();bloom?.dispose?.();renderer.dispose();renderer.domElement.remove();pointer.remove();if(active?.dispose===dispose)active=null}
 active={dispose};stage.classList.add("three-ready");raf=requestAnimationFrame(frame);
 return dispose;
}
