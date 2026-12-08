
const K="endoV02";let s=JSON.parse(localStorage.getItem(K)||'null')||{page:"landing",asked:[],find:[],tool:null,ret:"history",from:false};const app=document.querySelector("#app");function save(){localStorage.setItem(K,JSON.stringify(s))}function shell(x,g=false){app.innerHTML=`<div class="app ${g?"gold":""}"><header class="top"><div class="brand" role="button" tabindex="0" onclick="home()" onkeydown="if(event.key==='Enter')home()" title="Go to home">ENDO <i>//</i> DIAGNOSTIC CLINIC</div><div class="header-actions"><button class="acad home-btn" onclick="home()">⌂ Home</button><button class="acad" onclick="${g?`go('${s.from?s.ret:"landing"}')`:"gold(true)"}">${g?(s.from?"🎮 Return to Patient":"← Clinic"):"📖 Academic Mode"}</button></div></header>${x}</div>`}function go(p){s.page=p;if(p!="gold")s.ret=p;save();render()}function landing(){shell(`<main class="cinematic-home">
 <div class="cinema-grain"></div>
 <div class="cinema-ambient"></div>
 <div class="cinema-layout">
  <section class="cinema-copy">
   <div class="cinema-kicker"><span class="cinema-pulse"></span> INTERACTIVE CLINICAL SIMULATION <span class="cinema-kicker-line"></span> CASE 001</div>
   <div class="cinema-overline">ENDO <span>/</span> THE DIAGNOSTIC EXPERIENCE</div>
   <h1 class="cinema-title">Every tooth<br>tells a <em>story.</em></h1>
   <p class="cinema-desc">Step inside the operatory. Meet your patient, investigate the symptoms, examine real dental anatomy, and build a diagnosis from evidence.</p>
   <div class="cinema-actions">
    <button class="cinema-start" onclick="go('patients')"><span class="cinema-start-icon">▶</span><span><strong>Enter the Clinic</strong><small>BEGIN THE EXPERIENCE</small></span><span class="cinema-arrow">↗</span></button>
    <button class="cinema-explore" onclick="gold(false)"><span class="cinema-explore-icon">📖</span><span><strong>Explore the Science</strong><small>ACADEMIC MODE<span class="cinema-sub-long"> · LEARN THE THEORY</span></small></span><span class="cinema-arrow">↗</span></button>
   </div>
   <div class="cinema-footnote"><span>01 / PATIENT HISTORY</span><i></i><span>02 / CLINICAL EXAM</span><i></i><span>03 / DIAGNOSIS</span></div>
  </section>
  <div class="cinema-visual has-video" aria-label="How to play video"><div class="cinema-video-box"><video class="cinema-video" src="./intro-video.mp4" autoplay muted playsinline preload="auto" onloadeddata="this.closest('.cinema-visual').classList.add('video-ready')" onended="this.closest('.cinema-visual').classList.add('video-ended')"></video><div class="cinema-video-empty"><b>▶</b><strong>How to play</strong><small>TUTORIAL VIDEO · COMING SOON</small></div><button class="cinema-sound" onclick="introSound(this)">🔇 Tap for sound</button><button class="cinema-replay" onclick="introReplay(this)">↻ Watch again</button></div>
   <img src="./endo-aaa-operatory.webp" alt="" hidden onload="this.parentElement.classList.add('aaa-ready')" onerror="this.remove()"><div class="cinema-scene">
    <div class="cinema-back-wall"></div>
    <div class="cinema-side-wall"></div>
    <div class="cinema-floor"></div>
    <div class="cinema-window"><span></span><span></span><span></span></div>
    <div class="cinema-light-panel"></div>
    <div class="cinema-cabinet"></div>
    <div class="cinema-counter"></div>
    <div class="cinema-monitor"><div class="cinema-monitor-screen"><span>ENDO / 01</span><b>◌</b><small>DIAGNOSTIC MODE</small></div></div>
    <div class="cinema-lamp-arm"></div><div class="cinema-lamp-head"></div>
    <div class="cinema-chair-base"></div><div class="cinema-chair-stem"></div><div class="cinema-chair-seat"></div><div class="cinema-chair-back"></div><div class="cinema-chair-head"></div>
    <div class="cinema-instrument"></div>
   </div>
   <div class="cinema-visual-top"><span class="cinema-rec">● HOW TO PLAY</span><span>TUTORIAL / 01</span></div>
   <div class="cinema-visual-bottom"><div><small>YOUR FIRST PATIENT</small><strong>The case begins here.</strong></div></div>
  </div>
 </div>
 <div class="cinema-bottom"><span>DESIGNED FOR CLINICAL THINKING</span><span>EXPLORE · EXAMINE · DECIDE</span><span>SCROLL TO BEGIN <b>↓</b></span></div>
 </main>`)} function introSound(b){const v=b.parentElement.querySelector("video");v.muted=!v.muted;if(!v.muted&&v.paused)v.play();b.textContent=v.muted?"🔇 Tap for sound":"🔊 Sound on"}function introReplay(b){const box=b.closest(".cinema-visual"),v=box.querySelector("video");box.classList.remove("video-ended");v.currentTime=0;v.play()}function clinicArt(){return `<div class="clinicwrap"><div class="clinic"><div class="room lock"><span class="lab">RADIOLOGY · LOCKED</span></div><div class="room rec"><span class="lab">RECEPTION</span></div><div class="room op"><span class="lab">OPERATORY 01</span></div><div class="chair"></div><div class="dot doc"></div><div class="dot pat"></div></div></div>`}function clinic(){shell(`<main class="screen"><div class="eye">DAY 01 · ${caseLabel().toUpperCase()}</div><h1>Your next patient<br>has arrived.</h1><p class="lead">Reception: “Doctor, your first patient has arrived.”</p>${clinicArt()}<button class="btn primary" onclick="go('history')">Talk to Patient →</button></main>`)}const legacyQ=[["nature","What does the pain feel like?","It can feel sharp, doctor — especially when something sets it off."],["location","Can you point to where it hurts?","It's hard to point to one exact spot."],["trigger","What brings the pain on?","Cold seems to trigger it."],["duration","How long does it last after cold?","It doesn't disappear immediately. It lingers."],["relief","Does anything relieve the pain?","I usually wait for it to settle down."]];const activeCase=()=>getCase(s.patientId||1)||getCase(1);
