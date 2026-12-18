import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import './style.css';

const constellations = [
  { id:'orion', name:'Orion', title:'The Hunter', hemi:'north', season:'Winter', stars:[['Betelgeuse',-2.05,1.05,1.18],['Bellatrix',-.45,1.03,.85],['Mintaka',-.95,.13,.55],['Alnilam',-.55,-.02,.82],['Alnitak',-.15,-.18,.62],['Saiph',.55,-1.18,.76],['Rigel',1.1,-1.12,1.18]], lines:[[0,1],[0,2],[1,4],[2,3],[3,4],[2,4],[4,5],[4,6],[5,6]], story:'Orion is easy to spot by the three bright stars in his belt. The red supergiant Betelgeuse marks his shoulder; blue-white Rigel shines at his foot.', fact:'Orion’s Belt points toward Sirius, the brightest star in the night sky, and toward Aldebaran in Taurus.' },
  { id:'ursa', name:'Ursa Major', title:'The Great Bear', hemi:'north', season:'All year', stars:[['Dubhe',-1.85,1.05,1.05],['Merak',-1.55,.18,.95],['Phecda',-.65,-.15,.82],['Megrez',-.55,.75,.72],['Alioth',.35,.78,1.0],['Mizar',1.25,.92,.92],['Alkaid',2.15,1.15,.88],['Tania Borealis',-.85,-1.1,.55],['Tania Australis',-.3,-1.55,.58],['Talitha',-1.7,-1.22,.52]], lines:[[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6],[2,7],[7,8],[8,9]], story:'The Big Dipper is the most recognizable part of Ursa Major. Follow the two stars at the edge of its bowl to find Polaris, the North Star.', fact:'Mizar, in the Big Dipper’s handle, has a naked-eye companion star called Alcor. Can you spot both?' },
  { id:'cassiopeia', name:'Cassiopeia', title:'The Queen', hemi:'north', season:'Autumn', stars:[['Schedar',-2.1,.65,1.05],['Caph',-1.1,1.15,.83],['Gamma Cas',-.15,.1,.95],['Ruchbah',.8,.9,.82],['Segin',1.9,.1,.78]], lines:[[0,1],[1,2],[2,3],[3,4]], story:'Five bright stars make Cassiopeia’s distinctive W. In the northern sky it circles Polaris opposite the Big Dipper.', fact:'Cassiopeia sits in a rich patch of the Milky Way, dotted with star clusters and nebulae.' },
  { id:'cygnus', name:'Cygnus', title:'The Swan', hemi:'north', season:'Summer', stars:[['Deneb',-.2,1.55,1.08],['Sadr',-.05,.45,.85],['Albireo',.05,-1.45,.9],['Gienah',-1.4,.35,.72],['Delta Cygni',1.25,.4,.68]], lines:[[0,1],[1,2],[1,3],[1,4]], story:'The Northern Cross is the bright cross-shaped center of Cygnus. Deneb marks its head and is one of the stars of the Summer Triangle.', fact:'Deneb is so luminous that it remains bright despite being roughly 2,600 light-years away.' },
  { id:'scorpius', name:'Scorpius', title:'The Scorpion', hemi:'south', season:'Summer', stars:[['Graffias',-1.7,1.1,.65],['Dschubba',-1.2,.78,.72],['Acrab',-.85,.48,.55],['Antares',-.2,.15,1.2],['Tau Sco',.55,-.25,.68],['Epsilon Sco',1.05,-.55,.72],['Shaula',1.85,-1.15,.95],['Lesath',1.65,-1.45,.68],['Sargas',.95,-1.42,.8]], lines:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,8],[8,7],[7,6]], story:'Scorpius curls across the southern sky. Its bright reddish heart is Antares, whose name means “rival of Mars.”', fact:'Scorpius is especially striking from the Southern Hemisphere, where its curved tail arches high overhead.' },
  { id:'crux', name:'Crux', title:'The Southern Cross', hemi:'south', season:'Autumn', stars:[['Acrux',-.5,-1.25,1.08],['Gacrux',-.2,1.05,.96],['Mimosa',-.95,.15,.9],['Imai',.65,-.02,.7],['Ginan',.15,-.8,.55]], lines:[[1,0],[2,3]], story:'The Southern Cross is compact but bright. Its long axis points roughly toward the south celestial pole.', fact:'Crux is the smallest of the 88 official constellations, but one of the most recognizable.' }
];

