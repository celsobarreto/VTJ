const products=[['↗','OrcaSoft','Precificação de software, estimativa de custos e propostas comerciais.'],['▷','VTJ Play','Vídeos, entrevistas e conteúdo empreendedor no YouTube.'],['◎','VTJ Club','Comunidade no WhatsApp para troca de experiências e conexões.'],['▤','VTJ Books','E-books, guias e materiais de empreendedorismo.'],['▧','VTJ Docs','Modelos de propostas, contratos e documentos de gestão.'],['◇','VTJ Mentors','Orientação de profissionais e especialistas.'],['∞','VTJ Connect','Parcerias, networking e oportunidades.'],['⌘','VTJ Projects','Desenvolvimento de ideias e formação de equipes.'],['△','VTJ Academy','Cursos, workshops e trilhas de aprendizagem.'],['✦','VTJ AI','Inteligência artificial aplicada ao planejamento de negócios.']];for(const [icon,title,desc] of products){const a=document.createElement('article');const i=document.createElement('span');i.className='product-icon';i.setAttribute('aria-hidden','true');i.textContent=icon;const h=document.createElement('h3');h.textContent=title;const p=document.createElement('p');p.textContent=desc;a.append(i,h,p);
const descriptions={
'OrcaSoft':'Ferramenta SaaS voltada à precificação de software. Auxilia na estimativa de esforço, custos e margens para elaborar propostas comerciais mais consistentes.',
'VTJ Play':'Canal de conteúdo sobre tecnologia e negócios, com vídeos, entrevistas e orientações para desenvolver uma visão empreendedora.',
'VTJ Club':'Comunidade de relacionamento profissional para compartilhar experiências, discutir ideias e construir conexões pelo WhatsApp.',
'VTJ Books':'Biblioteca de e-books e guias práticos para desenvolver competências em tecnologia, gestão e empreendedorismo.',
'VTJ Docs':'Acervo de modelos de documentos para apoiar propostas comerciais, planejamento, contratos e organização de negócios.',
'VTJ Mentors':'Mentoria voltada ao desenvolvimento profissional, à validação de ideias e à orientação estratégica de projetos.',
'VTJ Connect':'Espaço para aproximar profissionais, potenciais parceiros e oportunidades de colaboração e negócios.',
'VTJ Projects':'Ambiente para estruturar ideias, formar equipes e desenvolver projetos com potencial de mercado.',
'VTJ Academy':'Cursos, workshops e trilhas de aprendizagem voltados às competências técnicas e empreendedoras.',
'VTJ AI':'Aplicação de inteligência artificial para apoiar pesquisa, planejamento, análise e desenvolvimento de negócios.'};
const wrapper=document.createElement('div');wrapper.className='vtj-flip';wrapper.tabIndex=0;wrapper.setAttribute('role','button');wrapper.setAttribute('aria-label',title+': mostrar detalhes');wrapper.setAttribute('aria-pressed','false');
const inner=document.createElement('div');inner.className='vtj-flip-inner';a.classList.add('vtj-flip-front');
const back=document.createElement('div');back.className='vtj-flip-back';const label=document.createElement('small');label.textContent='CONHEÇA A SOLUÇÃO';const heading=document.createElement('h3');heading.textContent=title;const text=document.createElement('p');text.textContent=descriptions[title]||desc;back.append(label,heading,text);inner.append(a,back);wrapper.append(inner);document.querySelector('#products').append(wrapper);
function toggleFlip(){const flipped=wrapper.classList.toggle('is-flipped');wrapper.setAttribute('aria-pressed',String(flipped))}wrapper.addEventListener('click',toggleFlip);wrapper.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggleFlip()}if(e.key==='Escape'){wrapper.classList.remove('is-flipped');wrapper.setAttribute('aria-pressed','false');wrapper.blur()}});wrapper.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){wrapper.classList.remove('is-flipped');wrapper.setAttribute('aria-pressed','false')}})}const cfg=window.VTJ_CONFIG||{};function valid(url){try{return new URL(url).protocol==='https:'}catch{return false}}const link=document.querySelector('#form-link');link.href='https://forms.gle/UAsS7a15YmCoi3D36';link.target='_blank';link.rel='noopener noreferrer';const menu=document.querySelector('.menu'),nav=document.querySelector('nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));document.querySelector('#year').textContent=new Date().getFullYear();

// Elliptical orbit, with depth and upright labels.
const satellites=[...document.querySelectorAll('.satellite')];
const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
let orbitFrame=0;
function orbit(now){const angle=now/40000*Math.PI*2; satellites.forEach((el,i)=>{const t=angle+i*Math.PI*2/satellites.length;const x=36*Math.cos(t),y=34*Math.sin(t);const tilt=-12*Math.PI/180;const depth=Math.sin(t);el.style.left=(50+x*Math.cos(tilt)-y*Math.sin(tilt))+'%';el.style.top=(50+x*Math.sin(tilt)+y*Math.cos(tilt))+'%';el.style.zIndex='5';el.style.transform=`translate(-50%,-50%) scale(${0.88+0.12*(depth+1)/2})`;el.style.opacity=String(0.76+0.24*(depth+1)/2)});if(!motion.matches)orbitFrame=requestAnimationFrame(orbit)}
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

// Edite os perfis aqui. foto: caminho de uma imagem autorizada; vazio = símbolo.
const mentorStage=document.getElementById('mentor-stage');
const mentorCarousel=mentorStage.parentElement;
let mentorIndex=0;
const mentorCards=mentorProfiles.map(p=>{const card=document.createElement('article');card.className='mentor-card';const portrait=document.createElement('div');portrait.className='mentor-portrait';if(p.foto){card.classList.add('has-portrait');const img=document.createElement('img');img.src=p.foto;img.alt='';img.loading='lazy';portrait.append(img)}else{portrait.textContent=p.simbolo;portrait.setAttribute('aria-hidden','true')}const role=document.createElement('span');role.className='mentor-role';role.textContent=p.area;const h=document.createElement('h3');h.textContent=p.nome;const d=document.createElement('p');d.textContent=p.descricao;const b=document.createElement('button');b.type='button';b.className='mentor-profile-btn';b.textContent=p.portfolio?'Conheça o mentor ↗':'Conheça a área ↗';b.addEventListener('click',e=>{e.stopPropagation();if(!suppressClick)openMentor(p,b)});card.append(portrait,role,h,d,b);mentorStage.append(card);return card});
function renderMentors(){const n=mentorCards.length;mentorCards.forEach((c,i)=>{let offset=(i-mentorIndex+n)%n;if(offset>n/2)offset-=n;c.style.setProperty('--offset',offset);c.style.setProperty('--depth',Math.abs(offset));c.style.setProperty('--alpha',offset===0?1:Math.abs(offset)===1?.75:0);c.style.zIndex=10-Math.abs(offset);c.classList.toggle('active',offset===0);c.setAttribute('aria-hidden',String(Math.abs(offset)>1));c.style.pointerEvents=Math.abs(offset)<=1?'auto':'none';c.style.cursor=Math.abs(offset)===1?'pointer':'inherit';c.querySelector('button').tabIndex=offset===0?0:-1});document.getElementById('mentor-status').textContent=`${mentorIndex+1} / ${n}`}
// V10: avanço crescente e retomada após três segundos de inatividade.
const mentorInterval=3000;
let mentorTimer=null, mentorDrag=null, suppressClick=false;
function stopMentor(){clearTimeout(mentorTimer);mentorTimer=null}
function scheduleMentor(){stopMentor();if(motion.matches||document.hidden||mentorDrag||mentorDialog.open)return;mentorTimer=setTimeout(()=>{moveMentor(1);scheduleMentor()},mentorInterval)}
function moveMentor(d){mentorIndex=(mentorIndex+d+mentorCards.length)%mentorCards.length;renderMentors()}
function selectMentor(i){mentorIndex=i;renderMentors();scheduleMentor()}
mentorCards.forEach((card,i)=>card.addEventListener('click',()=>{if(!suppressClick)selectMentor(i)}));
document.getElementById('mentor-prev').addEventListener('click',()=>{moveMentor(-1);scheduleMentor()});
document.getElementById('mentor-next').addEventListener('click',()=>{moveMentor(1);scheduleMentor()});
mentorCarousel.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();moveMentor(e.key==='ArrowLeft'?-1:1);scheduleMentor()}});
mentorCarousel.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0||e.target.closest('button'))return;stopMentor();suppressClick=false;mentorDrag={x:e.clientX,y:e.clientY,id:e.pointerId};});
window.addEventListener('pointerup',e=>{if(!mentorDrag||mentorDrag.id!==e.pointerId)return;const dx=e.clientX-mentorDrag.x,dy=e.clientY-mentorDrag.y;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){suppressClick=true;moveMentor(dx<0?1:-1)}mentorDrag=null;scheduleMentor();setTimeout(()=>{suppressClick=false},0)});
window.addEventListener('pointercancel',e=>{if(mentorDrag&&mentorDrag.id===e.pointerId){mentorDrag=null;scheduleMentor()}});
document.addEventListener('visibilitychange',scheduleMentor);
motion.addEventListener('change',scheduleMentor);
const mentorDialog=document.getElementById('mentor-profile-dialog');
let currentProfile=null, profileTrigger=null;
const profileBody=mentorDialog.querySelector('.profile-content');
function profileText(tag,text,parent=profileBody){const el=document.createElement(tag);el.textContent=text;parent.append(el);return el}
function profileList(title,items){if(!items?.length)return;profileText('h3',title);const ul=document.createElement('ul');items.forEach(item=>profileText('li',item,ul));profileBody.append(ul)}
function showProfileTab(tab){const p=currentProfile,q=p.portfolio;profileBody.replaceChildren();mentorDialog.querySelectorAll('[data-profile-tab]').forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.profileTab===tab))});if(!q){profileText('h3','Frente de mentoria prevista');profileText('p',p.descricao);profileText('p','O perfil profissional será publicado após confirmação do mentor.');return}if(tab==='sobre'){profileText('h3','Experiência que gera oportunidades');profileText('p',q.bio);profileList('Trajetória profissional',q.experiencia)}else if(tab==='expertise'){profileList('Áreas de expertise',q.expertise);profileText('h3','Como posso contribuir');profileText('p',p.descricao)}else if(tab==='mentoria'){profileList('Como posso contribuir',q.mentoria)}else{profileList('Reconhecimento',q.reconhecimento);profileList('Formação acadêmica',q.formacao);profileList('Certificações',q.certificacoes);const links=Object.entries(q.links||{}).filter(([k,v])=>valid(v));if(links.length){profileText('h3','Perfis profissionais');const row=document.createElement('div');row.className='profile-links';for(const [label,url] of links){const a=profileText('a',label+' ↗',row);a.href=url;a.target='_blank';a.rel='noopener noreferrer'}profileBody.append(row)}if(valid(q.video)){const a=profileText('a','Vídeo de apresentação ↗');a.href=q.video;a.target='_blank';a.rel='noopener noreferrer'}}}
function openMentor(p,b){stopMentor();currentProfile=p;profileTrigger=b;mentorDialog.querySelector('#profile-name').textContent=p.nome;mentorDialog.querySelector('#profile-role').textContent=p.portfolio?'Founder & Mentor · '+p.area:p.area;const metrics=mentorDialog.querySelector('.profile-metrics');metrics.replaceChildren();for(const [v,l] of p.portfolio?.metrics||[]){const d=document.createElement('div');profileText('strong',v,d);profileText('small',l,d);metrics.append(d)}const img=mentorDialog.querySelector('.profile-photo');img.hidden=!p.foto;if(p.foto)img.src=p.foto;else img.removeAttribute('src');mentorDialog.querySelector('.profile-tabs').hidden=!p.portfolio;showProfileTab('sobre');mentorDialog.showModal();mentorDialog.querySelector('.profile-close').focus()}
mentorDialog.querySelectorAll('[data-profile-tab]').forEach(b=>b.addEventListener('click',()=>showProfileTab(b.dataset.profileTab)));
mentorDialog.querySelector('.profile-close').addEventListener('click',()=>mentorDialog.close());mentorDialog.addEventListener('click',e=>{if(e.target===mentorDialog)mentorDialog.close()});mentorDialog.addEventListener('close',()=>{profileTrigger?.focus();scheduleMentor()});
renderMentors();scheduleMentor();