let q=activeCase().history;
function caseLabel(){return activeCase().label}
function caseCode(){return activeCase().code}
function caseTooth(){return activeCase().target}
function caseCandidates(){return activeCase().candidates||[activeCase().target]}
/* Tooth options: the history candidates plus any tooth the student tested; never fewer than two. */
function toothChoices(findings){
 const set=new Set(caseCandidates());
 (findings||[]).forEach(x=>{const m=x.match(/ · FDI (\d+) · /);if(m)set.add(Number(m[1]))});
 if(set.size<2){const t=activeCase().target;set.add(t%10<8?t+1:t-1)}
 return [...set].sort((a,b)=>a-b);
}
function ask(id){let a=activeCase().history.find(x=>x[0]==id);if(!s.asked.includes(id))s.asked.push(id);s.ans=a[2];s.expression=id;save();history()}function history(){if(document.querySelector(".patient-history .patient-shot")){const el=document.querySelector(".patient-history .dialogue");if(el)el.textContent="“"+(s.ans||"Hi, doctor.")+"”";document.querySelectorAll(".patient-history .opts .opt").forEach((b,i)=>{if(i<q.length){b.classList.toggle("asked",s.asked.includes(q[i][0]));b.textContent=q[i][1]+(s.asked.includes(q[i][0])?" ✓":"")}});const label=document.querySelector(".patient-history .questions-counter");if(label)label.textContent="YOUR QUESTIONS · "+s.asked.length+"/"+q.length+" EXPLORED";import("./patient-face-3d.js?v=reaction-4").then(m=>m.updatePatientFace(document.querySelector(".patient-shot"),({nature:"pain",location:"uncertain",trigger:"concerned",duration:"pain",relief:"tired"})[s.expression]||"neutral"));return}const previousShot=document.querySelector(".patient-history .patient-shot");const expression=({nature:"pain",location:"uncertain",trigger:"concerned",duration:"pain",relief:"tired"})[s.expression]||"neutral";shell(`<main class="screen patient-history"><section class="panel"><div class="eye">${caseLabel().toUpperCase()} · FACE TO FACE</div><div class="patient-shot expression-${expression}"><div class="patient-face"><div class="patient-hair"></div><div class="patient-brows"><i></i><i></i></div><div class="patient-eyes"><i></i><i></i></div><div class="patient-nose"></div><div class="patient-mouth"></div></div><div class="patient-shoulders"></div><div class="patient-caption">PATIENT 01 <span>● IN CONVERSATION</span></div></div><div class="patient-speech"><div class="eye">PATIENT SAYS</div><div class="dialogue">“${s.ans||"Hi, doctor. I've been having pain in one of my teeth."}”</div></div><div class="eye questions-counter">YOUR QUESTIONS · ${s.asked.length}/${q.length} EXPLORED</div><div class="opts">${q.map(x=>`<button class="opt ${s.asked.includes(x[0])?"asked":""}" onclick="ask('${x[0]}')">${x[1]}</button>`).join("")}<button class="opt" onclick="ready()">I'm ready to examine →</button></div></section></main>`);const nextShot=document.querySelector(".patient-history .patient-shot");if(previousShot&&nextShot){previousShot.className=nextShot.className+(previousShot.querySelector("canvas")?" patient-three-ready":"");nextShot.replaceWith(previousShot)}import("./patient-face-3d.js?v=reaction-4").then(m=>{const shot=document.querySelector(".patient-history .patient-shot");if(!m.updatePatientFace(shot,expression))m.mountPatientFace(shot,expression)}).catch(e=>console.warn("Patient 3D fallback",e))}
function ready(){if(s.asked.length<3&&!s.warn){s.warn=1;save();toast("You may still have unexplored history. Continue?");return}s.patientTransfer=true;save();go("clinic")}function toast(t){let e=document.createElement("div");e.className="toast";e.textContent=t;document.body.append(e);setTimeout(()=>e.remove(),2400)}function tool(t){s.tool=t;if(!s.find.includes(t))s.find.push(t);save();exam();setTimeout(()=>toast(t+" finding recorded."),30)}function exam(){shell(`<main class="screen"><div class="eye">Clinical Examination · Patient 01</div><h1 style="font-size:clamp(2.5rem,6vw,5rem)">Look. Touch. Compare.</h1><div class="exam"><div class="mouth"><div class="teeth">${Array.from({length:12},(_,i)=>`<button class="tooth ${i==7?"caries":""}" onclick="toast('${s.tool?"Finding examined with "+s.tool+".":"Select an examination tool first."}')"></button>`).join("")}</div></div><aside class="tray"><h3>Examination Tray</h3>${["Visual","Percussion","Palpation","Cold Test","EPT"].map(t=>`<button class="tool ${s.tool==t?"active":""}" onclick="tool('${t}')">${t}</button>`).join("")}<div class="notes"><b>Clinical Notes</b><br>${s.find.length?s.find.map(x=>"• "+x+" finding recorded").join("<br>"):"No findings recorded yet."}</div><div class="actions"><button class="btn primary" onclick="interpret()">Interpret Evidence →</button></div></aside></div></main>`)}function interpret(){
 const cands=caseCandidates();
 const findings=(s.find||[]).filter(x=>/ · FDI \d+ · /.test(x));
 const candFindings=findings.filter(x=>cands.some(n=>x.includes("FDI "+n+" ·")));
 const tests=[...new Set(candFindings.map(x=>x.split(" · ")[0]))];
 const ready=activeCase().diagnosis.requiredTests.every(t=>tests.includes(t));
 const toothOpts=toothChoices(findings);
 shell(`<main class="screen"><section class="panel diagnosis-challenge"><div class="eye">${caseCode()} · DIAGNOSTIC REASONING</div><h1 style="font-size:clamp(2.1rem,5vw,4rem)">Diagnosis Challenge</h1><p class="lead">Review your evidence and decide. The answer stays hidden until you submit.</p><div class="eye">YOUR FINDINGS · TEETH EXAMINED</div><div class="exam-notes" id="diagnosis-evidence"></div><p class="exam-disclaimer">Fictional educational case. Clinical diagnosis requires full history, examination and appropriate additional tests.</p><div class="eye">WHICH TOOTH IS THE CAUSE?</div><div class="diagnosis-options" id="tooth-options">${toothOpts.map(n=>`<label><input type="radio" name="tooth-dx" value="${n}"> FDI ${n}</label>`).join("")}</div><div class="eye">PULPAL DIAGNOSIS</div><div class="diagnosis-options" id="pulp-options"><label><input type="radio" name="pulp-dx" value="normal"> Normal pulp</label><label><input type="radio" name="pulp-dx" value="reversible"> Reversible pulpitis</label><label><input type="radio" name="pulp-dx" value="irreversible"> Symptomatic irreversible pulpitis</label><label><input type="radio" name="pulp-dx" value="necrosis"> Pulp necrosis</label></div><div class="eye">APICAL ASSESSMENT</div><div class="diagnosis-options" id="apical-options"><label><input type="radio" name="apical-dx" value="normal"> Normal apical tissues (provisional)</label><label><input type="radio" name="apical-dx" value="symptomatic"> Symptomatic apical periodontitis</label><label><input type="radio" name="apical-dx" value="unknown"> Insufficient evidence to confirm apical status</label></div><button class="btn primary" id="diagnosis-submit" onclick="submitDiagnosis()">Submit Diagnosis →</button><div id="diagnosis-feedback" aria-live="polite"></div><div class="actions"><button class="btn" onclick="go('exam')">← Return to Examination</button><button class="btn" onclick="gold(true)">📖 Review the science</button></div></section></main>`);
 const evidence=document.querySelector("#diagnosis-evidence");
 if(evidence)evidence.textContent=findings.length?findings.join("\n\n"):"No tests recorded yet. Return to Examination and test the teeth named in the patient history.";
 const submit=document.querySelector("#diagnosis-submit");if(submit&&!ready){submit.disabled=true;const note=document.querySelector("#diagnosis-feedback");if(note)note.textContent="To unlock the challenge, perform "+activeCase().diagnosis.requiredTests.join(" and ")+" on the tooth or teeth named in the patient history."}
}
function nextStageButton(){
 const n=activeCase().id+1,label="Next: Patient "+String(n).padStart(2,"0")+" →";
 if(n>10)return '<button class="btn feedback-next-patient" disabled aria-disabled="true">✓ All stages complete</button>';
 if(!releasedCaseIds.includes(n))return '<button class="btn feedback-next-patient" disabled aria-disabled="true">'+label+' <small>Coming soon</small></button>';
 return '<button class="btn feedback-next-patient" onclick="startPatient('+n+')">'+label+'</button>';
}
function submitDiagnosis(){
 const pulp=document.querySelector('input[name="pulp-dx"]:checked')?.value;
 const apical=document.querySelector('input[name="apical-dx"]:checked')?.value;
 const toothPick=Number(document.querySelector('input[name="tooth-dx"]:checked')?.value);
 if(!toothPick||!pulp||!apical){toast("Choose the tooth and both assessments before submitting.");return}
 const pCorrect=pulp===activeCase().diagnosis.pulp,aCorrect=apical===activeCase().diagnosis.apical;
 const relevant=(s.find||[]).filter(x=>x.includes("FDI "+activeCase().target+" ·"));
 const uniqueTests=new Set(relevant.map(x=>x.split(" · ")[0]));
 const tCorrect=toothPick===activeCase().target;
 const score=Math.min(100,(tCorrect?10:0)+(pCorrect?40:0)+(aCorrect?20:0)+Math.min(20,uniqueTests.size*4)+Math.min(10,(s.asked||[]).length*2));
 localStorage.setItem(completionKey(activeCase().id),"yes");
 const feedback=document.querySelector("#diagnosis-feedback");
 const allTests=["Visual","Percussion","Palpation","Cold Test","EPT"];
 const completedTests=allTests.filter(t=>uniqueTests.has(t));
 const missingTests=allTests.filter(t=>!uniqueTests.has(t));
 const historyCount=(s.asked||[]).length;
 const feedbackRows=[
  {label:"Tooth identification",earned:tCorrect?10:0,max:10,detail:tCorrect?"Correct: FDI "+caseTooth()+" is the tooth responsible in this case.":"You chose FDI "+toothPick+". The tooth responsible in this case is FDI "+caseTooth()+". Compare your test results across the teeth named in the history."},
  {label:"Pulpal reasoning",earned:pCorrect?40:0,max:40,detail:pCorrect?activeCase().diagnosis.correctPulp:activeCase().diagnosis.incorrectPulp},
  {label:"Apical reasoning",earned:aCorrect?20:0,max:20,detail:aCorrect?activeCase().diagnosis.correctApical:activeCase().diagnosis.incorrectApical},
  {label:"Clinical examination",earned:Math.min(20,uniqueTests.size*4),max:20,detail:completedTests.length?"Recorded on FDI "+caseTooth()+": "+completedTests.join(", ")+".":"No examination tests recorded on FDI "+caseTooth()+"."},
  {label:"Patient history",earned:Math.min(10,historyCount*2),max:10,detail:historyCount+" history questions explored."}
 ];
 const safe=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
 const details=feedbackRows.map(row=>'<article class="feedback-row"><div class="feedback-row-head"><strong>'+safe(row.label)+'</strong><span>'+row.earned+' / '+row.max+'</span></div><div class="feedback-meter"><i style="width:'+(100*row.earned/row.max)+'%"></i></div><p>'+safe(row.detail)+'</p></article>').join("");
 const checklist=allTests.map(t=>'<span class="feedback-test '+(uniqueTests.has(t)?"done":"pending")+'">'+(uniqueTests.has(t)?"✓ ":"○ ")+safe(t)+'</span>').join("");
 const recommendation=missingTests.length?'Consider completing '+missingTests.join(", ")+' on FDI '+caseTooth()+' to broaden the evidence.':'All five available examination tools were used on FDI '+caseTooth()+'.';
 const result={caseId:activeCase().id,target:activeCase().target,toothPick,score,pulp,apical,completedTests,missingTests,historyCount,completedAt:new Date().toISOString()};
 localStorage.setItem(feedbackKey(activeCase().id),JSON.stringify(result));
 if(feedback)feedback.innerHTML='<section class="diagnosis-result clinical-feedback"><div class="eye">CASE '+String(activeCase().id).padStart(3,"0")+' · CLINICAL FEEDBACK</div><h2>'+score+' / 100</h2><p class="feedback-verdict">'+(tCorrect&&pCorrect&&aCorrect?"The tooth and both diagnostic assessments align with the case evidence.":"Review the diagnostic reasoning below.")+'</p><div class="feedback-rows">'+details+'</div><h3>Examination checklist · FDI '+caseTooth()+'</h3><div class="feedback-tests">'+checklist+'</div><p class="feedback-next">'+safe(recommendation)+'</p><p class="exam-disclaimer">Educational simulation only. The apical status remains unconfirmed without additional assessment; the score reflects this game’s rubric, not clinical competency certification.</p><div class="exam-session-actions feedback-next-actions"><button class="btn primary" onclick="restartPatient()">↻ Replay Patient '+String(activeCase().id).padStart(2,"0")+' from Start</button><button class="btn" onclick="go(\'patients\')">Choose Patient</button>'+nextStageButton()+'</div></section>';
 const submit=document.querySelector("#diagnosis-submit");if(submit)submit.disabled=true;
 document.querySelectorAll('input[name="tooth-dx"],input[name="pulp-dx"],input[name="apical-dx"]').forEach(el=>el.disabled=true);
}
const PATIENT_PAGES=["clinic","history","preexam","exam"];
/* Return to Patient always targets the last real patient page, never the home page. */
function gold(from=true){if(PATIENT_PAGES.includes(s.page))s.lastPatient=s.page;s.ret=PATIENT_PAGES.includes(s.lastPatient)?s.lastPatient:"landing";s.from=s.ret!=="landing";s.goldSlide=Number.isInteger(s.goldSlide)?s.goldSlide:0;s.page="gold";save();goldPage()}
const goldSlides=[
 {no:"01",section:"CORE PROTOCOL",kicker:"ENDO GOLD / ATLAS",title:"Present illness.<br><em>Read the pain.</em>",body:"A disciplined clinical interview turns the patient's story into useful diagnostic evidence.",tone:"violet",label:"THE CLINICAL INTERVIEW",cards:[["01 / LISTEN","Record the chief complaint in the patient's own words."],["02 / EXPLORE","Character, location, duration, triggers and relief." ]],key:"Start with the patient's story — not your assumption."},
 {no:"02",section:"PAIN CHARACTER",kicker:"PATIENT HISTORY",title:"What does<br><em>the pain feel like?</em>",body:"Explore the quality and pattern of the pain before forming a diagnosis.",tone:"dark",label:"CHARACTER",cards:[["SHARP OR DULL","Ask the patient to describe the sensation."],["INTERMITTENT OR CONTINUOUS","Clarify whether pain comes and goes or remains."],["MOMENTARY OR SPONTANEOUS","Establish whether it follows a stimulus or starts on its own."]],key:"Use the patient's description; do not translate it into a diagnosis too early."},
 {no:"03",section:"PROVOCATION",kicker:"TRIGGERS & RELIEF",title:"Find what<br><em>provokes the pain.</em>",body:"Ask about the stimuli that start the pain and what happens after they are removed.",tone:"cyan",label:"PROVOCATION",cards:[["COLD","Does cold trigger pain?"],["HEAT","Does heat trigger pain?"],["BITING","Does biting reproduce the complaint?"],["LINGERING","Does the response continue after the stimulus is removed?"]],key:"The duration of the response after stimulus removal is important history."},
 {no:"04",section:"LOCALIZATION",kicker:"FIND THE SOURCE",title:"Where is the<br><em>pain coming from?</em>",body:"Pain location can guide the examination, but the patient's perceived location is not always the source.",tone:"violet",label:"LOCALIZATION",cards:[["PULPAL PAIN","May be diffuse or referred."],["PERIODONTAL PAIN","May be more localized." ]],key:"Use the history to guide examination — then test the suspected source."},
 {no:"05",section:"CLINICAL SYNTHESIS",kicker:"EVIDENCE → DECISION",title:"History first.<br><em>Evidence next.</em>",body:"The interview is one part of a structured diagnostic process.",tone:"dark",label:"THE WORKFLOW",cards:[["01 / HISTORY","Character · location · duration · triggers · relief"],["02 / EXAMINATION","Clinical examination and diagnostic aids."],["03 / SPECIAL TESTS","Use additional tests as needed."],["04 / SYNTHESIS","Interpret findings together rather than relying on one answer."]],key:"A diagnosis is built from the whole evidence set."}
];
function goldPage(){
 const n=Math.max(0,Math.min(goldSlides.length-1,s.goldSlide||0));s.goldSlide=n;save();
 const d=goldSlides[n],pct=((n+1)/goldSlides.length)*100;
 const cards=d.cards.map((x,i)=>'<article class="gold-card" style="--card-i:'+i+'"><span>'+x[0]+'</span><p>'+x[1]+'</p></article>').join("");
 shell('<main class="gold-deck gold-tone-'+d.tone+'"><header class="gold-masthead"><div class="gold-brand"><b>Ⓔ</b><span>ENDO<br><small>GOLD / ATLAS</small></span></div><div class="gold-masthead-right"><div class="gold-return-group"><button class="gold-home" onclick="home()">⌂ HOME</button>'+(s.from?'<button class="gold-return" onclick="go(\''+s.ret+'\')">↩ RETURN TO PATIENT</button>':'')+'</div><div class="gold-chapter"><i>'+d.no+'</i><span>'+d.section+'</span></div></div></header><section class="gold-slide" key="'+d.no+'"><div class="gold-copy"><div class="gold-kicker">'+d.kicker+'</div><h1>'+d.title+'</h1><p class="gold-intro">'+d.body+'</p><div class="gold-card-grid">'+cards+'</div><div class="gold-keymove"><b>KEY MOVE</b><span>'+d.key+'</span></div></div><div class="gold-art" aria-hidden="true"><div class="gold-orbit gold-orbit-a"></div><div class="gold-orbit gold-orbit-b"></div><div class="gold-art-mark">'+(n===0?"E":n===1?"01":n===2?"↗":n===3?"◎":"→")+'</div><div class="gold-art-caption">CLINICAL<br>REASONING</div></div></section><footer class="gold-footer"><div class="gold-pagecount"><b>'+d.no+'</b><span> / 05<br><small>'+d.section+'</small></span></div><div class="gold-progress"><i style="width:'+pct+'%"></i></div><div class="gold-nav">'+(n>0?'<button class="gold-prev" onclick="goldPrev()">← BACK</button>':'<span class="gold-start">START / 05</span>')+'<button class="gold-next" onclick="goldNext()">'+(n===goldSlides.length-1?'RESTART ↻':'NEXT ↓')+'</button></div></footer></main>',true);
}
function goldNext(){if((s.goldSlide||0)>=goldSlides.length-1){s.goldSlide=0}else{s.goldSlide=(s.goldSlide||0)+1}save();goldPage();window.scrollTo({top:0,behavior:"smooth"})}
function goldPrev(){s.goldSlide=Math.max(0,(s.goldSlide||0)-1);save();goldPage();window.scrollTo({top:0,behavior:"smooth"})}
function reset(){localStorage.removeItem(K);s={page:"history",asked:[],find:[],tool:null,ret:"history",from:false};render()}function preexam(){
 shell(`<main class="screen patient-history"><section class="panel"><div class="eye">${caseLabel().toUpperCase()} · AT THE DENTAL CHAIR</div><h1>Before the Examination</h1><p class="lead">The patient has reached the dental chair. Speak with them before starting.</p><div class="patient-speech"><div class="eye">PATIENT SAYS</div><div class="dialogue" id="preexam-answer">I'm ready, doctor. What will you do next?</div></div><div class="opts"><button class="opt" onclick="document.querySelector('#preexam-answer').textContent='Yes, doctor. You can examine my teeth.';document.querySelector('#preexam-start').disabled=false">I'd like to examine your teeth now. Is that okay?</button><button class="opt" onclick="document.querySelector('#preexam-answer').textContent='Okay, doctor. Please tell me if something might be uncomfortable.'">I'll check your teeth and may perform some simple tests.</button><button class="btn primary" id="preexam-start" disabled onclick="go('exam')">Begin Clinical Examination →</button></div></section></main>`);
}

