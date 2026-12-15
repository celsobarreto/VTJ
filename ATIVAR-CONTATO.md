# VTJ 14 — ativar Gmail
1. Entre em https://script.google.com/ com sua conta Google. Crie um projeto e cole o conteúdo de Google-Apps-Script.gs no editor Código.gs. Salve.
2. Em Configurações do projeto > Propriedades do script, adicione VTJ_CONTACT_SECRET com uma senha aleatória longa (32 caracteres ou mais). Não coloque essa senha no GitHub.
3. Implantar > Nova implantação > Aplicativo da Web. Executar como: Eu. Quem pode acessar: Qualquer pessoa. Autorize o envio de e-mail. Copie a URL terminada em /exec. Se a conta não permitir acesso anônimo, a integração não funcionará.
4. No Vercel, abra o projeto VTJ > Settings > Environment Variables. Adicione VTJ_APPS_SCRIPT_URL com a URL /exec e VTJ_CONTACT_SECRET com o mesmo segredo do passo 2. Selecione Production e os demais ambientes que desejar. Não compartilhe o segredo.
5. Preserve seu config.js local (Google Forms e redes). Envie os demais arquivos ao GitHub e faça novo deploy no Vercel. O projeto deve permitir funções Node.js na pasta api.
6. Envie uma mensagem de teste pelo site publicado. Confira cmmsoft@gmail.com e a pasta spam. O botão só confirma sucesso se o Apps Script confirmar o envio. Responder no Gmail usa o endereço do visitante.
7. Antes de abrir ao público, complete o aviso de privacidade com controlador, canal de direitos, base legal e retenção. O limite básico de 10 solicitações por janela aproximada de 10 minutos e o campo antispam não substituem CAPTCHA/rate limiting robusto. O envio depende das cotas Google/Vercel. Não há planilha ou resposta automática nesta versão.
