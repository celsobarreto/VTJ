# Vira Teu Jogo
Site institucional estático, sem dependências. Abra index.html para testar localmente.

1. Crie o Google Forms e copie o link de resposta publicado (não o link de edição).
2. Abra config.js e cole o link entre as aspas de formulario. Preencha as redes sociais quando disponíveis.
3. Crie um repositório GitHub e envie os arquivos desta pasta diretamente à raiz.
4. No Vercel, Add New > Project, importe o repositório, selecione Framework Preset Other, deixe Build Command sem configuração e publique com Deploy. Se necessário, configure Output Directory como `.`.
5. Teste a candidatura em janela anônima. Publique no Forms o aviso de privacidade, contato do responsável, condições de tratamento e retenção dos dados.

O site não coleta dados diretamente e não possui backend, pagamento ou área de assinante. As frentes são apresentadas como previstas. Não há formulário real até configurar o link. Identidade visual provisória. Não há confirmação de marca registrada.


## Versão 3.0
A faixa marquee foi substituída pelo circuito digital responsivo. Edite os pilares em index.html (vtj-circuit) e os efeitos em style.css (VTJ 3.0). Preserve seu config.js personalizado ao atualizar.

## VTJ 4.0
Logo original em logo-vtj.webp no centro da animação. Efeito hover, foco e toque (active), com brilho e ampliação. Preserve config.js ao atualizar.

V5: núcleo SVG integrado, sem imagem externa; órbita de 24 segundos e pulsos de 7,5 segundos. Preserve config.js ao atualizar.

## Versão 6.0
Globo com projeção ortográfica em Canvas e rotação axial independente (60 segundos por volta). Para alterar a velocidade, edite `globePeriod` em app.js (milissegundos). Órbitas de palavras preservadas em 24 segundos. Logo original em WebP no cabeçalho e rodapé; núcleo vetorial preservado. Respeita a preferência por movimento reduzido.

## V7 — Equipe e mentores
Edite mentorProfiles no app.js para inserir nomes, áreas, descrições e caminhos de fotos autorizadas. Os cartões iniciais representam áreas previstas, não pessoas confirmadas. Navegação por setas, teclado e gesto horizontal.

## V8 — Retrato institucional
Foto de Celso Barreto da Silva nos cartões de coordenação e empreendedorismo. Preserve seu config.js local se já configurado.

## V9 — Cards do ecossistema
Efeito flip 3D em todos os dez cards. Mouse, toque ou Enter/Espaço. Preserve seu config.js local ao atualizar.

## V10 — Carrossel automático
Avanço crescente a cada 3 segundos, com retorno ao primeiro perfil após o último. Clique nos cartões visíveis, setas ou gesto horizontal para selecionar; a rotação retoma após 3 segundos sem interação. Movimento automático desativado com preferência por movimento reduzido ou aba oculta. Preserve config.js local.

## V11 — Miniportfólio dos mentores
Edite `mentors.js` para atualizar formação, experiência, expertise, reconhecimento e links HTTPS. Os perfis ainda não confirmados exibem somente a descrição da área. Revise as informações de Celso antes de publicar. O carrossel pausa com o diálogo aberto e retoma três segundos após fechar (exceto quando a preferência de movimento reduzido estiver ativa). Preserve seu config.js local.

## V12 — Headline dinâmico
Duas frases fixas e terceira com digitação, cursor e cinco variações. Respeita preferência por movimento reduzido. Preserve seu config.js ao atualizar.


## V16 — Rodapé institucional
Removidos menu Contato, e-mail, botão de contato, aviso de contato e links sociais do rodapé. Preservado o formulário de candidatura independente e o config.js existente. Remova arquivos antigos api/contact.js, Google-Apps-Script.gs e ATIVAR-CONTATO.md se presentes.
