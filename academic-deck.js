/* ENDO GOLD / ATLAS — Academic Mode: Diagnosis in Endodontics (prototype p1)
   Content source: "Diagnosis 2026" lecture notes. Replaces goldPage() from app.js; keeps
   gold(), home(), go(), s.goldSlide, HOME and RETURN TO PATIENT behaviour.
   Video sync: each scene has an empty data-video slot, to be filled only with real timings. */
(function(){
const SCENES=[
{id:"opening",name:"Opening",tone:"ad-open",fx:"fx-shutter",video:"",html:()=>`
 <div class="ad-label ad-fx">Faculty of Dentistry · Cairo University</div>
 <svg class="ad-tooth ad-fx d2" viewBox="0 0 200 260" aria-hidden="true">
  <defs><linearGradient id="adEnamel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbf4e4"/><stop offset=".55" stop-color="#d9cdb3"/><stop offset="1" stop-color="#8f8470"/></linearGradient></defs>
  <circle class="t-ring" cx="100" cy="95" r="60"/><circle class="t-ring r2" cx="100" cy="95" r="60"/>
  <path class="t-body" d="M40 42 Q48 12 78 20 Q100 28 122 20 Q152 12 160 42 Q172 82 150 112 L140 222 Q135 247 121 231 L108 152 Q100 141 92 152 L79 231 Q65 247 60 222 L50 112 Q28 82 40 42Z"/>
  <path class="t-pulp" d="M74 62 Q100 50 126 62 Q131 86 118 102 L113 192 Q110 203 106 192 L103 124 Q100 116 97 124 L94 192 Q90 203 87 192 L82 102 Q69 86 74 62Z"/>
 </svg>
 <div class="ad-open-sub ad-fx d3">ENDODONTICS</div>
 <h1 class="ad-open-title ad-fx d3">DIAGNOSIS</h1>
 <p class="ad-open-tag ad-fx d4">Distinguish the disease. <em>Then</em> plan the treatment.</p>
 <div class="ad-open-foot ad-fx d5">SCROLL OR PRESS NEXT ↓</div>`},

{id:"definition",name:"Definition",tone:"ad-paper",fx:"fx-type",video:"",html:()=>`
 <div class="ad-ghost" aria-hidden="true">ART</div>
 <div class="ad-label ad-fx">01 / Definition</div>
 <h2 class="ad-h ad-fx d2">Art &amp; <em>science.</em></h2>
 <p class="ad-lead ad-fx d3">Diagnosis is the art and science of distinguishing or identifying disease: accepting the patient, recognizing the problem, determining the cause and the treatment plan.</p>
 <div class="ad-label ad-fx d3" style="margin-bottom:10px">Accurate diagnosis requires</div>
 <div class="ad-cards">
  <article class="ad-card ad-fx d3"><span>01</span><h3>Scientific knowledge</h3><p>The basis for reading every sign.</p></article>
  <article class="ad-card ad-fx d4"><span>02</span><h3>Experience</h3><p>Pattern recognition across cases.</p></article>
  <article class="ad-card ad-fx d5"><span>03</span><h3>Common sense</h3><p>Does the story fit the findings?</p></article>
  <article class="ad-card ad-fx d6"><span>04</span><h3>Patience</h3><p>Complete questioning before concluding.</p></article>
 </div>`},

{id:"path",name:"Diagnostic path",tone:"ad-violet",fx:"fx-grid",video:"",html:()=>`
 <div class="ad-ghost" aria-hidden="true">PATH</div>
 <div class="ad-label ad-fx">02 / The diagnostic path</div>
 <h2 class="ad-h ad-fx d2">Four steps. <em>One diagnosis.</em></h2>
 <div class="ad-rows">
  <div class="ad-row ad-fx d2"><i>01</i><strong>HISTORY</strong><p>Patient information, medical history, past dental history, chief complaint, present illness.</p></div>
  <div class="ad-row ad-fx d3"><i>02</i><strong>EXAMINE</strong><p>General examination, then local: visual, percussion, palpation, periodontal evaluation, mobility.</p></div>
  <div class="ad-row ad-fx d4"><i>03</i><strong>AIDS</strong><p>Radiographs and pulp tests (thermal, electric).</p></div>
  <div class="ad-row ad-fx d5"><i>04</i><strong>SPECIAL</strong><p>For difficult cases: transillumination, biting, staining, anesthesia test, gutta-percha tracing.</p></div>
 </div>`},

{id:"personal",name:"Personal history",tone:"ad-paper",fx:"fx-up",video:"",html:()=>`
 <div class="ad-ghost" aria-hidden="true">WHO</div>
 <div class="ad-label ad-fx">03 / Case history · Personal</div>
 <h2 class="ad-h ad-fx d2">Know the patient. <em>First.</em></h2>
 <p class="ad-lead ad-fx d3">The case history moves in order: patient information, medical history, past dental history, chief complaint, present illness.</p>
 <div class="ad-cards c3">
  <article class="ad-card ad-fx d3"><span>01</span><h3>Identity</h3><p>Name, age, sex.</p></article>
  <article class="ad-card ad-fx d4"><span>02</span><h3>Contact</h3><p>Address, telephone number.</p></article>
  <article class="ad-card ad-fx d5"><span>03</span><h3>Lifestyle</h3><p>Marital state, habits.</p></article>
 </div>`},

{id:"medical",name:"Medical history",tone:"ad-dark",fx:"fx-grid",video:"",html:()=>`
 <div class="ad-ghost" aria-hidden="true">MED</div>
 <div class="ad-label ad-fx">04 / Medical history</div>
 <h2 class="ad-h ad-fx d2">No contraindication. <em>Many adjustments.</em></h2>
 <p class="ad-lead ad-fx d3">No systemic condition contraindicates conventional endodontic therapy, but the medical history tells the clinician whether the patient needs:</p>
 <div class="ad-cards c3">
  <article class="ad-card ad-fx d3"><span>01</span><h3>Medical consultation</h3><p>Before treatment begins.</p></article>
  <article class="ad-card ad-fx d4"><span>02</span><h3>Premedication</h3><p>When the condition requires it.</p></article>
  <article class="ad-card ad-fx d5"><span>03</span><h3>Drug choice</h3><p>Analgesics and antibiotics.</p></article>
 </div>
 <div class="ad-sub ad-fx d5">Conditions to ask about</div>
 <div class="ad-chips ad-fx d6"><span>Congenital heart disease / artificial valves</span><span>Cardiovascular disease</span><span>Diabetes</span><span>Hepatitis</span><span>Pregnancy</span><span>Thyroid condition</span></div>`},

{id:"endocarditis",name:"Endocarditis",tone:"ad-violet ad-dense",fx:"fx-iris",video:"",html:()=>`
 <div class="ad-ghost" aria-hidden="true">HEART</div>
 <div class="ad-label ad-fx">05 / Infective endocarditis</div>
 <h2 class="ad-h ad-fx d2">Prophylaxis for the <em>highest risk only.</em></h2>
 <p class="ad-lead ad-fx d3">Evaluate the heart condition and the risk of bacteremia from the dental procedure. Antibiotic prophylaxis is now recommended only for:</p>
 <div class="ad-rows">
  <div class="ad-row ad-fx d3"><i>01</i><strong>VALVE</strong><p>Prosthetic heart valve.</p></div>
  <div class="ad-row ad-fx d4"><i>02</i><strong>HISTORY</strong><p>Previous infective endocarditis.</p></div>
  <div class="ad-row ad-fx d5"><i>03</i><strong>CYANOTIC</strong><p>Congenital cyanotic heart disease.</p></div>
  <div class="ad-row ad-fx d6"><i>04</i><strong>TRANSPLANT</strong><p>Cardiac transplantation recipients.</p></div>
 </div>
 <div class="ad-big ad-fx d6"><strong>2 g</strong><span>Amoxicillin · single dose<br>30–60 minutes before the procedure</span></div>`},

{id:"hypertension-pacemaker",name:"Hypertension · Pacemaker",tone:"ad-dark",fx:"fx-split",video:"",html:()=>`
 <div class="ad-ghost" aria-hidden="true">PULSE</div>
 <div class="ad-label ad-fx">06 / Hypertension · Pacemakers</div>
 <h2 class="ad-h ad-fx d2">Control the pressure. <em>Protect the rhythm.</em></h2>
 <div class="ad-cols">
  <article class="ad-col ad-fx d3"><span>HYPERTENSIVE PATIENTS</span><h3>Controlled or not?</h3>
   <ul class="ad-ul"><li><b>Controlled:</b> the patient takes the drug prior to treatment.</li><li><b>Uncontrolled:</b> requires medical consultation.</li></ul></article>
  <article class="ad-col ad-warn ad-fx d4"><span>PATIENTS WITH PACEMAKERS</span><h3>Avoid interference</h3>
   <p>Avoid instruments that emit electromagnetic or electrostatic interference:</p>
   <ul class="ad-ul cols2"><li>Pulp tester</li><li>Sonic &amp; ultrasonic</li><li>Apex locators</li><li>Electrosurgery</li></ul>
   <p style="margin-top:12px">They may affect the pacemaker's energy supply and precipitate cardiac arrhythmias.</p></article>
 </div>`},

{id:"blood-diabetes-hepatitis",name:"Blood · Diabetes · Hepatitis",tone:"ad-paper",fx:"fx-curtain",video:"",html:()=>`
 <div class="ad-ghost" aria-hidden="true">RISK</div>
 <div class="ad-label ad-fx">07 / Medical conditions</div>
 <h2 class="ad-h ad-fx d2">Three conditions. <em>Three precautions.</em></h2>
 <div class="ad-cols" style="--n:3">
  <article class="ad-col ad-fx d3"><span>BLOOD DISORDERS</span><h3>Hemophilia · Leukemia</h3>
   <ul class="ad-ul"><li>Bleeding with local anesthesia, especially block anesthesia, leading to hematoma.</li><li>Rubber dam injury: place the clamp on a groove on the buccal and lingual surfaces to avoid slipping onto soft tissue.</li><li>Periapical surgery needs hospitalization.</li></ul></article>
  <article class="ad-col ad-fx d4"><span>DIABETES MELLITUS</span><h3>Infection · Delayed healing</h3>
   <ul class="ad-ul"><li>Control the condition first, by diet or medication.</li><li>Schedule the appointment after meals and after anti-diabetic drugs.</li></ul></article>
  <article class="ad-col ad-fx d5"><span>HEPATITIS</span><h3>Prevent cross-contamination</h3>
   <ul class="ad-ul"><li>Discard used instruments or sterilize them.</li><li>Disposable instruments are preferred.</li><li>Use face masks and take vaccines.</li><li>Liver disease may cause bleeding disorders: avoid drugs metabolized in the liver.</li></ul></article>
 </div>`},

{id:"past-dental",name:"Past dental history",tone:"ad-dark",fx:"fx-type",video:"",html:()=>`
 <div class="ad-ghost" aria-hidden="true">PAST</div>
 <div class="ad-label ad-fx">08 / Past dental history</div>
 <h2 class="ad-h ad-fx d2">What happened <em>before?</em></h2>
 <p class="ad-lead ad-fx d3">The type and number of past treatments reveal how sophisticated the previous therapy was, and help evaluate the patient's expectations.</p>
 <div class="ad-cards ad-q">
  <article class="ad-card ad-fx d3"><span>Q1</span><h3>“What kind of treatment did you have before?”</h3></article>
  <article class="ad-card ad-fx d4"><span>Q2</span><h3>“Has the tooth ever had a sharp blow or accident?”</h3></article>
  <article class="ad-card ad-fx d5"><span>Q3</span><h3>“Did you have anesthesia before?”</h3></article>
  <article class="ad-card ad-fx d6"><span>Q4</span><h3>“Did you have previous extractions?”</h3></article>
 </div>`},

{id:"present-illness",name:"Chief complaint · Present illness",tone:"ad-violet",fx:"fx-grid",video:"",html:()=>`
 <div class="ad-ghost" aria-hidden="true">PAIN</div>
 <div class="ad-label ad-fx">09 / Chief complaint · Present illness</div>
 <h2 class="ad-h ad-fx d2">Read the <em>pain.</em></h2>
 <p class="ad-lead ad-fx d3"><b>Chief complaint:</b> recorded in the patient's own words. <b>Present illness:</b> careful questioning to evaluate the problem completely.</p>
 <div class="ad-cols">
  <article class="ad-col ad-fx d3"><span>QUESTIONS 01–04</span>
   <ul class="ad-ul"><li><b>Nature:</b> is the pain sharp or dull?</li><li><b>Location:</b> can you point to the tooth? Diffuse or localized?</li><li><b>Pattern:</b> intermittent, continuous or momentary?</li><li><b>Onset:</b> is the pain spontaneous?</li></ul></article>
  <article class="ad-col ad-fx d4"><span>QUESTIONS 05–07</span>
   <ul class="ad-ul"><li><b>Triggers:</b> does heat, cold or biting cause pain?</li><li><b>Duration:</b> after heat or cold, is it momentary or does it last longer?</li><li><b>Relief:</b> does anything relieve the pain?</li></ul></article>
 </div>
 <div class="ad-key ad-fx d5"><b>KEY WORDS</b><span>Spontaneous · lingering · throbbing. Pulpal pain is diffuse and referred; periodontal pain is localized.</span></div>`},

{id:"vital-signs",name:"Vital signs",tone:"ad-dark",fx:"fx-zoom",video:"",html:()=>`
 <div class="ad-ghost" aria-hidden="true">VITAL</div>
 <div class="ad-label ad-fx">10 / Clinical examination · Vital signs</div>
 <h2 class="ad-h ad-fx d2">Four numbers. <em>Before the tooth.</em></h2>
 <div class="ad-stats">
  <div class="ad-stat ad-fx d3"><span>BLOOD PRESSURE</span><strong>120/80</strong><p>Under 60 years · 140/90 over 60 years (mmHg)</p></div>
  <div class="ad-stat ad-fx d4"><span>PULSE RATE</span><strong>60–100</strong><p>Beats per minute</p></div>
  <div class="ad-stat ad-fx d5"><span>RESPIRATORY RATE</span><strong>16–18</strong><p>Breaths per minute</p></div>
  <div class="ad-stat ad-fx d6"><span>TEMPERATURE</span><strong>37<small>°C</small></strong><p>98.6 °F</p></div>
 </div>
 <div class="ad-sub ad-fx d5">Cancer screen</div>
 <div class="ad-chips ad-fx d6"><span>Non-healing sores</span><span>Repeated bleeding</span><span>Swelling</span><span>Numbness</span><span>Skin patches</span></div>`},

{id:"general-exam",name:"General examination",tone:"ad-paper",fx:"fx-up",video:"",html:()=>`
 <div class="ad-ghost" aria-hidden="true">FACE</div>
 <div class="ad-label ad-fx">11 / General examination</div>
 <h2 class="ad-h ad-fx d2">Look at the <em>whole face.</em></h2>
 <p class="ad-lead ad-fx d3">Before the intraoral examination, examine the patient for:</p>
 <div class="ad-cols ad-fx d3"><article class="ad-col"><ul class="ad-ul cols2">
  <li>Asymmetries</li><li>Swellings</li><li>Color changes</li><li>Cuts or scars</li><li>Painful and/or enlarged lymph nodes</li><li>Extent and manner of jaw opening</li><li>Myofascial pain and neuralgia</li><li>TMJ condition</li>
 </ul></article></div>`},

{id:"visual",name:"Visual test",tone:"ad-dark",fx:"fx-curtain",video:"",html:()=>`
 <div class="ad-ghost" aria-hidden="true">LOOK</div>
 <div class="ad-label ad-fx">12 / Local examination · Visual test</div>
 <h2 class="ad-h ad-fx d2">See it. <em>Magnified.</em></h2>
 <div class="ad-sub ad-fx d3">Look for</div>
 <div class="ad-chips ad-fx d3"><span>Deep caries · attrition · erosion</span><span>Fracture &amp; crack</span><span>Discoloration</span><span>Defective restoration</span></div>
 <div class="ad-sub ad-fx d4">Visual enhancement</div>
 <div class="ad-scale ad-fx d4">
  <div><b>×3.5–4</b><i style="--w:12%"></i><span>Loupes</span></div>
  <div><b>×3–6</b><i style="--w:18%"></i><span>Microscope (DOM): initial orientation</span></div>
  <div><b>×10–16</b><i style="--w:42%"></i><span>DOM: best for root canal treatment and surgery</span></div>
  <div><b>×18–40</b><i style="--w:100%"></i><span>DOM: observing and evaluating fine details</span></div>
 </div>`},

{id:"percussion-palpation",name:"Percussion · Palpation",tone:"ad-violet",fx:"fx-split",video:"",html:()=>`
 <div class="ad-ghost" aria-hidden="true">TAP</div>
 <div class="ad-label ad-fx">13 / Percussion · Palpation</div>
 <h2 class="ad-h ad-fx d2">Tap the tooth. <em>Feel the tissue.</em></h2>
 <div class="ad-cols">
  <article class="ad-col ad-fx d3"><span>PERCUSSION TEST</span><h3>Reveals the periapical region</h3>
   <p>A painful response is found in:</p>
   <ul class="ad-ul"><li>Acute apical periodontitis</li><li>Acute periapical abscess</li><li>Also: traumatic occlusion, high restoration, sinusitis, over-instrumentation, cracked tooth</li></ul></article>
  <article class="ad-col ad-fx d4"><span>PALPATION TEST</span><h3>Reveals swellings</h3>
   <ul class="ad-ul"><li>The location of swellings.</li><li>If a swelling is present: fluctuant or indurated?</li><li>Differentiates normal landmarks, such as a bony exostosis, from a swelling.</li></ul></article>
 </div>`},

{id:"probing-mobility",name:"Probing · Mobility",tone:"ad-paper",fx:"fx-type",video:"",html:()=>`
 <div class="ad-ghost" aria-hidden="true">PERIO</div>
 <div class="ad-label ad-fx">14 / Probing · Mobility</div>
 <h2 class="ad-h ad-fx d2">Stable support. <em>Or no treatment.</em></h2>
 <p class="ad-lead ad-fx d3">Periodontal stability is a basic requirement for any tooth considered for endodontic therapy, determined by the amount and health of bony support. Test mobility with the handles of two instruments in a facio-lingual motion: no finger pressure.</p>
 <table class="ad-table ad-fx d4"><thead><tr><th>Grade</th><th>Movement</th><th>Meaning</th></tr></thead><tbody>
  <tr><td>Grade I</td><td>Less than 1 mm</td><td>Physiologic, not felt</td></tr>
  <tr><td>Grade II</td><td>1 mm in any direction</td><td>Splinting</td></tr>
  <tr><td>Grade III</td><td>More than 1 mm</td><td>Extraction</td></tr>
 </tbody></table>`},

{id:"radiographs",name:"Radiographs",tone:"ad-dark",fx:"fx-grid",video:"",html:()=>`
 <div class="ad-ghost" aria-hidden="true">X-RAY</div>
 <div class="ad-label ad-fx">15 / Diagnostic aids · Radiographs</div>
 <h2 class="ad-h ad-fx d2">See what cannot be <em>felt.</em></h2>
 <p class="ad-lead ad-fx d3">One of the most valuable tools in endodontics: it shows what cannot be seen or felt during diagnosis and treatment.</p>
 <div class="ad-cols" style="--n:3">
  <article class="ad-col ad-fx d3"><span>01 / PREOPERATIVE</span><ul class="ad-ul"><li>Size of the pulp chamber</li><li>Number of roots and root canals. Extra canal signs: fast break, extra dark lines</li><li>Curvature of roots and canals</li><li>Size and character of periapical lesions</li><li>Estimated working length</li></ul></article>
  <article class="ad-col ad-fx d4"><span>02 / DURING OPERATION</span><ul class="ad-ul"><li>Tooth length determination</li><li>Any obstruction</li><li>Verification of the master cone</li></ul></article>
  <article class="ad-col ad-fx d5"><span>03 / POST-OPERATION</span><ul class="ad-ul"><li>Follow-up and recall</li></ul></article>
 </div>`},

{id:"xray-limits",name:"Limits · Techniques",tone:"ad-violet ad-dense",fx:"fx-zoom",video:"",html:()=>`
 <div class="ad-ghost" aria-hidden="true">SLOB</div>
 <div class="ad-label ad-fx">16 / Limitations · Techniques</div>
 <h2 class="ad-h ad-fx d2">A shadow, <em>not a diagnosis.</em></h2>
 <div class="ad-cols">
  <article class="ad-col ad-fx d3"><span>LIMITATIONS</span><ul class="ad-ul"><li>A 2-dimensional image of a 3-dimensional object</li><li>Only an image: it cannot identify disease</li><li>Pulp condition and soft-tissue changes cannot be detected</li><li>Image may be too dark or too light</li></ul></article>
  <article class="ad-col ad-fx d4"><span>TECHNIQUES</span><ul class="ad-ul"><li>Bisecting</li><li>Paralleling</li><li>Shift technique (SLOB): localizes superimposed roots and canals by the buccal object rule</li></ul>
   <p style="margin-top:12px"><b>Shift technique is used for:</b> tooth length in posterior teeth · canal identification · moving superimposed structures · distinguishing anatomical landmarks · internal vs external root resorption.</p></article>
 </div>
 <p class="ad-rule ad-fx d5">“The most distant object from the cone moves toward the direction of the cone.”</p>`},

{id:"digital-cbct",name:"Digital · CBCT",tone:"ad-dark",fx:"fx-split",video:"",html:()=>`
 <div class="ad-ghost" aria-hidden="true">CBCT</div>
 <div class="ad-label ad-fx">17 / Advances in radiography</div>
 <h2 class="ad-h ad-fx d2">From film <em>to volume.</em></h2>
 <div class="ad-cols">
  <article class="ad-col ad-fx d3"><span>DIGITAL RADIOGRAPHY · RVG</span><h3>Sensor replaces film</h3>
   <ul class="ad-ul"><li>Intraoral electronic sensor attached to a processing unit</li><li>Analogue-to-digital converter</li><li>Computer (CPU)</li><li>Monitor or printer for display</li></ul>
   <p style="margin-top:12px"><b>Advantages:</b> time saving · dose reduction · space saving · image enhancement and manipulation.</p></article>
  <article class="ad-col ad-fx d4"><span>CONE BEAM CT · CBCT</span><h3>A full volume, one rotation</h3>
   <p>A cone-shaped beam and an area detector acquire a full volume of images in a single rotation, with no patient movement.</p>
   <ul class="ad-ul"><li>Diagnosis of endodontic pathosis</li><li>Canal morphology</li><li>Pathosis of non-endodontic origin</li><li>Root fracture evaluation</li><li>External, internal and invasive cervical resorption</li><li>Pre-surgical planning</li><li>Implant planning</li></ul></article>
 </div>`},

{id:"thermal-tests",name:"Thermal tests",tone:"ad-paper",fx:"fx-curtain",video:"",html:()=>`
 <div class="ad-ghost" aria-hidden="true">HEAT</div>
 <div class="ad-label ad-fx">18 / Pulp sensitivity · Thermal tests</div>
 <h2 class="ad-h ad-fx d2">Heat. <em>Cold.</em> Then listen.</h2>
 <p class="ad-lead ad-fx d3">Sensitivity tests are thermal (heat, cold) and electric. Thermal testing depends on the thermal tolerance zone of dentin: <b>20–50 °C</b>.</p>
 <div class="ad-cols">
  <article class="ad-col ad-fx d3"><span>HEAT TEST</span><ul class="ad-ul"><li>Heated ball burnisher</li><li>Rubber cup generating frictional heat</li><li>Thermoplasticized gutta-percha</li><li>60 °C hot water syringed onto a tooth isolated with rubber dam</li></ul></article>
  <article class="ad-col ad-fx d4"><span>COLD TEST</span><ul class="ad-ul"><li>Carbon dioxide snow: <b>−78 °C</b></li><li>Ethyl chloride: <b>−4 °C</b></li><li>Endo-Frost (propane-butane): <b>−50 °C</b> · ice: <b>0 °C</b></li><li>Dry ice stick (solid CO₂)</li><li>Freon gas</li></ul></article>
 </div>`},

{id:"thermal-response",name:"Thermal response",tone:"ad-dark ad-dense",fx:"fx-iris",video:"",html:()=>`
 <div class="ad-ghost" aria-hidden="true">COLD</div>
 <div class="ad-label ad-fx">19 / Thermal response</div>
 <h2 class="ad-h ad-fx d2">Four responses. <em>Four pulps.</em></h2>
 <div class="ad-legend ad-fx d3"><span>STIMULUS REMOVED</span></div>
 <div class="ad-thermal">
  <div class="ad-tr t-normal ad-fx d3"><p><small>RESPONSE 01</small>Mild-to-moderate pain that subsides within 1–2 seconds after removing the stimulus.</p><div class="ad-track"><i></i></div><div class="ad-dx">Normal pulp</div></div>
  <div class="ad-tr t-rev ad-fx d4"><p><small>RESPONSE 02</small>Strong, momentary pain that subsides quickly.</p><div class="ad-track"><i></i></div><div class="ad-dx">Reversible pulpitis</div></div>
  <div class="ad-tr t-irrev ad-fx d5"><p><small>RESPONSE 03</small>Moderate-to-strong pain that lingers for seconds or minutes.</p><div class="ad-track"><i></i></div><div class="ad-dx">Irreversible pulpitis</div></div>
  <div class="ad-tr t-nec ad-fx d6"><p><small>RESPONSE 04</small>No response.</p><div class="ad-track"><i></i></div><div class="ad-dx">Necrotic pulp<small>OR RECENT TRAUMA · CALCIFICATION</small></div></div>
 </div>
 <div class="ad-key ad-fx d6"><b>KEY WORDS</b><span>Spontaneous · lingering · throbbing. Thermal tests measure sensitivity, not vitality.</span></div>`},

{id:"ept",name:"Electric pulp test",tone:"ad-dark ad-dense",fx:"fx-grid",video:"",html:()=>`
 <div class="ad-ghost" aria-hidden="true">EPT</div>
 <div class="ad-label ad-fx">20 / Electric pulp test</div>
 <h2 class="ad-h ad-fx d2">Current in. <em>Response out.</em></h2>
 <p class="ad-lead ad-fx d3">Measures the sensory nerve response to an electric current, which must first pass through the resistant enamel layer. Types: Siemens, Monopod and battery-operated EPT.</p>
 <table class="ad-table ad-fx d3"><thead><tr><th>Response</th><th>Meaning</th></tr></thead><tbody>
  <tr><td>Rapid</td><td><b>Hyperemia:</b> pain disappears after removing the stimulus. <b>Acute pulpitis:</b> pain persists after removing it.</td></tr>
  <tr><td>At 2–2.5</td><td>Normal</td></tr>
  <tr><td>Delayed, at 4</td><td>Chronic</td></tr>
  <tr><td>None</td><td>Necrotic</td></tr>
 </tbody></table>
 <div class="ad-cols" style="--n:3;margin-top:14px">
  <article class="ad-col ad-fx d4"><span>VARIABLES</span><ul class="ad-ul"><li>Age</li><li>Mental and emotional stress</li><li>Drugs</li><li>Patient's pain threshold</li></ul></article>
  <article class="ad-col ad-fx d5"><span>FALSE NEGATIVE</span><ul class="ad-ul"><li>Recently erupted tooth</li><li>Recently traumatized tooth</li><li>Pulp calcification</li><li>Undermined enamel</li><li>Geriatric patients</li></ul></article>
  <article class="ad-col ad-fx d6"><span>FALSE POSITIVE</span><ul class="ad-ul"><li>Partial necrosis</li><li>Liquefaction necrosis</li><li>Tooth not dry</li><li>Gingival response from wrong electrode position</li></ul></article>
 </div>`},

{id:"vitality",name:"Sensitivity vs vitality",tone:"ad-violet",fx:"fx-iris",video:"",html:()=>`
 <div class="ad-ghost" aria-hidden="true">FLOW</div>
 <div class="ad-label ad-fx">21 / Vitality tests</div>
 <h2 class="ad-h ad-fx d2">Nerves respond. <em>Blood proves.</em></h2>
 <p class="ad-lead ad-fx d3">Thermal and electric tests are sensitivity tests, not vitality tests. They measure the neural element and say nothing about the pulp's vascular supply, which is the true determination of vitality.</p>
 <div class="ad-cols">
  <article class="ad-col ad-fx d3"><span>01 / LASER DOPPLER FLOWMETRY</span><h3>Measures pulpal blood flow</h3>
   <ul class="ad-ul"><li>A laser beam of known wavelength passes through the crown.</li><li>Moving red blood cells shift its frequency.</li><li>Backscattered light reaches photocell sensors, indicating the number and velocity of RBCs.</li></ul>
   <p style="margin-top:12px"><b>Disadvantages:</b> expensive · impractical · affected by pulp and crown position · affected by drugs that influence blood flow.</p></article>
  <article class="ad-col ad-fx d4"><span>02 / PULSE OXIMETRY</span><h3>Measures oxygen saturation</h3>
   <ul class="ad-ul"><li>A photoelectric diode emits two wavelengths: red and infrared.</li><li>A photodetector receives the light.</li><li>The difference is compared to known oxygenation curves to give the pulpal blood oxygen level and pulse rate.</li></ul></article>
 </div>`},

{id:"special-tests",name:"Special tests",tone:"ad-paper ad-dense",fx:"fx-up",video:"",html:()=>`
 <div class="ad-ghost" aria-hidden="true">HARD</div>
 <div class="ad-label ad-fx">22 / Special tests · Difficult cases</div>
 <h2 class="ad-h ad-fx d2">When the answer <em>hides.</em></h2>
 <div class="ad-cols" style="--n:3">
  <article class="ad-col ad-fx d3"><span>01 / BITING TEST</span><h3>Occlusal pressure</h3><p>Pain on biting: apical abscess, apical periodontitis, cracked tooth, vertical crown and cuspal fractures. Bite on an orange wood stick, rubber disc, Tooth Slooth or wet cotton roll.</p></article>
  <article class="ad-col ad-fx d4"><span>02 / TRANSILLUMINATION</span><h3>Light through the tooth</h3><p>A strong light from the lingual side in a darkened room, examined from the labial. Detects cracks, internal resorption and proximal decay.</p></article>
  <article class="ad-col ad-fx d5"><span>03 / ANESTHESIA TEST</span><h3>Find the source</h3><p>Identifies the tooth with the inflamed pulp when its pain is referred to the opposite arch or a nearby tooth.</p></article>
  <article class="ad-col ad-fx d4"><span>04 / GUTTA-PERCHA TRACING</span><h3>Trace with a radiograph</h3><p>A gutta-percha point traced with a radiograph.</p></article>
  <article class="ad-col ad-fx d5"><span>05 / STAINING TEST</span><h3>Dye reveals the line</h3><p>Dye penetrates fracture lines, applied to the tooth or to the internal surfaces of a cavity preparation or access opening.</p></article>
  <article class="ad-col ad-fx d6"><span>06 / CAVITY TEST</span><h3>The last resort</h3><p>When other tests are indeterminate, a test cavity may be cut in a tooth believed to be pulpless.</p></article>
 </div>`},

{id:"conclusion",name:"Conclusion",tone:"ad-open",fx:"fx-shutter",video:"",html:()=>`
 <div class="ad-label ad-fx">23 / Conclusion</div>
 <h2 class="ad-h ad-fx d2" style="max-width:18ch;margin-left:auto;margin-right:auto">Knowledge. Experience. <em>Common sense.</em></h2>
 <p class="ad-lead ad-fx d3" style="margin-left:auto;margin-right:auto">An accurate diagnosis results only from the synthesis of scientific knowledge, clinical experience and common sense. It leads to proper treatment and the best patient care in every clinical situation.</p>
 <div class="ad-cta ad-fx d4">${s.from?`<button class="ad-btn ad-return" onclick="go('${s.ret}')">↩ APPLY IT · RETURN TO PATIENT</button>`:`<button class="ad-btn ad-return" onclick="go('patients')">▶ APPLY IT · ENTER THE CLINIC</button>`}<button class="ad-btn" onclick="adGo(0)">↺ FROM THE START</button></div>`}
];


function pad(n){return String(n).padStart(2,"0")}

window.goldPage=function(){
 const total=SCENES.length;
 const start=Math.max(0,Math.min(total-1,Number(s.goldSlide)||0));
 s.goldSlide=start;save();
 const ret=s.from?`<button class="ad-btn ad-return" onclick="go('${s.ret}')">↩ RETURN TO PATIENT</button>`:"";
 const scenes=SCENES.map((sc,i)=>`<section class="ad-scene ${sc.tone} ${sc.fx}" id="ad-${sc.id}" data-i="${i}" data-video="${sc.video}" aria-label="${sc.name}">${sc.html()}</section>`).join("");
 const jump=jumpBar();
 shell(`<main class="ad-deck${jump?" has-jump":""}" id="ad-deck">
  <header class="ad-mast"><button class="ad-brand" onclick="adGo(0)" title="First scene"><b>E</b><span>ENDO<small>GOLD / ATLAS</small></span></button>
   <div class="ad-mast-right"><button class="ad-btn ad-home" onclick="home()">⌂ HOME</button>${ret}<div class="ad-count-ring" id="ad-ring">${pad(start+1)}</div></div></header>
  ${jump}
  ${scenes}
  <footer class="ad-bar"><div class="ad-pos"><b id="ad-num">${pad(start+1)}</b><div>/ ${pad(total)}<span id="ad-name">${SCENES[start].name}</span></div></div>
   <div class="ad-progress"><i id="ad-prog"></i></div>
   <div class="ad-nav"><button class="ad-prev" id="ad-prev" onclick="adStep(-1)">← BACK</button><button class="ad-next" id="ad-next" onclick="adStep(1)">NEXT ↓</button></div></footer>
 </main>`,true);
 const deck=document.getElementById("ad-deck");
 const els=[...deck.querySelectorAll(".ad-scene")];
 deck.scrollTop=els[start].offsetTop;
 setActive(start,els);
 let t=0;
 deck.addEventListener("scroll",()=>{clearTimeout(t);t=setTimeout(()=>setActive(currentIndex(deck,els),els),70)},{passive:true});
};

/* the scene whose top has passed 45% of the viewport is the current one */
function currentIndex(deck,els){
 const y=deck.scrollTop+deck.clientHeight*.45;let i=0;
 els.forEach((el,k)=>{if(el.offsetTop<=y)i=k});
 return i;
}

function setActive(i,els){
 els=els||[...document.querySelectorAll(".ad-scene")];
 els.forEach((el,k)=>{el.classList.toggle("is-active",k===i);if(k===i)el.classList.add("was-seen")});
 const total=SCENES.length;
 const num=document.getElementById("ad-num"),ring=document.getElementById("ad-ring"),nm=document.getElementById("ad-name"),pr=document.getElementById("ad-prog"),prev=document.getElementById("ad-prev"),next=document.getElementById("ad-next");
 if(num)num.textContent=pad(i+1);if(ring)ring.textContent=pad(i+1);if(nm)nm.textContent=SCENES[i].name;
 if(pr)pr.style.width=((i+1)/total*100)+"%";
 if(prev)prev.disabled=i===0;
 if(next)next.textContent=i===total-1?"RESTART ↻":"NEXT ↓";
 if(i===target)target=null;
 if(s.goldSlide!==i){s.goldSlide=i;save()}
}

let target=null,targetTimer=0;
window.adGo=function(i){
 const deck=document.getElementById("ad-deck");if(!deck)return;
 const els=deck.querySelectorAll(".ad-scene");i=Math.max(0,Math.min(els.length-1,i));const t=els[i];
 target=i;clearTimeout(targetTimer);targetTimer=setTimeout(()=>{target=null},1500);
 if(!t)return;
 deck.scrollTo({top:t.offsetTop,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
 /* fallback: if smooth scrolling stalls (some browsers / background tabs), jump there */
 const want=i;setTimeout(()=>{if(target===want&&Math.abs(deck.scrollTop-t.offsetTop)>4){deck.scrollTop=t.offsetTop}},1100);
};
window.adStep=function(d){
 /* while a smooth scroll is still running, step from where it is heading, not where it started */
 const cur=target!==null?target:(Number(s.goldSlide)||0),total=SCENES.length;
 adGo(d>0&&cur>=total-1?0:cur+d);
};
/* Context link: opening Academic Mode from inside a case jumps to the scene for the student's current step.
   From the home page (or anywhere else) it resumes at the last scene, as before. */
const EXAM_TOOL_SCENE={"Visual":"visual","Percussion":"percussion-palpation","Palpation":"percussion-palpation","Cold Test":"thermal-response","EPT":"ept"};
function contextScene(){
 /* the Diagnosis Challenge is drawn over the exam page by interpret(), so detect it on screen */
 if(s.page==="exam"&&document.querySelector(".diagnosis-challenge"))return "thermal-response";
 switch(s.page){
  case "clinic":return "personal";
  case "history":return "present-illness";
  case "preexam":return "vital-signs"; /* "Before the Examination": start of the clinical examination */
  case "exam":return EXAM_TOOL_SCENE[s.tool]||"visual";
 }
 return null;
}
/* Stage link: each patient (stage) has a teaching topic. Opening Academic Mode from inside a case lands on
   the scene for the student's current step; buttons jump to the stage topic or back to the step. Approved mapping 2026-12-07. */
const STAGE_TOPIC={1:"thermal-response",2:"thermal-response",3:"percussion-palpation",4:"visual",5:"present-illness",6:"thermal-tests",7:"vitality",8:"special-tests",9:"present-illness",10:"thermal-tests"};
const sceneIndex=id=>SCENES.findIndex(sc=>sc.id===id);
const baseGold=window.gold;
window.gold=function(from){
 if(s.page==="gold")return baseGold(from); /* already open: keep the current links */
 const step=sceneIndex(contextScene());
 const caseId=(typeof activeCase==="function"&&activeCase())?activeCase().id:null;
 const stage=step>=0&&caseId?sceneIndex(STAGE_TOPIC[caseId]):-1;
 /* remembered for the jump buttons; cleared when Academic Mode is opened from outside a case */
 s.goldStage=stage>=0?{i:stage,caseId}:null;
 s.goldStep=step>=0?step:null;
 /* user's choice 2026-12-08: open on the current step first; the stage topic is one tap away */
 if(step>=0)s.goldSlide=step;else if(stage>=0)s.goldSlide=stage;
 return baseGold(from);
};
function jumpBar(){
 if(!s.from||!s.goldStage)return "";
 const st=s.goldStage,stepI=s.goldStep;
 const stageBtn=`<button class="ad-jump-btn ad-jump-stage" onclick="adGo(${st.i})" title="${SCENES[st.i].name}">★ PATIENT ${pad(st.caseId)} TOPIC<small>${SCENES[st.i].name}</small></button>`;
 const stepBtn=stepI!=null&&stepI!==st.i?`<button class="ad-jump-btn" onclick="adGo(${stepI})" title="${SCENES[stepI].name}">◎ YOUR CURRENT STEP<small>${SCENES[stepI].name}</small></button>`:"";
 return `<nav class="ad-jump" aria-label="Jump to">${stageBtn}${stepBtn}</nav>`;
}

document.addEventListener("keydown",e=>{
 if(s.page!=="gold"||!document.getElementById("ad-deck"))return;
 if(e.key==="ArrowRight"){e.preventDefault();adStep(1)}else if(e.key==="ArrowLeft"){e.preventDefault();adStep(-1)}
});
/* app.js renders before this file loads; re-render if Academic Mode was the saved page */
if(typeof s!=="undefined"&&s.page==="gold")goldPage();
})();