// V12: digitação dinâmica independente do carrossel.
(()=>{const el=document.getElementById('hero-typed');if(!el)return;const phrases=['Seu jogo.','Sua inovação.','Sua startup.','Seu futuro.','Sua conquista.'];const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');let i=0,n=phrases[0].length,deleting=true,timer;function tick(){if(reduced.matches||document.hidden)return;if(deleting){n--;el.textContent=phrases[i].slice(0,n);if(n===0){i=(i+1)%phrases.length;deleting=false;}timer=setTimeout(tick,n===0?220:45);}else{n++;el.textContent=phrases[i].slice(0,n);if(n===phrases[i].length){deleting=true;timer=setTimeout(tick,2200);}else timer=setTimeout(tick,85);}}function restart(){clearTimeout(timer);if(reduced.matches){i=0;n=phrases[0].length;deleting=true;el.textContent=phrases[0];return;}if(!document.hidden)timer=setTimeout(tick,2200);}reduced.addEventListener('change',restart);document.addEventListener('visibilitychange',restart);restart();})();

// V14: envio via função Vercel e confirmação real do Apps Script.

const plans=[['Start',0,0,['Conteúdos gratuitos','VTJ Play','Materiais introdutórios']],['Club',29.9,19.9,['Benefícios Start','Comunidade','VTJ Books e Docs']],['Pro',59.9,39.9,['Benefícios Club','OrcaSoft','Academy e Projects','Mentorias coletivas','VTJ AI limitado']],['Premium',129.9,99.9,['Benefícios Pro','Mentoria individual mensal (30 min)','VTJ Connect','Acompanhamento de projetos']]];function renderPrices(type){const grid=document.querySelector('#price-grid');grid.replaceChildren();for(const [name,g,e,items] of plans){const card=document.createElement('article');card.className='price-card';profileText('h3','VTJ '+name,card);profileText('strong',(type==='student'?e:g).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})+' / mês',card);const ul=document.createElement('ul');items.forEach(x=>profileText('li',x,ul));card.append(ul);const a=profileText('a','Quero me candidatar',card);a.href='https://forms.gle/UAsS7a15YmCoi3D36';a.target='_blank';a.rel='noopener noreferrer';a.className='btn';grid.append(card)}document.querySelectorAll('[data-price]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.price===type)))}document.querySelectorAll('[data-price]').forEach(b=>b.onclick=()=>renderPrices(b.dataset.price));renderPrices('general');
