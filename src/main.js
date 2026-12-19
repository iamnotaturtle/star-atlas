import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import earthSurfaceUrl from './assets/earth-atmos-2048.jpg';
import earthCloudsUrl from './assets/earth-clouds-1024.png';
import earthLightsUrl from './assets/earth-lights-2048.png';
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

const $ = (s) => document.querySelector(s);
const canvas = $('#skyCanvas');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x080d18);
const camera = new THREE.PerspectiveCamera(48, 1, .1, 120);
camera.position.set(0, 0, 13);camera.far=320;camera.updateProjectionMatrix();
camera.rotation.order = 'YXZ';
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

const ambient = new THREE.AmbientLight(0x52627b, .25); scene.add(ambient);
const sunLight = new THREE.PointLight(0xffdfb1, 70, 70, 1.35); sunLight.position.set(0, 0, 0); scene.add(sunLight);
const starCount = 5200;
const starPositions = new Float32Array(starCount * 3);
const starColors = new Float32Array(starCount * 3);
const starSizes = new Float32Array(starCount);
let seed = 19237;
function random(){ seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
for (let i=0;i<starCount;i++) {
  starPositions[i*3]=random()*150-75; starPositions[i*3+1]=random()*110-55; starPositions[i*3+2]=-12-random()*240;
  const tint=random(); const color=tint>.88?new THREE.Color(0xb6d3ff):tint<.12?new THREE.Color(0xffe4c5):new THREE.Color(0xf0f3ff);
  starColors[i*3]=color.r; starColors[i*3+1]=color.g; starColors[i*3+2]=color.b; starSizes[i]=.55+random()*1.6;
}
const starfieldGeometry=new THREE.BufferGeometry();
starfieldGeometry.setAttribute('position',new THREE.BufferAttribute(starPositions,3));
starfieldGeometry.setAttribute('color',new THREE.BufferAttribute(starColors,3));
starfieldGeometry.setAttribute('aSize',new THREE.BufferAttribute(starSizes,1));
const starfieldMaterial=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexColors:true,uniforms:{uPixelScale:{value:46},uBrightness:{value:1}},vertexShader:`attribute float aSize; uniform float uPixelScale; varying vec3 vColor; void main(){vColor=color;vec4 viewPosition=modelViewMatrix*vec4(position,1.0);gl_Position=projectionMatrix*viewPosition;gl_PointSize=clamp(aSize*uPixelScale/max(1.0,-viewPosition.z),0.75,6.0);}`,fragmentShader:`uniform float uBrightness; varying vec3 vColor; void main(){float r=length(gl_PointCoord-vec2(.5));float alpha=1.0-smoothstep(.12,.5,r);float core=1.0-smoothstep(0.0,.18,r);gl_FragColor=vec4(vColor,alpha*(.52+core*.48)*uBrightness);}`});
const starfield=new THREE.Points(starfieldGeometry,starfieldMaterial);scene.add(starfield);starfield.frustumCulled=false;

const skyGroup = new THREE.Group(); scene.add(skyGroup);
const solarGroup = new THREE.Group(); scene.add(solarGroup);
solarGroup.visible=false;
const labelNodes = new Map();
const starFlareCanvas=document.createElement('canvas');starFlareCanvas.width=starFlareCanvas.height=64;
const starFlareContext=starFlareCanvas.getContext('2d');const starFlareGradient=starFlareContext.createRadialGradient(32,32,0,32,32,32);
starFlareGradient.addColorStop(0,'rgba(255,255,255,1)');starFlareGradient.addColorStop(.12,'rgba(255,255,255,.95)');starFlareGradient.addColorStop(.34,'rgba(225,238,255,.35)');starFlareGradient.addColorStop(1,'rgba(175,205,255,0)');starFlareContext.fillStyle=starFlareGradient;starFlareContext.fillRect(0,0,64,64);
const starFlareTexture=new THREE.CanvasTexture(starFlareCanvas);
let mode = 'sky'; let selectedConstellation = 'orion'; let selectedPlanet = 'Earth'; let filter = 'all'; let lessonStep = 0; let toastTimer; let compactLayout=false; let flightMode=false; let flightOwnsFullscreen=false;
const lessonStages=[
  {name:'Connect',caption:'See the full pattern and learn its brightest stars.'},
  {name:'Trace',caption:'Follow the fading lines, then try to picture the shape.'},
  {name:'Stars',caption:'The lines are gone. Use the star names to remember the pattern.'},
  {name:'Night sky',caption:'Now find the pattern among many more stars—no labels or lines.'}
];
const raycaster = new THREE.Raycaster(); const pointer = new THREE.Vector2(); const clickable = [];
let pointerStart=null;
const flightKeyboard=new Set();
const flightStick=new THREE.Vector2();
const flightVelocity=new THREE.Vector3();
const flightConstellationStars=[];
const constellationAnchors=new Map();
const discoveredConstellations=new Set();
let flightRoute=null;
let flightFollow=null;
let flightLookTarget=new THREE.Vector3();
let flightNearbyConstellation=null;
let surfaceMode=null;
let nearbyLandingPlanet=null;
let landingCooldownPlanet=null;
const chartOffsets={orion:[-4.9,.65],ursa:[-2.5,2.25],cassiopeia:[1.55,2.35],cygnus:[5.0,.55],scorpius:[4.05,-1.85],crux:[-1.8,-2.4]};

