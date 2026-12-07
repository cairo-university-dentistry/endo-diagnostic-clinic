/* v0.6 WebGL clinic: 3D-only presentation; no legacy CSS room fallback. */
let active=null;
const THREE_URL="https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js";
export async function mountClinic3D(stage,getPosition){
 if(!stage)return;if(!window.WebGLRenderingContext){const msg=stage.querySelector(".walk-status");if(msg)msg.textContent="3D clinic requires WebGL in this browser.";return}
 let T;try{T=await import(THREE_URL)}catch(e){console.warn("3D clinic unavailable",e);const msg=stage.querySelector(".walk-status");if(msg)msg.textContent="Unable to load the 3D clinic. Please refresh.";return}
 if(!stage.isConnected||document.querySelector(".walk-stage")!==stage)return;
 if(active)active.dispose();
 const scene=new T.Scene();scene.background=new T.Color(0x11191c);
 const camera=new T.OrthographicCamera(-8.8,8.8,6.5,-6.5,.1,80);
 camera.position.set(13,17,19);camera.lookAt(0,0,0);
 const renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:"low-power"});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6));
 renderer.outputColorSpace=T.SRGBColorSpace;
 /* v8 visual pass: filmic tone mapping, soft shadows and a studio reflection map. Camera/controls unchanged. */
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
 const lowPower=(window.innerWidth||1000)<760;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 renderer.domElement.className="webgl-clinic";
 stage.insertBefore(renderer.domElement,stage.firstChild);
 const amb=new T.HemisphereLight(0xeef4f1,0x2a2622,1.35);scene.add(amb);
 const key=new T.DirectionalLight(0xffe6c8,2.6);key.position.set(-6,14,8);key.castShadow=true;
 key.shadow.mapSize.set(lowPower?1024:2048,lowPower?1024:2048);
 Object.assign(key.shadow.camera,{left:-11,right:11,top:9,bottom:-9,near:1,far:40});key.shadow.bias=-.0006;key.shadow.normalBias=.02;key.shadow.radius=4;
 scene.add(key);
 const fill=new T.DirectionalLight(0xbfe3ff,.55);fill.position.set(9,6,-6);scene.add(fill);
 /* warm pool of light over the dental chair */
 const chairLight=new T.PointLight(0xffe2b0,6,7,1.6);chairLight.position.set(2.1,2.1,-.6);scene.add(chairLight);
 import("https://cdn.jsdelivr.net/npm/three@0.160.1/examples/jsm/environments/RoomEnvironment.js").then(({RoomEnvironment})=>{
  if(!stage.isConnected)return;const pm=new T.PMREMGenerator(renderer);scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=.45;pm.dispose();
 }).catch(()=>{});
 const materials={floor:0x3b4446,wall:0x6c7573,ivory:0xeeebe3,metal:0xa9b5b7,wood:0xa48a6a,teal:0x5f9d93,red:0xa24b52,skin:0xc6957d,dark:0x1a2428,glass:0x9cc6cc};
 const GLOW=new Set([0xf4e7bc,0xf3dca9,0xdcece5,0x75a5a0,0xd4e9df,0xb5d6cb]);
 const matCache=new Map();
 function mat(c){
  if(matCache.has(c))return matCache.get(c);
  const metal=c===materials.metal||c===0x9eacaf||c===0x8b999a||c===0x687c7c,glass=c===materials.glass;
  const m=new T.MeshStandardMaterial({color:c,roughness:metal?.28:glass?.08:c===materials.floor?.55:.62,metalness:metal?.85:glass?.1:0});
  if(GLOW.has(c)){m.emissive=new T.Color(c);m.emissiveIntensity=c===0x75a5a0?.55:.9}
  if(glass){m.transparent=true;m.opacity=.82}
  matCache.set(c,m);return m;
 }
 /* soft rounded edges on furniture-sized blocks; thin trim and grout lines stay as plain boxes */
 let RoundedBox=null;
 try{({RoundedBoxGeometry:RoundedBox}=await import("https://cdn.jsdelivr.net/npm/three@0.160.1/examples/jsm/geometries/RoundedBoxGeometry.js"))}catch(e){}
 if(!stage.isConnected)return;
 function geo(w,h,d){const m=Math.min(w,h,d);return RoundedBox&&m>=.09?new RoundedBox(w,h,d,2,Math.min(.07,m*.18)):new T.BoxGeometry(w,h,d)}
 function shade(o){o.castShadow=true;o.receiveShadow=true;return o}
 function box(w,h,d,x,y,z,c){const o=shade(new T.Mesh(geo(w,h,d),mat(c)));o.position.set(x,y,z);scene.add(o);return o}
 function cylinder(r,h,x,y,z,c){const o=shade(new T.Mesh(new T.CylinderGeometry(r,r,h,24),mat(c)));o.position.set(x,y,z);scene.add(o);return o}
 box(16,.25,11,0,-.18,0,materials.floor);
 // Expanded east-side radiology suite (visual room, imaging workflow comes later).
 box(3.1,.25,3.1,6.4,-.17,-3.0,materials.floor);
 box(3.1,1.8,.13,6.4,.78,-4.52,materials.wall);
 box(.13,1.8,3.1,7.9,.78,-3.0,materials.wall);
 box(1.8,1.1,.1,6.5,1.1,-4.43,materials.dark);
 box(1.55,.85,.04,6.5,1.1,-4.36,materials.glass);
 cylinder(.38,1.55,6.25,.7,-2.5,materials.ivory);
 box(.9,.14,.65,6.25,1.45,-2.5,materials.metal);
 box(1.5,.7,.6,6.3,.4,-3.8,materials.ivory);
 // walls and partitions
 box(13,2.1,.18,0,.9,-4.45,materials.wall);box(.18,2.1,9,-6.45,.9,0,materials.wall);
 box(.14,.7,5,-1.1,.28,-1.7,materials.metal);
 // reception counter and monitor
 box(3.4,.85,1.0,-4.1,.5,-2.5,materials.wood);
 box(.8,.55,.12,-4.0,1.23,-2.8,materials.dark);
 box(.65,.34,.04,-4,1.24,-2.72,materials.glass);
 // waiting seats
 for(const x of [-4.9,-3.45]){box(1.1,.22,1.0,x,.38,1.65,materials.teal);box(1.1,.8,.18,x,.75,2.12,materials.teal);for(const dx of [-.38,.38])box(.1,.36,.1,x+dx,.1,1.65,materials.metal)}
 // operatory cabinets
 box(1.2,1.2,2.7,5.45,.55,-2.1,materials.ivory);
 for(const z of [-3,-2.1,-1.2])box(.08,.07,.52,4.81,.78,z,materials.metal);
 // dental chair base, reclining back, headrest
 cylinder(.8,.22,2.1,.06,.8,materials.metal);
 box(1.2,.35,2.0,2.1,.66,1.05,materials.ivory);
 const back=box(1.2,.3,1.6,2.1,1.13,-.52,materials.ivory);back.rotation.x=-.43;
 box(.75,.23,.48,2.1,1.6,-1.38,materials.ivory);
 box(.72,.25,.75,2.1,.58,2.42,materials.ivory);
 // light arm and luminaire
 cylinder(.08,2.6,.1,1.25,-2.7,materials.metal);
 const arm=box(2.4,.09,.1,1.05,2.45,-2.7,materials.metal);arm.rotation.z=-.12;
 cylinder(.55,.2,2.1,2.25,-2.7,0xf4e7bc);
 // instrument trolley
 box(1.3,.12,.75,.05,1.0,1.7,materials.metal);
 for(const x of [-.5,.55])for(const z of [1.4,2])box(.08,.95,.08,x,.48,z,materials.metal);
 // v0.9 clinic environment pass — richer geometry, still mobile friendly.
 const porcelain=0xd8ded9,accent=0x8dbbb1,brass=0xbca57c,screen=0x24363d;
 // Floor tiles and subtle grout: thin strips avoid heavy texture downloads.
 for(let x=-6;x<=6;x+=1.25)box(.012,.008,9,x,-.048,0,0x445154);
 for(let z=-4;z<=4;z+=1.25)box(13,.008,.012,0,-.048,z,0x445154);
 // Baseboards and wall cladding.
 box(12.8,.16,.06,0,.09,-4.31,0x9ca7a4);
 box(.06,.16,8.8,-6.31,.09,0,0x9ca7a4);
 for(const x of [-4.8,-2.8,-.8,1.2,3.2,5.2])box(.018,1.6,.035,x,1.12,-4.31,0x687476);
 // Ceiling-like soft luminous wall panels.
 for(const x of [-3.7,.1,3.9]){
  box(2.25,.11,.09,x,1.93,-4.27,0xdcece5);
  box(2.4,.035,.12,x,1.83,-4.25,brass);
 }
 // Reception front fluting and counter surface.
 box(3.6,.11,1.13,-4.1,1.0,-2.5,porcelain);
 for(let x=-5.6;x<=-2.6;x+=.21)box(.045,.7,.035,x,.52,-1.975,0x887965);
 // Waiting zone: plant, pot and slender trunk.
 cylinder(.31,.38,-5.65,.18,3.2,porcelain);
 cylinder(.07,.72,-5.65,.7,3.2,0x69594b);
 for(let i=0;i<6;i++){const a=i*Math.PI/3;const leaf=new T.Mesh(new T.SphereGeometry(.28,8,6),mat(0x477d67));leaf.position.set(-5.65+Math.cos(a)*.23,1.08,3.2+Math.sin(a)*.23);leaf.scale.set(.65,1.3,.65);scene.add(leaf)}
 // Clinical cabinets with inset doors and countertop.
 box(1.5,.13,3.1,5.42,1.25,-2.1,porcelain);
 for(const z of [-3.18,-2.18,-1.18]){
  box(.045,.84,.85,4.64,.62,z,0xe1e4dd);
  box(.055,.055,.42,4.59,.78,z,brass);
 }
 // Examination monitor on swivel mount.
 cylinder(.07,.7,3.95,1.6,-3.45,materials.metal);
 const monitor=box(1.15,.8,.08,3.95,2.03,-3.42,screen);
 box(.94,.59,.018,3.95,2.03,-3.36,0x75a5a0);
 box(.65,.035,.025,3.95,2.08,-3.34,0xd4e9df);
 // Dental unit: chair upholstery and armrests.
 box(1.28,.07,1.8,2.1,.88,.9,accent);
 for(const x of [1.4,2.8]){
  box(.14,.12,1.15,x,.94,.8,porcelain);
  cylinder(.07,.62,x,.56,.45,materials.metal);
 }
 // Tray instruments: subtle organized metal instruments.
 for(let i=0;i<5;i++){
  const inst=box(.035,.025,.44,-.48+i*.2,1.1,1.68,materials.metal);
  inst.rotation.y=.1;
 }
 // Overhead operatory lamp housing with a luminous inset.
 const lamp=box(.85,.14,.46,2.1,2.13,-2.7,porcelain);
 box(.62,.025,.32,2.1,2.04,-2.7,0xf3dca9);
 // A compact wall clock and hygiene dispenser.
 cylinder(.27,.045,-2.05,1.53,-4.28,porcelain);
 box(.25,.4,.14,-1.65,.92,-4.18,porcelain);
 box(.18,.055,.14,-1.65,.69,-4.1,materials.metal);
 // v8 details: daylight window, framed anatomy chart, waiting rug, ceiling downlights.
 box(.1,1.15,2.5,-6.37,1.12,.35,0x2b3539);
 const daylight=new T.Mesh(new T.PlaneGeometry(2.3,.98),new T.MeshStandardMaterial({color:0xcfe8f2,emissive:0xa9d4e6,emissiveIntensity:.85,roughness:.2}));
 daylight.rotation.y=Math.PI/2;daylight.position.set(-6.31,1.12,.35);scene.add(daylight);
 box(.06,.05,2.5,-6.3,1.12,.35,0x2b3539);box(.06,1.1,.05,-6.3,1.12,.35,0x2b3539);
 const sun=new T.SpotLight(0xd9f0ff,7,9,.75,.8,1.4);sun.position.set(-6.1,1.7,.35);sun.target.position.set(-3.5,0,.6);scene.add(sun,sun.target);
 box(1.05,.78,.05,-.25,1.2,-4.33,0x2b3539);
 box(.92,.65,.02,-.25,1.2,-4.3,0xf2efe6);
 for(let i=0;i<4;i++){const t=new T.Mesh(new T.CapsuleGeometry(.055,.16,4,8),mat(0xdedad0));t.position.set(-.58+i*.22,1.24,-4.28);scene.add(t);const r=new T.Mesh(new T.ConeGeometry(.04,.18,8),mat(0xd2b48c));r.position.set(-.58+i*.22,1.07,-4.28);r.rotation.z=Math.PI;scene.add(r)}
 box(.7,.03,.02,-.25,1.46,-4.29,materials.teal);
 box(3.4,.035,2.2,-4.2,-.035,2.05,0x56706c);
 // character rig
 function character(shirt,px,pz){
 const g=new T.Group();
 const body=new T.Mesh(new T.CylinderGeometry(.31,.35,.83,12),mat(shirt));body.position.y=.75;g.add(body);
 const head=new T.Mesh(new T.SphereGeometry(.26,12,10),mat(materials.skin));head.position.y=1.42;g.add(head);
 const hair=new T.Mesh(new T.SphereGeometry(.263,12,8,0,Math.PI*2,0,Math.PI*.43),mat(materials.dark));hair.position.y=1.49;g.add(hair);
 for(const dx of [-.17,.17]){const leg=new T.Mesh(new T.CylinderGeometry(.1,.11,.5,8),mat(materials.dark));leg.position.set(dx,.19,0);g.add(leg)}
 g.position.set(px,0,pz);scene.add(g);return g;
 }
 const doctor=character(materials.teal,-3.4,2.4);
 /* Doctor dressed in a white coat over teal scrubs, with arms and a stethoscope; same footprint as before. */
 (function dressDoctor(g){
  const coat=new T.MeshStandardMaterial({color:0xf4f6f3,roughness:.7});
  const body=g.children[0];body.material=coat;
  body.geometry.dispose();body.geometry=new T.CylinderGeometry(.3,.38,.9,20);body.position.y=.72;
  const collar=new T.Mesh(new T.CylinderGeometry(.17,.27,.12,20),mat(materials.teal));collar.position.y=1.17;g.add(collar);
  for(const dx of [-.37,.37]){
   const sleeve=shade(new T.Mesh(new T.CapsuleGeometry(.09,.44,5,10),coat));sleeve.position.set(dx,.83,0);sleeve.rotation.z=dx>0?-.12:.12;g.add(sleeve);
   const hand=shade(new T.Mesh(new T.SphereGeometry(.085,12,10),mat(materials.skin)));hand.position.set(dx*1.1,.5,0);g.add(hand);
  }
  const steth=new T.Mesh(new T.TorusGeometry(.17,.016,8,24,Math.PI*1.25),mat(0x22313a));steth.position.set(0,1.05,.2);steth.rotation.set(.35,0,Math.PI*1.12);g.add(steth);
  const badge=new T.Mesh(new T.BoxGeometry(.1,.07,.01),mat(materials.teal));badge.position.set(.15,.98,.31);g.add(badge);
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
 })(doctor);
 const patient=character(materials.red,-3.45,.65);
 // Optional imported patient asset: retain procedural patient if the files are not uploaded yet.
 // Rig and materials are preserved; movement is controlled by the existing patient group.
 const patientFallback=[...patient.children];
 let patientAnimator=null;
 import("https://cdn.jsdelivr.net/npm/three@0.160.1/examples/jsm/loaders/GLTFLoader.js").then(({GLTFLoader})=>{
  if(!stage.isConnected)return;
  new GLTFLoader().load("./assets/patient/scene.gltf",gltf=>{
   if(!stage.isConnected)return;
   const model=gltf.scene;
   // Measure in model-local coordinates: world-space bounds inherit the clinic scale.
   model.updateMatrixWorld(true);
   const bounds=new T.Box3().setFromObject(model);
   const size=bounds.getSize(new T.Vector3());
   if(!size.y||!Number.isFinite(size.y))return;
   const factor=1.72/size.y;
   const center=bounds.getCenter(new T.Vector3());
   model.position.set(-center.x,-bounds.min.y,-center.z);
   const wrapper=new T.Group();
   wrapper.scale.setScalar(factor);
   wrapper.add(model);
   model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
   patient.children.forEach(o=>o.visible=false);
   patient.add(wrapper);
   import("./patient-animation.js?v=2").then(m=>{if(stage.isConnected)patientAnimator=m.createPatientAnimator(model)});
   console.info("ENDO: imported rigged patient preview loaded");
  },undefined,()=>console.info("ENDO: using original patient until preview assets are uploaded"));
 }).catch(()=>{});
 const seatedPosition=new T.Vector3(-3.45,0,.65);
 const treatmentPosition=new T.Vector3(2.1,.78,.55);
 patient.position.copy(seatedPosition);
 patient.rotation.y=Math.PI;
 let patientJourney=null;
 const journeyPoints=[new T.Vector3(-3.45,0,2.95),new T.Vector3(-2.15,0,.65),new T.Vector3(-2.15,0,3.5),new T.Vector3(.85,0,3.5),new T.Vector3(3.65,0,3.5),new T.Vector3(3.65,0,.35),new T.Vector3(3.15,0,-.45),treatmentPosition];
 const beginJourney=()=>{patientJourney={start:performance.now()};focusPatient=false;camera.zoom=(stage.clientWidth<900?Math.min(0.68,(stage.clientWidth/stage.clientHeight)*0.92):2.05);camera.position.set(13,17,19);focusTarget.set(0,0,0);camera.lookAt(focusTarget);camera.updateProjectionMatrix()};
 stage.addEventListener("patient-to-chair",beginJourney);
 // Temporary complete-body patient. The previous half-body GLB had detached hands.
 // Keep this reliable stand-in until a properly rigged cinematic asset is ready.
 for(const dx of [-.36,.36]){
  const arm=new T.Mesh(new T.CapsuleGeometry(.105,.48,5,9),mat(materials.red));
  arm.position.set(dx,1.01,0);arm.rotation.z=dx>0?-.16:.16;patient.add(arm);
  const hand=new T.Mesh(new T.SphereGeometry(.105,10,8),mat(materials.skin));
  hand.position.set(dx*1.19,.65,0);patient.add(hand);
 }
 // Dental operatory: rounded sculpted chair shell instead of only rectangular blocks.
 const upholstery=new T.MeshStandardMaterial({color:0x83bcb2,roughness:.72});
 function cushion(w,h,d,x,y,z,rot=0){
  const m=new T.Mesh(new T.BoxGeometry(w,h,d,1,1,1),upholstery);
  m.position.set(x,y,z);m.rotation.x=rot;scene.add(m);
  const edge=new T.Mesh(new T.BoxGeometry(w*.92,.055,d*.9),mat(0xa5d0c5));
  edge.position.set(x,y+h*.5+.014,z);edge.rotation.x=rot;scene.add(edge);
 }
 cushion(1.12,.16,1.5,2.1,.97,.75);
 cushion(1.1,.14,1.52,2.1,1.24,-.58,-.43);
 cushion(.69,.14,.39,2.1,1.66,-1.41,-.3);
 // Foot-operated pedestal, joint and tubing holder.
 cylinder(.24,.62,2.1,.34,.7,0x8b999a);
 cylinder(.32,.12,2.1,.68,.7,0xc5cdca);
 cylinder(.12,.2,3.24,.86,-.18,materials.metal);
 box(.5,.14,.3,3.24,1.03,-.18,porcelain);
 for(let i=0;i<3;i++){
  const tool=new T.Mesh(new T.CylinderGeometry(.028,.037,.42,8),mat(0x9eacaf));
  tool.position.set(3.04+i*.2,1.25,-.2);tool.rotation.z=.24;scene.add(tool);
 }
 // Assistant-side spittoon and compact water cup.
 cylinder(.31,.12,3.4,1.02,.9,porcelain);
 cylinder(.2,.08,3.4,1.11,.9,0x8baead);
 cylinder(.075,.18,3.7,1.1,.9,0xd5e7e2);
 // Ceiling task light with segmented arm, not just a hovering disc.
 const hinge=new T.Mesh(new T.SphereGeometry(.12,10,8),mat(materials.metal));
 hinge.position.set(2.1,2.43,-2.7);scene.add(hinge);
 for(const x of [1.77,2.43]){
  const grip=new T.Mesh(new T.CapsuleGeometry(.045,.2,4,7),mat(0x687c7c));
  grip.position.set(x,2.08,-2.7);scene.add(grip);
 }
 // A restrained illuminated clinical strip under the cabinetry.
 box(.1,.035,2.5,4.66,.17,-2.1,0xb5d6cb);
 let focusPatient=false;let focusStart=0;const focusTarget=new T.Vector3(0,0,0);stage.addEventListener("patient-focus",()=>{focusPatient=true;focusStart=performance.now()});
 // patient ring
 const ring=new T.Mesh(new T.RingGeometry(.44,.53,32),new T.MeshBasicMaterial({color:0xc8ad7c,side:T.DoubleSide}));
 ring.rotation.x=-Math.PI/2;ring.position.set(-3.45,.025,.65);scene.add(ring);
 /* every solid object casts and receives soft shadows; flat decals and the ring do not */
 scene.traverse(o=>{if(o.isMesh&&o!==ring&&!o.material.isMeshBasicMaterial){o.castShadow=true;o.receiveShadow=true}});
 let disposed=false,raf=0,last=0;
 function suppressIdle(){return patient.position.x>0}
 function size(){if(disposed)return;const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);const aspect=w/h;camera.left=-7.4*aspect;camera.right=7.4*aspect;camera.top=7.4;camera.bottom=-7.4;camera.zoom=(w<900?Math.min(0.68,(w/h)*0.92):2.05);camera.updateProjectionMatrix()}
 const ro=new ResizeObserver(size);ro.observe(stage);size();
 function frame(t){if(disposed)return;if(!stage.isConnected||document.querySelector(".walk-stage")!==stage){dispose();return}
 const delta=Math.min(.06,(t-(last||t))/1000);last=t;
 patientAnimator?.pose({walking:!!patientJourney,seated:!patientJourney&&s.patientSeated,pain:false,dt:delta});
 const p=getPosition();if(p){const tx=(p.x/100-.5)*12.2,tz=(p.y/100-.5)*8.2;doctor.position.x+=(tx-doctor.position.x)*.25;doctor.position.z+=(tz-doctor.position.z)*.25;if(Math.abs(tx-doctor.position.x)+Math.abs(tz-doctor.position.z)>.04)doctor.rotation.y=Math.atan2(tx-doctor.position.x,tz-doctor.position.z)}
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
 if(elapsed>=(journeyPoints.length-1)*1100){patientJourney=null;patient.position.copy(treatmentPosition);patient.rotation.y=0;stage.dispatchEvent(new Event("patient-seated"))}
 }else if(!suppressIdle()){patient.position.y=seatedPosition.y+Math.sin(t*.0017)*.012}
 ring.material.opacity=.7;if(focusPatient){camera.position.lerp(new T.Vector3(6,7,9),.09);focusTarget.lerp(new T.Vector3(-3.45,1,.65),.09);camera.lookAt(focusTarget);const u=Math.min(1,(t-focusStart)/1700);camera.zoom=(stage.clientWidth<900?Math.min(0.48,(stage.clientWidth/stage.clientHeight)*0.88):1.9)+(stage.clientWidth<900?0.08:1.0)*u*u*(3-2*u);camera.updateProjectionMatrix()}
 renderer.render(scene,camera);raf=requestAnimationFrame(frame)}
 function dispose(){if(disposed)return;disposed=true;cancelAnimationFrame(raf);ro.disconnect();scene.traverse(o=>{o.geometry?.dispose();if(o.material){const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(m=>m.dispose())}});renderer.dispose();renderer.domElement.remove();if(active?.dispose===dispose)active=null}
 active={dispose};stage.classList.add("three-ready");raf=requestAnimationFrame(frame);
 return dispose;
}