const planets = [
  { name:'Sun', type:'Our star', radius:1.05, orbit:0, color:0xffc66b, period:0, fact:'The Sun holds more than 99% of the mass in our solar system. Its light takes about eight minutes to reach Earth.' },
  { name:'Mercury', type:'Terrestrial planet', radius:.17, orbit:1.65, color:0xaaa9ad, period:4.2, fact:'Mercury is the smallest planet and the closest to the Sun. A year there lasts just 88 Earth days.' },
  { name:'Venus', type:'Terrestrial planet', radius:.25, orbit:2.35, color:0xe8bb83, period:6.6, fact:'Venus is the hottest planet, with thick clouds that trap heat in an intense greenhouse effect.' },
  { name:'Earth', type:'Terrestrial planet', radius:.27, orbit:3.15, color:0x71c6e8, period:9.4, fact:'Earth is the only world we know of with life on its surface—and the only one with liquid oceans covering most of it.' },
  { name:'Mars', type:'Terrestrial planet', radius:.21, orbit:4.05, color:0xe17c63, period:14.3, fact:'Mars has the tallest volcano we know of: Olympus Mons, almost three times the height of Everest.' },
  { name:'Jupiter', type:'Gas giant', radius:.61, orbit:5.35, color:0xe7bd91, period:25, fact:'Jupiter is the largest planet. Its Great Red Spot is a storm that has raged for centuries.' },
  { name:'Saturn', type:'Gas giant', radius:.52, orbit:6.85, color:0xe9d29e, period:34, fact:'Saturn’s rings are made mostly of ice and rock. They are wide, but astonishingly thin.' },
  { name:'Uranus', type:'Ice giant', radius:.37, orbit:8.3, color:0x91d9dc, period:46, fact:'Uranus rotates almost on its side, giving it some of the most extreme seasons in the solar system.' },
  { name:'Neptune', type:'Ice giant', radius:.36, orbit:9.75, color:0x5c87e8, period:60, fact:'Neptune has supersonic winds and takes about 165 Earth years to orbit the Sun.' }
];

const facts = [
  'Constellations are patterns we see from Earth. Their stars can be hundreds of light-years apart.',
  'The International Astronomical Union recognizes 88 constellations that cover the whole sky.',
  'The stars in a constellation only look close together from our point of view. Space has a third dimension, too.',
  'Polaris is not the brightest star. It is useful because it lies close to the north celestial pole.'
];

const $ = (s) => document.querySelector(s);
const canvas = $('#skyCanvas');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x080d18);
const camera = new THREE.PerspectiveCamera(48, 1, .1, 120);
camera.position.set(0, 0, 13);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.25;
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = .055;
controls.enablePan = true;
controls.minDistance = 5;
controls.maxDistance = 24;
controls.minPolarAngle = Math.PI / 2;
controls.maxPolarAngle = Math.PI / 2;
controls.rotateSpeed = -.42;
controls.zoomSpeed = .8;
controls.panSpeed = .72;