function makeLabel(text, color='white', small=false){
  const el=document.createElement('div'); el.className=`scene-label${small?' label-small':''}`; el.innerHTML=`<i style="--label-color:${color}"></i><span>${text}</span>`; $('#labelsLayer').append(el); return el;
}
function addSky(){
  skyGroup.clear(); clickable.length=0; labelNodes.clear();flightConstellationStars.length=0;constellationAnchors.clear();$('#labelsLayer').replaceChildren();
  const aspect=canvas.clientHeight>0?canvas.clientWidth/canvas.clientHeight:window.innerWidth/window.innerHeight;
  const compact=aspect<1.1;compactLayout=compact;
  const markerScale=Math.min(1,468/Math.max(1,canvas.clientHeight));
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
    line.userData.constellationLines=true;line.userData.defaultVisible=c.id===selectedConstellation&&lessonStep<2;line.visible=line.userData.defaultVisible&&!flightMode;skyGroup.add(line);
    c.stars.forEach((s,i)=>{
      const size=(.055+Math.max(0,s[3]-.5)*.058)*markerScale;
      const redStar=['Betelgeuse','Antares'].includes(s[0]);
      const blueStar=['Rigel','Bellatrix','Mintaka','Alnitak','Saiph','Deneb','Mimosa','Acrux'].includes(s[0]);
      const star=new THREE.Sprite(new THREE.SpriteMaterial({map:starFlareTexture,color:redStar?0xffc3a3:blueStar?0xc9e5ff:0xf4f2e9,transparent:true,opacity:.95,depthWrite:false,blending:THREE.AdditiveBlending}));
      star.scale.setScalar(size*(s[3]>=1?1.7:1.2));
      star.position.copy(positions[i]);star.userData={kind:'star',constellation:c.id,name:s[0]};skyGroup.add(star);clickable.push(star);
      const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:starFlareTexture,color:redStar?0xff9e6a:blueStar?0x79b9ff:0xb9d5ff,transparent:true,opacity:.12,depthWrite:false,blending:THREE.AdditiveBlending}));glow.scale.setScalar(size*4.5);glow.position.copy(positions[i]);glow.position.z=-.015;skyGroup.add(glow);
      flightConstellationStars.push({id:c.id,star,glow,size,baseGlow:size*4.5});
      if(c.id===selectedConstellation&&!compact&&lessonStep<3)labelNodes.set(star,makeLabel(s[0],'#9ce2ff',true));
    });
    const center=positions.reduce((a,b)=>a.add(b),new THREE.Vector3()).multiplyScalar(1/positions.length);
    const anchor=new THREE.Object3D();anchor.position.copy(center);anchor.userData={kind:'constellation',constellation:c.id};skyGroup.add(anchor);clickable.push(anchor);
    constellationAnchors.set(c.id,center.clone());
    if(lessonStep<3){const name=makeLabel(c.name.toUpperCase(),c.id===selectedConstellation?'#9ce2ff':'#becbe0');labelNodes.set(anchor,name);}
  }
}