function restartPatient(){
 if(!confirm("Restart the current patient? This clears the current history, examination records and diagnosis progress."))return;
 s={page:"clinic",patientId:activeCase().id,asked:[],find:[],tool:null,ret:"clinic",from:false,walkX:37,walkY:82};
 q=activeCase().history;save();render();window.scrollTo(0,0);
}
/* Stage progression: Stage 1 is always open; Stage N opens once Stage N-1's diagnosis has been submitted. */
function stageDone(n){return localStorage.getItem(completionKey(n))==="yes"}
function stageUnlocked(n){return releasedCaseIds.includes(n)&&(n===1||stageDone(n-1))}
function startPatient(id){if(!stageUnlocked(id))return;q=getCase(id).history;s={page:"clinic",patientId:id,asked:[],find:[],tool:null,ret:"clinic",from:false,walkX:37,walkY:82};save();render();window.scrollTo(0,0)}
function patientSelector(){
 const completed=localStorage.getItem(completionKey(1))==="yes";
 const cards=Array.from({length:10},(_,i)=>{
  const n=i+1,available=stageUnlocked(n),finished=available&&stageDone(n);
  const status=finished?"✓ COMPLETED":available?"● AVAILABLE":"🔒 LOCKED";
  const sub=finished?"Completed · Replay or continue":available?"Start this clinical case":releasedCaseIds.includes(n)?"Complete Stage "+String(n-1).padStart(2,"0")+" to unlock":"Case not yet released";
  return '<button class="stage-card '+(available?'stage-open':'stage-locked')+'" '+(available?'onclick="startPatient('+n+')"':'disabled aria-disabled="true"')+'><span class="stage-number">STAGE '+String(n).padStart(2,"0")+'</span><strong>Patient '+String(n).padStart(2,"0")+'</strong><span class="stage-status">'+status+'</span><small>'+sub+'</small></button>';
 }).join("");
 shell(`<main class="screen stage-selection"><div class="eye">ENDO · CLINICAL JOURNEY</div><h1>Choose Your Stage.</h1><p class="lead">Finish a patient's diagnosis to complete that stage. Future stages unlock in order when their cases are released.</p><div class="stage-grid">${cards}</div><div class="exam-session-actions"><button class="btn" onclick="restartPatient()">↻ Restart Current Patient</button><button class="btn" onclick="go('landing')">← Home</button></div></main>`);
}
function render(){if(PATIENT_PAGES.includes(s.page)&&s.lastPatient!==s.page){s.lastPatient=s.page;save()}({landing,clinic,history,preexam,exam,patients:patientSelector,gold:goldPage}[s.page]||landing)()}render();