const ambient = new THREE.AmbientLight(0x657294, 1.25); scene.add(ambient);
const sunLight = new THREE.PointLight(0xffd79b, 190, 60, 1.5); sunLight.position.set(0, 0, 0); scene.add(sunLight);
const starfield = new THREE.Group(); scene.add(starfield);
let seed = 19237;
function random(){ seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
for (let i=0;i<900;i++) {
  const v = new THREE.Vector3(random()*30-15, random()*18-9, -8-random()*30);
  const star = new THREE.Mesh(new THREE.SphereGeometry(.012+random()*.02, 5, 5), new THREE.MeshBasicMaterial({color: i%17===0?0x91b9ff:0xffffff, transparent:true, opacity:.22+random()*.58}));
  star.position.copy(v); starfield.add(star);
}

const skyGroup = new THREE.Group(); scene.add(skyGroup);
const solarGroup = new THREE.Group(); scene.add(solarGroup);
const labelNodes = new Map();
const brightStarShape = new THREE.Shape();
brightStarShape.moveTo(0, 1); brightStarShape.lineTo(.12, .12); brightStarShape.lineTo(1, 0); brightStarShape.lineTo(.12, -.12); brightStarShape.lineTo(0, -1); brightStarShape.lineTo(-.12, -.12); brightStarShape.lineTo(-1, 0); brightStarShape.lineTo(-.12, .12); brightStarShape.closePath();
const brightStarGeometry = new THREE.ShapeGeometry(brightStarShape);
let mode = 'sky'; let selectedConstellation = 'orion'; let selectedPlanet = 'Earth'; let filter = 'all'; let showConnections = false; let challenge = false; let challengeTarget = 'orion'; let lessonStep = 0; let factIndex = 0; let toastTimer; let compactLayout=false;
const lessonStages=[
  {name:'Connect',caption:'See the full pattern and learn its brightest stars.'},
  {name:'Trace',caption:'Follow the fading lines, then try to picture the shape.'},
  {name:'Stars',caption:'The lines are gone. Use the star names to remember the pattern.'},
  {name:'Night sky',caption:'Now find the pattern among many more stars—no labels or lines.'}
];
const raycaster = new THREE.Raycaster(); const pointer = new THREE.Vector2(); const clickable = [];
let pointerStart=null;

function makeLabel(text, color='white', small=false){
  const el=document.createElement('div'); el.className=`scene-label${small?' label-small':''}`; el.innerHTML=`<i style="--label-color:${color}"></i><span>${text}</span>`; $('#labelsLayer').append(el); return el;
}
function addSky(){
  skyGroup.clear(); clickable.length=0; labelNodes.clear();$('#labelsLayer').replaceChildren();
  const chartOffsets={orion:[-4.9,.65],ursa:[-2.5,2.25],cassiopeia:[1.55,2.35],cygnus:[5.0,.55],scorpius:[4.05,-1.85],crux:[-1.8,-2.4]};
  const aspect=canvas.clientHeight>0?canvas.clientWidth/canvas.clientHeight:window.innerWidth/window.innerHeight;
  const compact=aspect<1.1;compactLayout=compact;
  const compactOffsets=[[-1.75,3.45],[1.75,3.45],[-1.75,0],[1.75,0],[-1.75,-3.45],[1.75,-3.45]];
  // A denser star field is revealed at each learning step; instancing keeps it light on phones.
  let s=8765; const rnd=()=>{s=(s*48271)%2147483647;return(s-1)/2147483646;};
  const fieldCounts=[90,180,330,560], fieldCount=fieldCounts[lessonStep]||90;
  const guideStars=new THREE.InstancedMesh(new THREE.CircleGeometry(1,7),new THREE.MeshBasicMaterial({color:0xa9bddf,transparent:true,opacity:[.18,.22,.3,.4][lessonStep]||.18,depthWrite:false}),fieldCount);
  const starDummy=new THREE.Object3D();
  for(let i=0;i<fieldCount;i++){
    starDummy.position.set((rnd()-.5)*22,(rnd()-.5)*12,-.35);
    starDummy.scale.setScalar(.012+rnd()*.025);
    starDummy.updateMatrix(); guideStars.setMatrixAt(i,starDummy.matrix);
    const tint=rnd()>.91?new THREE.Color(0x8cb9ff):new THREE.Color(0xdbe6ff); guideStars.setColorAt(i,tint);
  }
  guideStars.instanceMatrix.needsUpdate=true; if(guideStars.instanceColor)guideStars.instanceColor.needsUpdate=true; skyGroup.add(guideStars);
  for(const [ci,c] of constellations.entries()){
    const offset=compact?compactOffsets[ci]:(chartOffsets[c.id]||[0,0]);
    const localScale=compact ? .52 : 1;
    const positions=c.stars.map((s)=>new THREE.Vector3(s[1]*1.28*localScale+offset[0],s[2]*1.28*localScale+offset[1],0));
    const lines=[];for(const [a,b] of c.lines)lines.push(positions[a],positions[b]);
    const geometry=new THREE.BufferGeometry().setFromPoints(lines);
    const line=new THREE.LineSegments(geometry,new THREE.LineBasicMaterial({color:c.id===selectedConstellation?0x8ad9ff:0x7890b5,transparent:true,opacity:lessonStep===1?.27:.62}));
    line.userData.constellation=c.id;line.visible=!challenge&&c.id===selectedConstellation&&lessonStep<2;skyGroup.add(line);
    c.stars.forEach((s,i)=>{
      const size=.055+Math.max(0,s[3]-.5)*.058;
      const redStar=['Betelgeuse','Antares'].includes(s[0]);
      const blueStar=['Rigel','Bellatrix','Mintaka','Alnitak','Saiph','Deneb','Mimosa','Acrux'].includes(s[0]);
      const star=new THREE.Mesh(s[3]>=1?brightStarGeometry:new THREE.CircleGeometry(size,18),new THREE.MeshBasicMaterial({color:redStar?0xffad84:blueStar?0xc9e5ff:0xf4f2e9,transparent:true,opacity:.95}));
      if(s[3]>=1)star.scale.setScalar(size);
      star.position.copy(positions[i]);star.userData={kind:'star',constellation:c.id,name:s[0]};skyGroup.add(star);clickable.push(star);
      const glow=new THREE.Mesh(new THREE.CircleGeometry(size*2.5,18),new THREE.MeshBasicMaterial({color:0x9bc9ff,transparent:true,opacity:.12,depthWrite:false}));glow.position.copy(positions[i]);glow.position.z=-.015;skyGroup.add(glow);
      if(c.id===selectedConstellation&&!compact&&!challenge&&lessonStep<3)labelNodes.set(star,makeLabel(s[0],'#9ce2ff',true));
    });
    const center=positions.reduce((a,b)=>a.add(b),new THREE.Vector3()).multiplyScalar(1/positions.length);
    const anchor=new THREE.Object3D();anchor.position.copy(center);anchor.userData={kind:'constellation',constellation:c.id};skyGroup.add(anchor);clickable.push(anchor);
    if(!challenge&&lessonStep<3){const name=makeLabel(c.name.toUpperCase(),c.id===selectedConstellation?'#9ce2ff':'#becbe0');labelNodes.set(anchor,name);}
  }
}

const planetMeshes=new Map(); const planetLabels=new Map();
function addSolar(){
  solarGroup.clear();clickable.length=0;planetMeshes.clear();labelNodes.clear();$('#labelsLayer').replaceChildren();
  for(let i=1;i<planets.length;i++){
    const d=planets[i];const orbit=new THREE.Mesh(new THREE.RingGeometry(d.orbit-.006,d.orbit+.006,160),new THREE.MeshBasicMaterial({color:0x9aa9c2,transparent:true,opacity:.2,side:THREE.DoubleSide}));solarGroup.add(orbit);
  }
  const sun=new THREE.Mesh(new THREE.SphereGeometry(planets[0].radius,40,32),new THREE.MeshBasicMaterial({color:planets[0].color}));sun.position.set(0,0,0);sun.userData={kind:'planet',name:'Sun'};solarGroup.add(sun);clickable.push(sun);planetMeshes.set('Sun',sun);
  const halo=new THREE.Mesh(new THREE.SphereGeometry(1.38,32,24),new THREE.MeshBasicMaterial({color:0xffbd62,transparent:true,opacity:.09}));solarGroup.add(halo);
  for(let i=1;i<planets.length;i++){
    const d=planets[i], pivot=new THREE.Group();pivot.rotation.z=Math.random()*Math.PI*2;solarGroup.add(pivot);
    const mesh=new THREE.Mesh(new THREE.SphereGeometry(d.radius,28,22),new THREE.MeshStandardMaterial({color:d.color,roughness:.75,metalness:.02,emissive:d.color,emissiveIntensity:.06}));mesh.position.set(d.orbit,0,0);mesh.userData={kind:'planet',name:d.name};pivot.add(mesh);planetMeshes.set(d.name,mesh);clickable.push(mesh);
    if(d.name==='Saturn'){
      const rings=new THREE.Mesh(new THREE.RingGeometry(d.radius*1.3,d.radius*2.05,48),new THREE.MeshBasicMaterial({color:0xd9c39d,transparent:true,opacity:.56,side:THREE.DoubleSide}));rings.rotation.x=-.35;rings.position.copy(mesh.position);pivot.add(rings);
    }
  }
  for(const d of planets){const mesh=planetMeshes.get(d.name);if(mesh)labelNodes.set(mesh,makeLabel(d.name,d.name==='Earth'?'#8edcff':'#d8def0'));}
}

function projectLabels(){
  for(const [obj,el] of labelNodes){
    const world=new THREE.Vector3();obj.getWorldPosition(world);world.project(camera);
    const x=(world.x*.5+.5)*canvas.clientWidth,y=(-world.y*.5+.5)*canvas.clientHeight;
    const visible=world.z<1&&x>-60&&x<canvas.clientWidth+60&&y>-30&&y<canvas.clientHeight+30;
    el.style.display=visible?'flex':'none';el.style.transform=`translate(-50%,-50%) translate(${x}px,${y}px)`;
  }
}
function showToast(text){const el=$('#toast');el.textContent=text;el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),2400);}
function activeC(){return constellations.find(c=>c.id===selectedConstellation)||constellations[0];}
function activeP(){return planets.find(p=>p.name===selectedPlanet)||planets[2];}
function setLessonStep(step){lessonStep=Math.max(0,Math.min(lessonStages.length-1,step));challenge=false;document.querySelectorAll('.lesson-step').forEach(button=>{const selected=Number(button.dataset.step)===lessonStep;button.classList.toggle('selected',selected);button.setAttribute('aria-pressed',String(selected));});$('#lessonStepCount').textContent=`${lessonStep+1} / ${lessonStages.length}`;$('#lessonCaption').textContent=lessonStages[lessonStep].caption;addSky();updateContent();}