const planetMeshes=new Map(); const planetLabels=new Map();
const earthSurfaceTexture=new THREE.TextureLoader().load(earthSurfaceUrl);earthSurfaceTexture.colorSpace=THREE.SRGBColorSpace;earthSurfaceTexture.wrapS=THREE.RepeatWrapping;earthSurfaceTexture.anisotropy=renderer.capabilities.getMaxAnisotropy();
const earthCloudTexture=new THREE.TextureLoader().load(earthCloudsUrl);earthCloudTexture.colorSpace=THREE.SRGBColorSpace;earthCloudTexture.wrapS=THREE.RepeatWrapping;earthCloudTexture.anisotropy=renderer.capabilities.getMaxAnisotropy();
const earthLightsTexture=new THREE.TextureLoader().load(earthLightsUrl);earthLightsTexture.colorSpace=THREE.SRGBColorSpace;earthLightsTexture.wrapS=THREE.RepeatWrapping;earthLightsTexture.anisotropy=renderer.capabilities.getMaxAnisotropy();
function makeSurfaceTexture(planet){
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=256;
  const ctx=canvas.getContext('2d');const image=ctx.createImageData(canvas.width,canvas.height);const base=new THREE.Color(planet.color);let salt=planet.name.length*137;
  const hash=(x,y)=>{const v=Math.sin(x*127.1+y*311.7+salt)*43758.5453;return v-Math.floor(v);};
  const fade=v=>v*v*(3-2*v);
  const noise=(x,y,cell)=>{const nx=Math.max(1,Math.ceil(canvas.width/cell)),gx=x/cell,gy=y/cell,ix=Math.floor(gx),iy=Math.floor(gy),fx=fade(gx-ix),fy=fade(gy-iy),x0=((ix%nx)+nx)%nx,x1=(x0+1)%nx,y0=Math.max(0,iy),y1=y0+1,a=hash(x0,y0),b=hash(x1,y0),c=hash(x0,y1),d=hash(x1,y1);return(a+(b-a)*fx)*(1-fy)+(c+(d-c)*fx)*fy;};
  const ocean=new THREE.Color(0x123a61),shallow=new THREE.Color(0x286b85),lowland=new THREE.Color(0x346c46),forest=new THREE.Color(0x254f36),desert=new THREE.Color(0x9a835a),ice=new THREE.Color(0xc9d9dc);
  for(let y=0;y<canvas.height;y++)for(let x=0;x<canvas.width;x++){
    const i=(y*canvas.width+x)*4,n1=noise(x,y,112),n2=noise(x,y,38),n3=noise(x,y,12),grain=(hash(x>>2,y>>2)-.5)*.12;
    const band=Math.sin(y*.075+Math.sin(x*.018+n2)*.8+n1*.8)+.32*Math.sin(y*.19+Math.sin(x*.011)*.55);
    let r=base.r,g=base.g,b=base.b,shade=grain;
    if(planet.name==='Earth'){
      const land=n1*.56+n2*.29+n3*.15,coast=Math.max(0,Math.min(1,(land-.485)/.055)),elevation=n2*.6+n3*.4,cloud=noise(x+31,y+17,34)*.66+noise(x+13,y+7,13)*.34;
      const sea=land<.49?ocean:shallow,landColor=elevation>.66?desert:land>.66?forest:lowland;
      r=sea.r*(1-coast)+landColor.r*coast;g=sea.g*(1-coast)+landColor.g*coast;b=sea.b*(1-coast)+landColor.b*coast;
      const polar=Math.max(0,Math.min(1,(Math.abs(y-canvas.height/2)/(canvas.height*.5)-.72)*7));r=r*(1-polar)+ice.r*polar;g=g*(1-polar)+ice.g*polar;b=b*(1-polar)+ice.b*polar;
      const cloudAlpha=Math.max(0,Math.min(.32,(cloud-.62)*.75));r=r*(1-cloudAlpha)+.87*cloudAlpha;g=g*(1-cloudAlpha)+.91*cloudAlpha;b=b*(1-cloudAlpha)+.98*cloudAlpha;shade+=(n3-.5)*.12;
    }else if(['Jupiter','Saturn','Uranus','Neptune'].includes(planet.name)){
      shade+=band*(planet.name==='Jupiter'?.17:planet.name==='Saturn'?.12:.07);if(planet.name==='Saturn')shade+=Math.sin(y*.21+Math.sin(x*.02)*.6)*.035;
    }else if(planet.name==='Venus')shade+=(Math.sin(y*.115+Math.sin(x*.025+n1)*1.5+n2*.8)+.35*Math.sin(y*.24+x*.009))*.11;
    else if(planet.name==='Mars'){const albedo=n1*.55+n2*.3+n3*.15;shade+=(albedo-.5)*.55;if(y<10||y>246){r=.72;g=.69;b=.6;}}
    else if(planet.name==='Mercury')shade+=(n2-.5)*.25+(n3-.5)*.2;
    else if(planet.name==='Sun')shade+=(n2-.5)*.22+(n3-.5)*.18+Math.sin(x*.07+Math.sin(y*.1)*2)*.05;
    const f=Math.max(.58,Math.min(1.25,1+shade));image.data[i]=Math.min(255,r*f*255);image.data[i+1]=Math.min(255,g*f*255);image.data[i+2]=Math.min(255,b*f*255);image.data[i+3]=255;
  }
  ctx.putImageData(image,0,0);
  if(planet.name==='Jupiter'){ctx.save();ctx.translate(350,124);ctx.rotate(-.13);ctx.scale(1.65,.72);const spot=ctx.createRadialGradient(0,0,2,0,0,19);spot.addColorStop(0,'rgba(171,91,59,.76)');spot.addColorStop(.72,'rgba(185,111,73,.58)');spot.addColorStop(1,'rgba(185,111,73,0)');ctx.fillStyle=spot;ctx.beginPath();ctx.arc(0,0,19,0,Math.PI*2);ctx.fill();ctx.restore();}
  if(['Mercury','Mars'].includes(planet.name)){
    for(let i=0;i<90;i++){const x=hash(i,1)*canvas.width,y=hash(i,2)*canvas.height,r=2+hash(i,3)*9;ctx.beginPath();ctx.ellipse(x,y,r,r*.6,0,0,Math.PI*2);ctx.fillStyle='rgba(20,17,15,.11)';ctx.fill();ctx.strokeStyle='rgba(255,230,205,.09)';ctx.lineWidth=1;ctx.stroke();}
  }
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=renderer.capabilities.getMaxAnisotropy();return texture;
}
function makeSaturnRings(radius){
  const inner=radius*1.18,outer=radius*2.28,radialSteps=240,segments=192;
  const positions=new Float32Array((radialSteps+1)*(segments+1)*3),colors=new Float32Array(positions.length),indices=[];
  const base=new THREE.Color(0xc5b294),dark=new THREE.Color(0x51483e),bright=new THREE.Color(0xe1d0ae);
  for(let row=0;row<=radialSteps;row++){
    const f=row/radialSteps,r=inner+(outer-inner)*f,ratio=r/radius;
    const bands=.5+.5*Math.sin((ratio-1.18)*145+Math.sin(ratio*23)*.7);
    const cassini=ratio>1.94&&ratio<1.99,innerRing=ratio<1.45;
    const shade=cassini?.16:innerRing?.48+bands*.24:.52+bands*.42;
    const tint=(cassini?dark:bands>.62?bright:base).clone().multiplyScalar(shade);
    for(let column=0;column<=segments;column++){
      const angle=column/segments*Math.PI*2,index=(row*(segments+1)+column)*3;
      positions[index]=Math.cos(angle)*r;positions[index+1]=Math.sin(angle)*r;positions[index+2]=0;
      colors[index]=tint.r;colors[index+1]=tint.g;colors[index+2]=tint.b;
      if(row<radialSteps&&column<segments){const a=row*(segments+1)+column,b=a+segments+1;indices.push(a,b,a+1,b,b+1,a+1);}
    }
  }
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));geometry.setAttribute('color',new THREE.BufferAttribute(colors,3));geometry.setIndex(indices);geometry.computeVertexNormals();
  const rings=new THREE.Mesh(geometry,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,depthWrite:false}));rings.rotation.x=-.35;rings.userData.saturnRings=true;return rings;
}
function addSolar(){
  solarGroup.clear();clickable.length=0;planetMeshes.clear();labelNodes.clear();$('#labelsLayer').replaceChildren();
  for(let i=1;i<planets.length;i++){
    const d=planets[i];const orbit=new THREE.Mesh(new THREE.RingGeometry(d.orbit-.006,d.orbit+.006,160),new THREE.MeshBasicMaterial({color:0x9aa9c2,transparent:true,opacity:.2,side:THREE.DoubleSide}));orbit.userData.orbitPath=true;solarGroup.add(orbit);
  }
  const sunMap=makeSurfaceTexture(planets[0]);
  const sun=new THREE.Mesh(new THREE.SphereGeometry(planets[0].radius,96,64),new THREE.MeshStandardMaterial({map:sunMap,color:0xffefc4,emissive:0xffc466,emissiveMap:sunMap,emissiveIntensity:.42,roughness:.88}));sun.position.set(0,0,0);sun.userData={kind:'planet',name:'Sun'};solarGroup.add(sun);clickable.push(sun);planetMeshes.set('Sun',sun);
  const halo=new THREE.Mesh(new THREE.SphereGeometry(1.23,40,32),new THREE.MeshBasicMaterial({color:0xffbd62,transparent:true,opacity:.035,depthWrite:false}));solarGroup.add(halo);
  for(let i=1;i<planets.length;i++){
    const d=planets[i], pivot=new THREE.Group();pivot.rotation.z=Math.random()*Math.PI*2;solarGroup.add(pivot);
    const surface=d.name==='Earth'?earthSurfaceTexture:makeSurfaceTexture(d),geometry=new THREE.SphereGeometry(d.radius,96,64);const material=new THREE.MeshStandardMaterial({map:surface,color:0xffffff,roughness:['Jupiter','Saturn','Uranus','Neptune'].includes(d.name)?.92:.96,metalness:0,bumpMap:d.name==='Earth'?undefined:surface,bumpScale:d.name==='Earth'?.018:.008,emissive:d.name==='Earth'?0xffc982:0x000000,emissiveMap:d.name==='Earth'?earthLightsTexture:null,emissiveIntensity:d.name==='Earth'?1.15:1});const mesh=new THREE.Mesh(geometry,material);mesh.position.set(d.orbit,0,0);mesh.userData={kind:'planet',name:d.name};pivot.add(mesh);planetMeshes.set(d.name,mesh);clickable.push(mesh);
    const atmosphereColors={Earth:0x61aaff,Venus:0xffcd8a,Mars:0xe49572,Uranus:0x70efff,Neptune:0x598eff};if(atmosphereColors[d.name]){const atmosphere=new THREE.Mesh(new THREE.SphereGeometry(d.radius*(d.name==='Earth'?1.025:1.035),48,32),new THREE.MeshBasicMaterial({color:atmosphereColors[d.name],transparent:true,opacity:d.name==='Earth'?.055:.07,side:THREE.BackSide,blending:THREE.AdditiveBlending,depthWrite:false}));atmosphere.position.copy(mesh.position);pivot.add(atmosphere);}
    if(d.name==='Earth'){const clouds=new THREE.Mesh(new THREE.SphereGeometry(d.radius*1.012,64,48),new THREE.MeshBasicMaterial({map:earthCloudTexture,transparent:true,opacity:.34,depthWrite:false,side:THREE.FrontSide}));clouds.position.copy(mesh.position);clouds.userData.cloudLayer=true;pivot.add(clouds);}
    if(d.name==='Saturn'){const rings=makeSaturnRings(d.radius);rings.position.copy(mesh.position);pivot.add(rings);}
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
function setLessonStep(step){lessonStep=Math.max(0,Math.min(lessonStages.length-1,step));document.querySelectorAll('.lesson-step').forEach(button=>{const selected=Number(button.dataset.step)===lessonStep;button.classList.toggle('selected',selected);button.setAttribute('aria-pressed',String(selected));});$('#lessonStepCount').textContent=`${lessonStep+1} / ${lessonStages.length}`;$('#lessonCaption').textContent=lessonStages[lessonStep].caption;addSky();updateContent();}

function renderList(){
  const list=$('#itemList');list.innerHTML='';const rows=mode==='sky'?constellations.filter(c=>filter==='all'||c.hemi===filter):planets;
  $('#countPill').textContent=String(rows.length).padStart(2,'0');
  rows.forEach((item,index)=>{
    const id=mode==='sky'?item.id:item.name;const selected=id===(mode==='sky'?selectedConstellation:selectedPlanet);
    const row=document.createElement('button');row.className=`item-row${selected?' selected':''}`;row.setAttribute('role','option');row.setAttribute('aria-selected',String(selected));
    row.innerHTML=mode==='sky'?`<span class="item-number">0${index+1}</span><span class="item-glyph">${index===0?'⌁':index===1?'✣':index===2?'⌘':'✦'}</span><span class="item-name">${item.name}<small>${item.title} · ${item.season}</small></span><span class="item-arrow">↗</span>`:`<span class="planet-swatch" style="--planet:${new THREE.Color(item.color).getStyle()}"></span><span class="item-name">${item.name}<small>${item.type}</small></span><span class="item-arrow">↗</span>`;
    row.addEventListener('click',()=>{
      if(mode==='sky'){selectedConstellation=item.id;lessonStep=0;addSky();renderList();updateContent();if(flightMode)flyToConstellation(item.id);}
      else{selectedPlanet=item.name;renderList();updateContent();highlightPlanet();if(flightMode)flyToPlanet(item.name);}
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
  $('#viewLabel').textContent=sky?'CELESTIAL CHART':'THE NEIGHBORHOOD';$('#viewSubtitle').textContent=sky?'NORTHERN HEMISPHERE':'NOT TO SCALE';
  $('#footerHint').textContent=sky?'6 CONSTELLATIONS IN VIEW':'8 PLANETS · 1 STAR';$('#scaleNote').textContent=sky?'SCHEMATIC STAR POSITIONS':'SIZES & DISTANCES COMPRESSED';
  $('#panelKicker').textContent=sky?'LEARN THE SKY':'OUR SOLAR SYSTEM';$('#panelTitle').textContent=sky?'Constellations':'Planets & Sun';
  $('#panelIntro').textContent=sky?c.story:'Pick a world to see what makes it special. Drag to change your vantage point; zoom in for a closer look.';
  $('#filterRow').style.display=sky?'flex':'none';$('#lessonSteps').style.display=sky?'block':'none';
  $('#sceneCaption').innerHTML=sky?'<span class="caption-dot"></span> STARS ARE SHOWN AS THEY APPEAR FROM EARTH':'<span class="caption-dot"></span> THE PLANETS MOVE AROUND THE SUN';
  $('#compass').style.display=sky?'flex':'none';$('#canvasHint').innerHTML=sky?'<span>↔</span> DRAG TO EXPLORE <span class="hint-divider">·</span> SCROLL TO ZOOM':'<span>↔</span> DRAG TO ORBIT <span class="hint-divider">·</span> SCROLL TO ZOOM';
  renderList();
}
function setFlightMode(enabled){
  flightMode=enabled;$('#sceneWrap').classList.toggle('flight-mode',enabled);$('#flightButton').setAttribute('aria-pressed',String(enabled));$('#flightButton').innerHTML=enabled?'× <span>Exit flight</span>':'✧ <span>Fly</span>';controls.enabled=!enabled;
  flightKeyboard.clear();flightStick.set(0,0);flightVelocity.set(0,0,0);flightRoute=null;flightFollow=null;flightNearbyConstellation=null;surfaceMode=null;nearbyLandingPlanet=null;landingCooldownPlanet=null;$('#surfaceAction').hidden=true;$('#sceneWrap').classList.remove('surface-mode');$('#flightHint').textContent='Joystick to move · fly close to glowing stars to discover constellations';$('#labelsLayer').style.display=enabled?'none':'';starfieldMaterial.uniforms.uPixelScale.value=enabled?90:(mode==='system'?46:38);starfieldMaterial.uniforms.uBrightness.value=mode==='system'?1.48:1;skyGroup.visible=mode==='sky';skyGroup.traverse(object=>{if(object.userData.constellationLines)object.visible=enabled?false:object.userData.defaultVisible;});solarGroup.visible=mode==='system';solarGroup.traverse(object=>{if(object.userData.orbitPath)object.visible=!enabled;});camera.up.set(0,1,0);
  camera.rotation.set(0,0,0);camera.rotation.order='YXZ';camera.near=enabled?.05:.1;camera.far=320;camera.updateProjectionMatrix();controls.target.set(0,0,0);
  if(enabled){if(mode==='sky')flyToConstellation(selectedConstellation);else flyToPlanet(selectedPlanet);}
  else{camera.position.set(0,0,mode==='sky'?13:20);camera.lookAt(0,0,0);controls.update();}
}
function startFlightRoute(position,target,duration=2.2){
  const from=camera.position.clone(),fromTarget=flightLookTarget.clone();
  camera.getWorldDirection(_flightDirection);fromTarget.copy(camera.position).addScaledVector(_flightDirection,10);
  surfaceMode=null;landingCooldownPlanet=null;$('#sceneWrap').classList.remove('surface-mode');$('#surfaceAction').hidden=true;flightFollow=null;flightNearbyConstellation=null;flightVelocity.set(0,0,0);flightRoute={from,to:position.clone(),fromTarget,toTarget:target.clone(),elapsed:0,duration};flightKeyboard.clear();flightStick.set(0,0);camera.up.set(0,1,0);camera.near=.05;camera.updateProjectionMatrix();
}
const _flightDirection=new THREE.Vector3();
function flyToConstellation(id){
  const c=constellations.find(item=>item.id===id);if(!c)return;
  const offset=chartOffsets[id]||[0,0],target=constellationAnchors.get(id)?.clone()||new THREE.Vector3(offset[0],offset[1],0);
  startFlightRoute(new THREE.Vector3(target.x,target.y,8.2),target,2.4);
}
function discoverNearbyConstellation(t){
  if(mode!=='sky'||!flightMode)return;
  let closest=null,closestDistance=Infinity;
  for(const marker of flightConstellationStars){const distance=camera.position.distanceTo(marker.star.position);if(distance<closestDistance){closestDistance=distance;closest=marker;}}
  const glowId=closestDistance<10?closest?.id:null;
  for(const marker of flightConstellationStars){const active=marker.id===glowId;marker.glow.material.opacity=active?0.2+0.13*(.5+.5*Math.sin(t*3)):0.055;marker.glow.scale.setScalar(marker.baseGlow*(active?1.9:1));}
  if(closest&&closestDistance<1.15){
    const id=closest.id;
    if(id!==flightNearbyConstellation){
      const name=constellations.find(item=>item.id===id)?.name||id;
      if(id!==selectedConstellation){selectedConstellation=id;renderList();updateContent();}
      if(discoveredConstellations.has(id))showToast(`Now exploring ${name}`);
      else{discoveredConstellations.add(id);showToast(`Discovered ${name}`);}
      flightNearbyConstellation=id;
    }
  }else if(closestDistance>2.5)flightNearbyConstellation=null;
}
function flyToPlanet(name){
  const mesh=planetMeshes.get(name);if(!mesh)return;
  const target=mesh.getWorldPosition(new THREE.Vector3());
  startFlightRoute(target.clone().add(new THREE.Vector3(0,0,Math.max(1.8,mesh.geometry.parameters?.radius*4||2.2))),target,2.4);flightRoute.followPlanet=name;
}
function applySurfaceCameraPose(){
  if(!surfaceMode)return;
  const mesh=planetMeshes.get(surfaceMode.planet);if(!mesh)return;
  const center=mesh.getWorldPosition(new THREE.Vector3());
  camera.position.copy(center).addScaledVector(surfaceMode.radial,surfaceMode.radius+surfaceMode.height);
  camera.up.copy(surfaceMode.radial);
  const look=surfaceMode.heading.clone().multiplyScalar(Math.cos(surfaceMode.pitch)).addScaledVector(surfaceMode.radial,Math.sin(surfaceMode.pitch));
  camera.lookAt(camera.position.clone().add(look));
  camera.near=.002;camera.updateProjectionMatrix();
}
function landOnPlanet(name){
  const mesh=planetMeshes.get(name);if(!flightMode||mode!=='system'||!mesh)return;
  const radius=mesh.geometry.parameters.radius*mesh.scale.x,center=mesh.getWorldPosition(new THREE.Vector3());
  const radial=camera.position.clone().sub(center).normalize();if(radial.lengthSq()<.5)radial.set(0,0,1);
  const heading=camera.getWorldDirection(new THREE.Vector3()).projectOnPlane(radial);
  if(heading.lengthSq()<.01){heading.set(0,1,0).projectOnPlane(radial);if(heading.lengthSq()<.01)heading.set(1,0,0).projectOnPlane(radial);}
  heading.normalize();surfaceMode={planet:name,radius,radial,heading,height:Math.max(.012,radius*.045),pitch:-.18};landingCooldownPlanet=null;
  flightVelocity.set(0,0,0);flightRoute=null;flightFollow=null;flightStick.set(0,0);$('#sceneWrap').classList.add('surface-mode');$('#flightHint').textContent='Walk with the joystick · drag to look · jump to float';
  $('#surfaceAction').hidden=false;$('#surfaceAction').textContent='↑ Jump to space';applySurfaceCameraPose();
  const gasGiant=['Jupiter','Saturn','Uranus','Neptune'].includes(name);showToast(gasGiant?`At ${name}’s cloud tops`:`Touchdown: ${name}`);
}
function jumpFromPlanet(){
  if(!surfaceMode)return;
  const {radial,heading,planet}=surfaceMode;
  flightVelocity.copy(radial).multiplyScalar(2.1).addScaledVector(heading,.65);landingCooldownPlanet=planet;
  surfaceMode=null;$('#sceneWrap').classList.remove('surface-mode');$('#surfaceAction').hidden=true;$('#flightHint').textContent='Joystick to move · fly close to glowing stars to discover constellations';
  camera.up.set(0,1,0);camera.near=.05;camera.updateProjectionMatrix();camera.lookAt(camera.position.clone().add(heading));flightFollow=null;flightRoute=null;showToast(`Leaving ${planet} · drifting into space`);
}
function updateSurfaceWalk(dt){
  const state=surfaceMode,mesh=planetMeshes.get(state.planet);if(!mesh)return;
  const moveX=flightStick.x+(flightKeyboard.has('right')?1:0)-(flightKeyboard.has('left')?1:0);
  const moveY=-flightStick.y+(flightKeyboard.has('forward')?1:0)-(flightKeyboard.has('back')?1:0);
  const magnitude=Math.hypot(moveX,moveY);
  if(magnitude>.01){
    const forward=state.heading.clone(),right=new THREE.Vector3().crossVectors(forward,state.radial).normalize();
    const tangent=right.multiplyScalar(moveX).addScaledVector(forward,moveY).normalize();
    const angle=.38*dt,axis=new THREE.Vector3().crossVectors(state.radial,tangent).normalize();
    state.radial.applyAxisAngle(axis,angle).normalize();state.heading.applyAxisAngle(axis,angle).projectOnPlane(state.radial).normalize();
  }
  applySurfaceCameraPose();
}
function updateSurfaceAction(){
  const button=$('#surfaceAction');
  if(surfaceMode){button.hidden=false;button.textContent='↑ Jump to space';return;}
  if(!flightMode||mode!=='system'){nearbyLandingPlanet=null;button.hidden=true;return;}
  let closest=null,closestDistance=Infinity;
  for(const [name,mesh] of planetMeshes){if(name==='Sun')continue;const distance=camera.position.distanceTo(mesh.getWorldPosition(new THREE.Vector3()));if(distance<closestDistance){closest=name;closestDistance=distance;}}
  if(landingCooldownPlanet){const cooldownMesh=planetMeshes.get(landingCooldownPlanet),cooldownRadius=cooldownMesh?cooldownMesh.geometry.parameters.radius*cooldownMesh.scale.x:0,cooldownDistance=cooldownMesh?camera.position.distanceTo(cooldownMesh.getWorldPosition(new THREE.Vector3())):Infinity;if(cooldownDistance<cooldownRadius*5.5+.65){nearbyLandingPlanet=null;button.hidden=true;return;}landingCooldownPlanet=null;}
  const closestMesh=planetMeshes.get(closest),radius=closestMesh?closestMesh.geometry.parameters.radius*closestMesh.scale.x:0;
  nearbyLandingPlanet=closestDistance<radius*5.5+.6?closest:null;
  button.hidden=!nearbyLandingPlanet;
  if(nearbyLandingPlanet){const cloudTop=['Jupiter','Saturn','Uranus','Neptune'].includes(nearbyLandingPlanet);button.textContent=cloudTop?`↓ Explore ${nearbyLandingPlanet} clouds`:`↓ Land on ${nearbyLandingPlanet}`;}
}
function setMode(next){if(mode===next)return;if(flightMode)setFlightMode(false);mode=next;starfieldMaterial.uniforms.uPixelScale.value=mode==='system'?46:38;starfieldMaterial.uniforms.uBrightness.value=mode==='system'?1.48:1;$('#sceneWrap').classList.toggle('solar-mode',mode==='system');document.querySelectorAll('.mode-button').forEach(b=>b.classList.toggle('active',b.dataset.mode===mode));
  camera.position.set(0,0,mode==='sky'?13:20);controls.target.set(0,0,0);controls.minDistance=mode==='sky'?5:11;controls.maxDistance=mode==='sky'?24:38;controls.enableRotate=mode==='system';controls.minPolarAngle=mode==='sky'?Math.PI/2:.18;controls.maxPolarAngle=mode==='sky'?Math.PI/2:Math.PI-.18;
  controls.mouseButtons.LEFT=mode==='sky'?THREE.MOUSE.PAN:THREE.MOUSE.ROTATE;controls.touches.ONE=mode==='sky'?THREE.TOUCH.PAN:THREE.TOUCH.ROTATE;
  if(mode==='sky'){solarGroup.visible=false;skyGroup.visible=true;addSky();}else{skyGroup.visible=false;solarGroup.visible=true;addSolar();}updateContent();
}

document.querySelectorAll('.mode-button').forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.mode)));
$('#skyMenuButton').addEventListener('click',()=>{const open=$('#skyMenu').classList.toggle('open');$('#skyMenuButton').setAttribute('aria-expanded',String(open));});
$('#flightButton').addEventListener('click',async()=>{
  const entering=!flightMode;setFlightMode(entering);
  if(entering&&(window.matchMedia('(max-width:760px)').matches||navigator.maxTouchPoints>0)){
    try{if(!document.fullscreenElement){await $('#viewerCard').requestFullscreen();flightOwnsFullscreen=true;}try{await screen.orientation?.lock?.('landscape');}catch{}}
    catch{}
  }else if(!entering&&flightOwnsFullscreen&&document.fullscreenElement){flightOwnsFullscreen=false;try{await document.exitFullscreen();}catch{}}
});
$('#surfaceAction').addEventListener('click',()=>{if(surfaceMode)jumpFromPlanet();else if(nearbyLandingPlanet)landOnPlanet(nearbyLandingPlanet);});
document.querySelectorAll('.filter-chip').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;document.querySelectorAll('.filter-chip').forEach(x=>x.classList.toggle('selected',x===b));renderList();}));
document.querySelectorAll('.lesson-step').forEach(button=>button.addEventListener('click',()=>setLessonStep(Number(button.dataset.step))));
$('#zoomIn').addEventListener('click',()=>{camera.position.multiplyScalar(.82);controls.update();});$('#zoomOut').addEventListener('click',()=>{camera.position.multiplyScalar(1.22);controls.update();});
$('#resetView').addEventListener('click',()=>{camera.position.set(0,0,mode==='sky'?13:20);controls.target.set(0,0,0);controls.update();});
$('#fullscreenButton').addEventListener('click',async()=>{try{if(!document.fullscreenElement){await $('#viewerCard').requestFullscreen();if(navigator.maxTouchPoints>0)try{await screen.orientation?.lock?.('landscape');}catch{}}else await document.exitFullscreen();}catch{showToast('Full screen is not available in this browser.');}});
const dialog=$('#aboutDialog');$('#aboutButton').addEventListener('click',()=>dialog.showModal());$('#closeDialog').addEventListener('click',()=>dialog.close());$('#dialogDone').addEventListener('click',()=>dialog.close());
canvas.addEventListener('pointerdown',(event)=>{pointerStart={x:event.clientX,y:event.clientY};try{canvas.setPointerCapture(event.pointerId);}catch{}});
  canvas.addEventListener('pointermove',(event)=>{if(!flightMode||!pointerStart)return;const dx=event.clientX-pointerStart.x,dy=event.clientY-pointerStart.y;pointerStart={x:event.clientX,y:event.clientY};flightRoute=null;flightFollow=null;if(surfaceMode){surfaceMode.heading.applyAxisAngle(surfaceMode.radial,-dx*.0028);surfaceMode.pitch=Math.max(-.65,Math.min(.9,surfaceMode.pitch-dy*.0028));applySurfaceCameraPose();}else{camera.rotation.y-=dx*.0028;camera.rotation.x=Math.max(-1.35,Math.min(1.35,camera.rotation.x-dy*.0028));}});
