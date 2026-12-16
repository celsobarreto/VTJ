const mentorProfiles=[
 {nome:'Celso Barreto da Silva',area:'COORDENAÇÃO DO ECOSSISTEMA',descricao:'Estratégia, planejamento e integração das frentes do VTJ.',simbolo:'VTJ',foto:'celso-mentor.webp'},
 {nome:'Tecnologia e software',area:'MENTORIA PREVISTA',descricao:'Arquitetura, desenvolvimento de software e validação técnica.',simbolo:'</>',foto:''},
 {nome:'Celso Barreto da Silva',area:'MENTORIA EM EMPREENDEDORISMO',descricao:'Modelagem de negócios, validação de ideias e estratégia comercial.',simbolo:'↗',foto:'celso-mentor.webp'},
 {nome:'Gestão e finanças',area:'MENTORIA PREVISTA',descricao:'Precificação, planejamento financeiro e gestão de projetos.',simbolo:'◇',foto:''},
 {nome:'Marketing e conexões',area:'MENTORIA PREVISTA',descricao:'Posicionamento, prospecção, networking e parcerias.',simbolo:'⌘',foto:''}
];

// Preencha links HTTPS e vídeo somente após validação e autorização.
const celsoPortfolio={bio:'Professor e pesquisador com atuação em educação profissional, tecnologia e inovação.',formacao:['Doutorando em Difusão do Conhecimento','Mestre em Sistemas e Computação','Licenciado em Matemática'],expertise:['Tecnologia','Análise de dados','Educação tecnológica','Pesquisa aplicada','Empreendedorismo'],experiencia:['SENAI CIMATEC — educação profissional e tecnológica','UNIJORGE — docência no ensino superior','Experiência internacional em Angola'],reconhecimento:['Premiação de melhor artigo — SIINTEC 2026'],links:{LinkedIn:'',Lattes:'',GitHub:'',Site:''},video:''};
mentorProfiles.forEach(p=>{if(p.foto==='celso-mentor.webp')p.portfolio=celsoPortfolio});

Object.assign(celsoPortfolio,{bio:'Fundador do VTJ, professor e pesquisador com trajetória em coordenação técnica, educação tecnológica e desenvolvimento de talentos. Integra conhecimento, tecnologia e oportunidades empreendedoras.',metrics:[['Desde 2012','Trajetória profissional'],['Angola','Experiência internacional'],['2026','Premiação científica'],['Doutorando','Difusão do Conhecimento']],formacao:[...celsoPortfolio.formacao,'Administração com habilitação em Análise de Sistemas'],certificacoes:['Scrum Fundamentals','Six Sigma Yellow Belt','Microsoft Excel Specialist'],mentoria:['Identificação de oportunidades','Estruturação de soluções tecnológicas','Planejamento empreendedor','Desenvolvimento de competências'],expertise:['Empreendedorismo tecnológico','Engenharia de software','Inteligência artificial e análise de dados','Gestão de projetos','Pesquisa aplicada','Formação de talentos']});

for(let i=mentorProfiles.length-1;i>=0;i--)if(!mentorProfiles[i].foto)mentorProfiles.splice(i,1);