function renderList(){
  const list=$('#itemList');list.innerHTML='';const rows=mode==='sky'?constellations.filter(c=>filter==='all'||c.hemi===filter):planets;
  $('#countPill').textContent=String(rows.length).padStart(2,'0');
  rows.forEach((item,index)=>{
    const id=mode==='sky'?item.id:item.name;const selected=id===(mode==='sky'?selectedConstellation:selectedPlanet);
    const row=document.createElement('button');row.className=`item-row${selected?' selected':''}`;row.setAttribute('role','option');row.setAttribute('aria-selected',String(selected));
    row.innerHTML=mode==='sky'?`<span class="item-number">0${index+1}</span><span class="item-glyph">${index===0?'⌁':index===1?'✣':index===2?'⌘':'✦'}</span><span class="item-name">${item.name}<small>${item.title} · ${item.season}</small></span><span class="item-arrow">↗</span>`:`<span class="planet-swatch" style="--planet:${new THREE.Color(item.color).getStyle()}"></span><span class="item-name">${item.name}<small>${item.type}</small></span><span class="item-arrow">↗</span>`;
    row.addEventListener('click',()=>{
      if(mode==='sky'){selectedConstellation=item.id;showConnections=true;if(challenge&&item.id===challengeTarget){challenge=false;showToast(`Well spotted — that was ${item.name}!`);}else if(challenge&&item.id!==challengeTarget)showToast('Not quite—look for the pattern in the sky.');else lessonStep=0;addSky();renderList();updateContent();}
      else{selectedPlanet=item.name;renderList();updateContent();highlightPlanet();}
      $('#skyMenu').classList.remove('open');$('#skyMenuButton').setAttribute('aria-expanded','false');
    });list.append(row);
  });
  $('#skyMenuName').textContent=mode==='sky'?(constellations.find(c=>c.id===selectedConstellation)?.name||'Choose a pattern'):selectedPlanet;
}
function highlightPlanet(){for(const [name,mesh] of planetMeshes){const target=name===selectedPlanet?1.16:1;mesh.scale.setScalar(target);}}
function updateContent(){
  const sky=mode==='sky';const c=activeC(),p=activeP();
  $('#eyebrowText').textContent=sky?'A FIELD GUIDE TO THE NIGHT SKY':'A NEIGHBORHOOD FIELD GUIDE';
  $('#pageTitle').innerHTML=sky?'The sky is full<br class="desktop-break" /> of <em>stories.</em>':'A whole world<br class="desktop-break" /> in <em>motion.</em>';
  $('#pageDescription').textContent=sky?'Connect the stars. Learn the patterns. Find your way around the night sky, one constellation at a time.':'Meet our neighboring planets and the star at the center of it all. Sizes and distances are compressed to fit the view.';
  $('#missionKicker').textContent=sky?(challenge?'YOUR CHALLENGE':'TONIGHT’S CHALLENGE'):'A QUICK QUESTION';
  $('#missionTitle').textContent=sky?(challenge?`Find ${constellations.find(x=>x.id===challengeTarget)?.title}`:`Can you find ${c.name}?`):`Which planet is ${p.name}?`;
  $('#viewLabel').textContent=sky?'CELESTIAL CHART':'THE NEIGHBORHOOD';$('#viewSubtitle').textContent=sky?'NORTHERN HEMISPHERE':'NOT TO SCALE';
  $('#footerHint').textContent=sky?'6 CONSTELLATIONS IN VIEW':'8 PLANETS · 1 STAR';$('#scaleNote').textContent=sky?'SCHEMATIC STAR POSITIONS':'SIZES & DISTANCES COMPRESSED';
  $('#panelKicker').textContent=sky?'LEARN THE SKY':'OUR SOLAR SYSTEM';$('#panelTitle').textContent=sky?'Constellations':'Planets & Sun';
  $('#panelIntro').textContent=sky?(challenge?`Find the outline of ${constellations.find(x=>x.id===challengeTarget)?.title}. Pick its constellation name to check your answer.`:c.story):'Pick a world to see what makes it special. Drag to change your vantage point; zoom in for a closer look.';
  $('#filterRow').style.display=sky?'flex':'none';$('#lessonSteps').style.display=sky?'block':'none';$('#factLabel').textContent=sky?'DID YOU KNOW':'A LITTLE CONTEXT';$('#factText').textContent=sky?facts[factIndex%facts.length]:p.fact;
  $('#sceneCaption').innerHTML=sky?'<span class="caption-dot"></span> STARS ARE SHOWN AS THEY APPEAR FROM EARTH':'<span class="caption-dot"></span> THE PLANETS MOVE AROUND THE SUN';
  $('#compass').style.display=sky?'flex':'none';$('#canvasHint').innerHTML=sky?'<span>↔</span> DRAG TO EXPLORE <span class="hint-divider">·</span> SCROLL TO ZOOM':'<span>↔</span> DRAG TO ORBIT <span class="hint-divider">·</span> SCROLL TO ZOOM';
  $('#missionAction').setAttribute('aria-label',sky?'Start a new constellation challenge':'Select a planet');
  $('#missionCard').classList.toggle('challenge-active',challenge);renderList();
}
function setMode(next){if(mode===next)return;mode=next;showConnections=false;challenge=false;$('#sceneWrap').classList.toggle('solar-mode',mode==='system');document.querySelectorAll('.mode-button').forEach(b=>b.classList.toggle('active',b.dataset.mode===mode));
  camera.position.set(0,0,mode==='sky'?13:20);controls.target.set(0,0,0);controls.minDistance=mode==='sky'?5:11;controls.maxDistance=mode==='sky'?24:38;controls.enableRotate=mode==='system';controls.minPolarAngle=mode==='sky'?Math.PI/2:.18;controls.maxPolarAngle=mode==='sky'?Math.PI/2:Math.PI-.18;
  controls.mouseButtons.LEFT=mode==='sky'?THREE.MOUSE.PAN:THREE.MOUSE.ROTATE;controls.touches.ONE=mode==='sky'?THREE.TOUCH.PAN:THREE.TOUCH.ROTATE;
  if(mode==='sky')addSky();else addSolar();updateContent();
}