canvas.addEventListener('pointerup',(event)=>{
  const dragged=pointerStart&&Math.hypot(event.clientX-pointerStart.x,event.clientY-pointerStart.y)>8;pointerStart=null;
  if(flightMode)return;
  if(event.button!==0||dragged)return;const rect=canvas.getBoundingClientRect();pointer.x=((event.clientX-rect.left)/rect.width)*2-1;pointer.y=-((event.clientY-rect.top)/rect.height)*2+1;raycaster.setFromCamera(pointer,camera);
  const hit=raycaster.intersectObjects(clickable,false)[0];if(!hit)return;const data=hit.object.userData;
  if(mode==='sky'&&data.constellation){selectedConstellation=data.constellation;addSky();renderList();updateContent();if(data.kind==='star')showToast(`${data.name} is part of ${constellations.find(c=>c.id===data.constellation)?.name}.`);}
  else if(mode==='system'&&data.name){selectedPlanet=data.name;renderList();updateContent();highlightPlanet();}
});
function resize(){const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();const compact=w/h<1.1;if(mode==='sky'&&compact!==compactLayout)addSky();}
const moveKeys={ArrowUp:'forward',KeyW:'forward',ArrowDown:'back',KeyS:'back',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',KeyQ:'down',KeyE:'up'};
window.addEventListener('keydown',event=>{if(!flightMode||!moveKeys[event.code])return;event.preventDefault();flightKeyboard.add(moveKeys[event.code]);flightRoute=null;});
window.addEventListener('keyup',event=>{if(moveKeys[event.code])flightKeyboard.delete(moveKeys[event.code]);});
window.addEventListener('blur',()=>{flightKeyboard.clear();flightStick.set(0,0);flightVelocity.set(0,0,0);$('#flightJoystick').classList.remove('active');$('#joystickKnob').style.transform='translate(-50%,-50%)';});
const flightJoystick=$('#flightJoystick'),joystickKnob=$('#joystickKnob');let joystickPointer=null;
function updateJoystick(event){const rect=flightJoystick.getBoundingClientRect(),max=38,cx=rect.left+rect.width/2,cy=rect.top+rect.height/2;let dx=event.clientX-cx,dy=event.clientY-cy;const length=Math.hypot(dx,dy);if(length>max){dx*=max/length;dy*=max/length;}flightStick.set(dx/max,dy/max);joystickKnob.style.transform=`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px))`;flightRoute=null;}
flightJoystick.addEventListener('pointerdown',event=>{event.preventDefault();joystickPointer=event.pointerId;flightJoystick.setPointerCapture(event.pointerId);flightJoystick.classList.add('active');updateJoystick(event);});
flightJoystick.addEventListener('pointermove',event=>{if(event.pointerId===joystickPointer)updateJoystick(event);});
function releaseJoystick(event){if(event.pointerId!==joystickPointer)return;joystickPointer=null;flightStick.set(0,0);flightJoystick.classList.remove('active');joystickKnob.style.transform='translate(-50%,-50%)';}
flightJoystick.addEventListener('pointerup',releaseJoystick);flightJoystick.addEventListener('pointercancel',releaseJoystick);flightJoystick.addEventListener('lostpointercapture',releaseJoystick);
new ResizeObserver(resize).observe($('#sceneWrap'));window.addEventListener('resize',resize);
addSky();updateContent();resize();
const timer=new THREE.Timer();
let starRecycleFrame=0;
function animate(timestamp){
  timer.update(timestamp);const t=timer.getElapsed(),rawDt=timer.getDelta(),dt=Math.min(rawDt,.05);
  if(controls.enabled)controls.update();
  if(mode==='system')planetMeshes.forEach((mesh,name)=>{
    const d=planets.find(p=>p.name===name);mesh.rotation.y=t*(name==='Earth'?.035:.012);
    if(d?.orbit){const angle=t/(d.period*12);mesh.position.x=d.orbit*Math.cos(angle);mesh.position.y=d.orbit*Math.sin(angle);
      if(name==='Saturn'){const ring=mesh.parent.children.find(x=>x.userData.saturnRings);if(ring)ring.position.copy(mesh.position);}
      const clouds=mesh.parent.children.find(x=>x.userData.cloudLayer);if(clouds)clouds.rotation.y=t*.045;
    }
  });
  if(flightMode){
    if(surfaceMode)updateSurfaceWalk(dt);
    else if(flightRoute){
      const r=flightRoute;r.elapsed+=Math.min(rawDt,.25);const p=Math.min(1,r.elapsed/r.duration),e=p*p*(3-2*p);
      camera.position.copy(r.from).lerp(r.to,e);flightLookTarget.copy(r.fromTarget).lerp(r.toTarget,e);camera.lookAt(flightLookTarget);
      if(p>=1){flightRoute=null;if(r.followPlanet){const target=planetMeshes.get(r.followPlanet)?.getWorldPosition(new THREE.Vector3());if(target){flightFollow={name:r.followPlanet,offset:camera.position.clone().sub(target)};camera.position.copy(target).add(flightFollow.offset);camera.lookAt(target);}}}
    }else{
      const moveX=flightStick.x+(flightKeyboard.has('right')?1:0)-(flightKeyboard.has('left')?1:0);
      const moveY=-flightStick.y+(flightKeyboard.has('forward')?1:0)-(flightKeyboard.has('back')?1:0);
      const moveZ=(flightKeyboard.has('up')?1:0)-(flightKeyboard.has('down')?1:0),magnitude=Math.hypot(moveX,moveY,moveZ);
      if(magnitude>.001){flightFollow=null;const direction=camera.getWorldDirection(new THREE.Vector3()),right=new THREE.Vector3(1,0,0).applyQuaternion(camera.quaternion),up=new THREE.Vector3(0,1,0),scale=3.6/Math.max(1,magnitude),desired=new THREE.Vector3().addScaledVector(right,moveX*scale).addScaledVector(direction,moveY*scale).addScaledVector(up,moveZ*scale);flightVelocity.lerp(desired,1-Math.exp(-2.4*dt));}
      else flightVelocity.multiplyScalar(Math.exp(-1.15*dt));
      if(flightVelocity.lengthSq()>.0004){flightFollow=null;camera.position.addScaledVector(flightVelocity,dt);}
      else if(flightFollow){const target=planetMeshes.get(flightFollow.name)?.getWorldPosition(new THREE.Vector3());if(target){camera.position.copy(target).add(flightFollow.offset);camera.lookAt(target);}}
    }
  }
  if(++starRecycleFrame%4===0){const direction=camera.getWorldDirection(new THREE.Vector3()),right=new THREE.Vector3(1,0,0).applyQuaternion(camera.quaternion),up=new THREE.Vector3(0,1,0).applyQuaternion(camera.quaternion),positions=starfieldGeometry.attributes.position.array,cx=camera.position.x,cy=camera.position.y,cz=camera.position.z;let changed=false;for(let i=0;i<starCount;i++){const x=i*3,y=x+1,z=x+2,rx=positions[x]-cx,ry=positions[y]-cy,rz=positions[z]-cz;if(rx*direction.x+ry*direction.y+rz*direction.z<-4){const distance=130+random()*150,side=random()*170-85,vertical=random()*120-60;positions[x]=cx+direction.x*distance+right.x*side+up.x*vertical;positions[y]=cy+direction.y*distance+right.y*side+up.y*vertical;positions[z]=cz+direction.z*distance+right.z*side+up.z*vertical;changed=true;}}if(changed)starfieldGeometry.attributes.position.needsUpdate=true;}
  updateSurfaceAction();discoverNearbyConstellation(t);projectLabels();renderer.render(scene,camera);requestAnimationFrame(animate);
}
animate();
