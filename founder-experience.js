(()=>{
 const stages=[
 ['01 / DISCOVER','Toda oportunidade começa com um problema.','Explore necessidades reais do mercado e descubra como seu conhecimento pode gerar valor.'],
 ['02 / CONNECT','Grandes projetos não precisam nascer sozinhos.','Conecte-se com talentos, mentores e pessoas interessadas em construir novas soluções.'],
 ['03 / BUILD','Ideias ganham valor quando saem do papel.','Desenvolva protótipos, explore tecnologias e transforme conhecimento em soluções concretas.'],
 ['04 / ENTREPRENEUR','Pense como um criador de negócios.','Aprenda a estruturar propostas de valor, validar soluções e explorar modelos de negócio.']];
 const cards=[...document.querySelectorAll('.fe-stage')];
 const fields=['fe-tag','fe-heading','fe-desc'].map(id=>document.getElementById(id));
 cards.forEach((card,i)=>card.addEventListener('click',()=>{
  cards.forEach((c,j)=>c.setAttribute('aria-pressed',String(i===j)));
  fields.forEach((field,j)=>field.textContent=stages[i][j]);
 }));
})();