function home(){s.page="landing";s.from=false;save();render()}

/* v1.0 Hybrid Camera: preserve isometric exploration; switch to focused 3D examination after history. */
let examSelected=-1;
function examPick(i,arch){examSelected=i;const result=document.querySelector("#exam-patient-response");if(result)result.textContent="Press Perform Test to examine this tooth.";const label=document.querySelector("#exam-selected");if(label)label.textContent=i==null?"Tap a tooth to begin":"Selected tooth · FDI "+i+" · "+(arch==="upper"?"Upper":"Lower")+" arch";const button=document.querySelector("#exam-record");if(button)button.disabled=i==null||!s.tool}
const examInstructions={"Visual":"Inspect crown and soft tissues.","Percussion":"Gently tap the selected tooth.","Palpation":"Palpate adjacent apical soft tissues.","Cold Test":"Apply cold and observe the response after removal.","EPT":"Assess sensory response using an electric pulp tester."};
/* Fictional teaching case, not an observed real patient or a claim from the lecture. */
function demoResponse(fdi,tool){
 if(!Number.isInteger(fdi)||!tool)return null;
 if(fdi===activeCase().target)return activeCase().responses[tool]||null;
 return {"Visual":"Doctor: No obvious carious lesion in this training case.","Percussion":"Patient: No pain when you tap this tooth.","Palpation":"Patient: No tenderness in this area.","Cold Test":"Patient: I feel cold briefly; the sensation stops when you remove it.","EPT":"Patient: I feel the stimulus; a response is present."}[tool]||null;
}
/* v3.6: patient dialogue is illustrative and does not alter clinical findings. */
function patientReaction(fdi,tool){
 const target=fdi===activeCase().target;
 if(!target)return ({Visual:{mood:"Calm",line:"Is everything looking okay?"},Percussion:{mood:"Comfortable",line:"No pain there, doctor."},Palpation:{mood:"Comfortable",line:"That feels fine."},"Cold Test":{mood:"Calm",line:"It's cold, but the feeling goes away quickly."},EPT:{mood:"Alert",line:"Yes, I can feel it."}})[tool]||{mood:"Calm",line:"I'm ready, doctor."};
 const response=activeCase().responses[tool]||"I'm ready, doctor.";
 const strong=/ouch|ah!|intense|keeps hurting|painful|continues after|keeps going/i.test(response);
 const mild=/sharp|sensitive|tender|hurts/i.test(response);
 return {mood:strong?"In pain":mild?"Concerned":"Calm",line:response.replace(/^(Patient|Doctor):\s*/i,"")};
}
function updateExamFace(mood){import("./patient-face-3d.js?v=reaction-4").then(m=>m.updatePatientFace(document.querySelector("#exam-patient-avatar"),mood==="In pain"?"severePain":mood==="Concerned"?"pain":"neutral"))}
let reactionDismissTimer;
function hidePatientReaction(){const p=document.querySelector("#exam-patient-dialogue");if(p)p.classList.remove("patient-reaction-visible")}
function showPatientReaction(fdi,tool){
 const panel=document.querySelector("#exam-patient-dialogue");if(!panel)return;
 const reaction=patientReaction(fdi,tool);
 panel.classList.remove("patient-reaction-pop","patient-reaction-pain");void panel.offsetWidth;
 panel.classList.add("patient-reaction-pop","patient-reaction-visible");clearTimeout(reactionDismissTimer);reactionDismissTimer=setTimeout(hidePatientReaction,6500);if(reaction.mood==="In pain")panel.classList.add("patient-reaction-pain");
 const mood=panel.querySelector(".patient-reaction-mood"),line=panel.querySelector(".patient-reaction-line");
 if(mood)mood.textContent=reaction.mood+" · FDI "+fdi;
 if(line)line.textContent="“"+reaction.line+"”";
 updateExamFace(reaction.mood);
}
function examRunTest(){
 if(examSelected==null||examSelected<0){toast("Select a tooth first.");return}
 if(!s.tool){toast("Select an examination tool first.");return}
 if(window.endoInstrumentModule)window.endoInstrumentModule.performInstrument(s.tool,examSelected);
 if(s.tool==="Visual"&&examSelected===caseTooth()&&window.endoInstrumentModule?.revealCaries)window.endoInstrumentModule.revealCaries();
 const response=demoResponse(examSelected,s.tool);
 if(!response)return;
 showPatientReaction(examSelected,s.tool);
 const result=document.querySelector("#exam-patient-response");
 if(result){result.textContent=response;result.classList.remove("exam-response-animate");void result.offsetWidth;result.classList.add("exam-response-animate");}
 const stage=document.querySelector("#exam-3d-stage");if(stage){stage.dataset.activeTest=s.tool;stage.classList.remove("exam-testing");void stage.offsetWidth;stage.classList.add("exam-testing");setTimeout(()=>stage.classList.remove("exam-testing"),1200)}
 const item=s.tool+" · FDI "+examSelected+" · "+response;
 if(!s.find.includes(item))s.find.push(item);
 save();const notes=document.querySelector("#exam-notes");if(notes)notes.textContent=s.find.join(" · ");
 toast("Test completed. Fictional case response recorded.");
}
function examTool(t){s.tool=t;save();const tip=document.querySelector("#exam-tool-guide");if(tip)tip.textContent=examInstructions[t]||"";document.querySelectorAll(".exam-tool").forEach(b=>b.classList.toggle("active",b.dataset.tool===t));const result=document.querySelector("#exam-patient-response");if(result)result.textContent="Select a tooth and press Perform Test.";const button=document.querySelector("#exam-record");if(button)button.disabled=examSelected==null||examSelected<0}
exam=function(){
 window.ENDO_ACTIVE_CASE_TOOTH=caseTooth();
 window.ENDO_CASE_LESION=activeCase().lesion||null;
 window.ENDO_CARIES_REVEALED=(s.find||[]).some(x=>x.startsWith("Visual · FDI "+caseTooth()+" ·"));
 examSelected=-1;
 shell(`<main class="screen exam-hybrid"><div class="eye">${caseLabel().toUpperCase()} · CLINICAL EXAMINATION</div><h1 style="font-size:clamp(2rem,5vw,3.5rem)">Examination View</h1><p class="lead">Upper + Lower arches · Select a tooth, drag to rotate, pinch to zoom.</p><div class="exam-workspace"><div class="exam-view"><div class="exam-view-label">DENTAL EXAMINATION · 3D TRAINING MODEL</div><div class="exam-arch-controls"><button class="exam-arch active" data-arch="both">Both</button><button class="exam-arch" data-arch="upper">Upper</button><button class="exam-arch" data-arch="lower">Lower</button></div><div id="exam-3d-stage" class="exam-3d-stage"></div><div id="exam-selected" class="exam-selection">Tap a tooth to begin</div></div><aside class="exam-tray"><div class="eye">EXAMINATION TOOLS</div><div class="exam-tools-grid">${["Visual","Percussion","Palpation","Cold Test","EPT"].map(t=>`<button class="exam-tool ${s.tool===t?"active":""}" data-tool="${t}" onclick="examTool('${t}')">${t}</button>`).join("")}</div><div class="eye">TEST PROCEDURE</div><p class="exam-disclaimer" id="exam-tool-guide">${examInstructions[s.tool]||"Choose a tool to see the procedure."}</p><button class="btn primary" id="exam-record" onclick="examRunTest()" disabled>Perform Test</button><div id="exam-patient-dialogue" class="patient-reaction-card exam-reaction-float" role="status" aria-live="polite"><button type="button" class="exam-reaction-close" onclick="hidePatientReaction()" aria-label="Close patient reaction">×</button><div class="patient-reaction-avatar-3d" id="exam-patient-avatar"></div><div><span class="patient-reaction-mood">Ready to be examined</span><p class="patient-reaction-line">“I'm ready, doctor. Please tell me what you're doing.”</p></div></div><div class="eye">CLINICAL TEST RESPONSE</div><div id="exam-patient-response" class="exam-notes" aria-live="polite">Select a tooth and press Perform Test.</div><p class="exam-disclaimer">${caseCode()} is a fictional teaching scenario with predefined responses, not actual patient data. Use the patient history to decide which teeth to examine. Responses are illustrative and do not establish a diagnosis by themselves.</p><div class="eye">RECORDED ACTIONS</div><div id="exam-notes" class="exam-notes">${s.find.length?s.find.join(" · "):"None yet"}</div><button class="btn" onclick="go('history')">← Patient History</button><button class="btn" onclick="interpret()">Interpret Evidence →</button><div class="exam-restart-footer"><button class="btn exam-restart-btn" onclick="restartPatient()">↻ Restart Patient</button></div></aside></div></main>`);
 import("./patient-face-3d.js?v=reaction-4").then(m=>m.mountPatientFace(document.querySelector("#exam-patient-avatar"),"neutral"));
 import("./exam-anatomy.js?v=caries-arch-v1").then(m=>{window.endoInstrumentModule=m;return m.mountExam3D(document.querySelector("#exam-3d-stage"),examPick)}).catch(e=>console.warn("Exam 3D unavailable",e));
};

if(s.page==='exam')exam();