document.querySelectorAll('.mode-button').forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.mode)));
$('#skyMenuButton').addEventListener('click',()=>{const open=$('#skyMenu').classList.toggle('open');$('#skyMenuButton').setAttribute('aria-expanded',String(open));});
document.querySelectorAll('.filter-chip').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;document.querySelectorAll('.filter-chip').forEach(x=>x.classList.toggle('selected',x===b));renderList();}));
document.querySelectorAll('.lesson-step').forEach(button=>button.addEventListener('click',()=>setLessonStep(Number(button.dataset.step))));
$('#missionAction').addEventListener('click',()=>{
  if(mode==='sky'){
    const choices=constellations.filter(c=>c.id!==selectedConstellation);const target=choices[Math.floor(Math.random()*choices.length)];challengeTarget=target.id;challenge=true;showConnections=false;selectedConstellation='';addSky();updateContent();showToast('Look carefully, then choose its name from the list.');
  }else{selectedPlanet=planets[(planets.findIndex(x=>x.name===selectedPlanet)+1)%planets.length].name;updateContent();highlightPlanet();}
});
$('#zoomIn').addEventListener('click',()=>{camera.position.multiplyScalar(.82);controls.update();});$('#zoomOut').addEventListener('click',()=>{camera.position.multiplyScalar(1.22);controls.update();});
$('#resetView').addEventListener('click',()=>{camera.position.set(0,0,mode==='sky'?13:20);controls.target.set(0,0,0);controls.update();});
$('#prevFact').addEventListener('click',()=>{factIndex=(factIndex+facts.length-1)%facts.length;updateContent();});$('#nextFact').addEventListener('click',()=>{factIndex++;updateContent();});
$('#fullscreenButton').addEventListener('click',async()=>{try{if(!document.fullscreenElement)await $('#sceneWrap').requestFullscreen();else await document.exitFullscreen();}catch{showToast('Full screen is not available in this browser.');}});
const dialog=$('#aboutDialog');$('#aboutButton').addEventListener('click',()=>dialog.showModal());$('#closeDialog').addEventListener('click',()=>dialog.close());$('#dialogDone').addEventListener('click',()=>dialog.close());
canvas.addEventListener('pointerdown',(event)=>{pointerStart={x:event.clientX,y:event.clientY};});
canvas.addEventListener('pointerup',(event)=>{
  const dragged=pointerStart&&Math.hypot(event.clientX-pointerStart.x,event.clientY-pointerStart.y)>8;pointerStart=null;
  if(event.button!==0||dragged)return;const rect=canvas.getBoundingClientRect();pointer.x=((event.clientX-rect.left)/rect.width)*2-1;pointer.y=-((event.clientY-rect.top)/rect.height)*2+1;raycaster.setFromCamera(pointer,camera);
  const hit=raycaster.intersectObjects(clickable,false)[0];if(!hit)return;const data=hit.object.userData;
  if(mode==='sky'&&data.constellation){selectedConstellation=data.constellation;showConnections=true;addSky();renderList();updateContent();if(data.kind==='star')showToast(`${data.name} is part of ${constellations.find(c=>c.id===data.constellation)?.name}.`);}
  else if(mode==='system'&&data.name){selectedPlanet=data.name;renderList();updateContent();highlightPlanet();}
});
function resize(){const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();const compact=w/h<1.1;if(mode==='sky'&&compact!==compactLayout)addSky();}
new ResizeObserver(resize).observe($('#sceneWrap'));window.addEventListener('resize',resize);
addSky();updateContent();resize();
const timer=new THREE.Timer();
function animate(timestamp){timer.update(timestamp);const t=timer.getElapsed();controls.update();if(mode==='system'){planetMeshes.forEach((mesh,name)=>{const d=planets.find(p=>p.name===name);if(d?.orbit){const angle=t/d.period;mesh.position.x=d.orbit*Math.cos(angle);mesh.position.y=d.orbit*Math.sin(angle);if(name==='Saturn'){const ring=mesh.parent.children.find(x=>x.geometry?.type==='RingGeometry');if(ring)ring.position.copy(mesh.position);}}});}projectLabels();renderer.render(scene,camera);requestAnimationFrame(animate);}
animate();
