function doPost(e) {
  const reply = ok => ContentService.createTextOutput(JSON.stringify({ok:ok})).setMimeType(ContentService.MimeType.JSON);
  try {
    const b = JSON.parse(e.postData.contents);
    const secret = PropertiesService.getScriptProperties().getProperty('VTJ_CONTACT_SECRET');
    if (!secret || b.secret !== secret || b.consentimento !== 'sim') return reply(false);
    const limits = {nome:120,email:254,whatsapp:30,assunto:100,mensagem:3000};
    if (Object.keys(limits).some(k => typeof b[k] !== 'string' || b[k].length > limits[k]) || !b.nome.trim() || !b.mensagem.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email)) return reply(false);
    const lock = LockService.getScriptLock();
    if (!lock.tryLock(3000)) return reply(false);
    try {
      const cache = CacheService.getScriptCache();
      const count = Number(cache.get('contact_count') || 0);
      if (count >= 10 || MailApp.getRemainingDailyQuota() < 1) return reply(false);
      cache.put('contact_count', String(count+1), 600);
      MailApp.sendEmail({to:'cmmsoft@gmail.com',subject:'[VTJ] Novo contato',replyTo:b.email,body:'Nome: '+b.nome+'\nE-mail: '+b.email+'\nWhatsApp: '+b.whatsapp+'\nAssunto: '+b.assunto+'\nData: '+new Date().toISOString()+'\n\n'+b.mensagem});
      return reply(true);
    } finally {lock.releaseLock();}
  } catch(err) {return reply(false);}
}
