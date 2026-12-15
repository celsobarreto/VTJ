const products=[['↗','OrcaSoft','Precificação de software, estimativa de custos e propostas comerciais.'],['▷','VTJ Play','Vídeos, entrevistas e conteúdo empreendedor no YouTube.'],['◎','VTJ Club','Comunidade no WhatsApp para troca de experiências e conexões.'],['▤','VTJ Books','E-books, guias e materiais de empreendedorismo.'],['▧','VTJ Docs','Modelos de propostas, contratos e documentos de gestão.'],['◇','VTJ Mentors','Orientação de profissionais e especialistas.'],['∞','VTJ Connect','Parcerias, networking e oportunidades.'],['⌘','VTJ Projects','Desenvolvimento de ideias e formação de equipes.'],['△','VTJ Academy','Cursos, workshops e trilhas de aprendizagem.'],['✦','VTJ AI','Inteligência artificial aplicada ao planejamento de negócios.']];for(const [icon,title,desc] of products){const a=document.createElement('article');const i=document.createElement('span');i.className='product-icon';i.setAttribute('aria-hidden','true');i.textContent=icon;const h=document.createElement('h3');h.textContent=title;const p=document.createElement('p');p.textContent=desc;a.append(i,h,p);document.querySelector('#products').append(a)}const cfg=window.VTJ_CONFIG||{};function valid(url){try{return new URL(url).protocol==='https:'}catch{return false}}const link=document.querySelector('#form-link');if(valid(cfg.formulario)){link.href=cfg.formulario;link.target='_blank';link.rel='noopener noreferrer'}else{link.setAttribute('aria-disabled','true');link.addEventListener('click',e=>e.preventDefault());document.querySelector('#form-status').textContent='Candidaturas em breve. O formulário ainda não está disponível.'}for(const [key,label] of [['youtube','YouTube'],['instagram','Instagram'],['linkedin','LinkedIn']]){if(valid(cfg[key])){const a=document.createElement('a');a.href=cfg[key];a.textContent=label;a.target='_blank';a.rel='noopener noreferrer';document.querySelector('#socials').append(a)}}const menu=document.querySelector('.menu'),nav=document.querySelector('nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));document.querySelector('#year').textContent=new Date().getFullYear();

// Elliptical orbit, with depth and upright labels.
const satellites=[...document.querySelectorAll('.satellite')];
const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
let orbitFrame=0;
function orbit(now){const angle=now/24000*Math.PI*2; satellites.forEach((el,i)=>{const t=angle+i*Math.PI*2/3;const x=34*Math.cos(t),y=24*Math.sin(t);const tilt=-12*Math.PI/180;const depth=Math.sin(t);el.style.left=(50+x*Math.cos(tilt)-y*Math.sin(tilt))+'%';el.style.top=(50+x*Math.sin(tilt)+y*Math.cos(tilt))+'%';el.style.zIndex=depth>=0?'5':'2';el.style.transform=`translate(-50%,-50%) scale(${0.88+0.12*(depth+1)/2})`;el.style.opacity=String(0.76+0.24*(depth+1)/2)});if(!motion.matches)orbitFrame=requestAnimationFrame(orbit)}
function syncOrbit(){cancelAnimationFrame(orbitFrame);orbit(0)}
motion.addEventListener('change',syncOrbit);syncOrbit();

const stage=document.querySelector('.orbital-stage');
stage.addEventListener('pointermove',e=>{if(motion.matches||e.pointerType==='touch')return;const r=stage.getBoundingClientRect();stage.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*18+'deg');stage.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*18+'deg')});
stage.addEventListener('pointerleave',()=>{stage.style.setProperty('--rx','0deg');stage.style.setProperty('--ry','0deg')});

// Rotação axial real: projeção ortográfica de uma esfera 3D.
// Uma volta completa em 60 segundos, independente das palavras orbitais.
const globeCanvas=document.querySelector('.axial-globe');
const globeCtx=globeCanvas.getContext('2d');
const globePeriod=60000;
let globeFrame=0;
function drawGlobe(now){
 if(!globeCtx)return;
 const c=globeCtx, R=232, center=240, phase=now/globePeriod*2*Math.PI;
 c.clearRect(0,0,480,480);c.lineWidth=1.25;
 function line(points){let previous=null;for(const [lat,lon] of points){const a=lon+phase;const z=Math.cos(lat)*Math.cos(a);const x=center+R*Math.cos(lat)*Math.sin(a),y=center-R*Math.sin(lat);if(z>=0&&previous&&previous.z>=0){c.strokeStyle=`rgba(101,217,255,${.22+.68*z})`;c.beginPath();c.moveTo(previous.x,previous.y);c.lineTo(x,y);c.stroke()}previous={x,y,z}}}
 for(let j=0;j<24;j++){const pts=[];for(let i=0;i<=120;i++)pts.push([-Math.PI/2+i*Math.PI/120,j*Math.PI/12]);line(pts)}
 for(let j=-5;j<=5;j++){const pts=[];for(let i=0;i<=240;i++)pts.push([j*Math.PI/12,i*Math.PI/120]);line(pts)}
 c.strokeStyle='#65d9ff88';c.beginPath();c.arc(center,center,R,0,2*Math.PI);c.stroke();
 if(!motion.matches)globeFrame=requestAnimationFrame(drawGlobe);
}
function syncGlobe(){cancelAnimationFrame(globeFrame);drawGlobe(0)}
motion.addEventListener('change',syncGlobe);syncGlobe();
