module.exports = async (req,res) => {
 if(req.method !== 'POST') return res.status(405).json({ok:false});
 const b=req.body || {}; const limits={nome:120,email:254,whatsapp:30,assunto:100,mensagem:3000};
 if(Object.entries(limits).some(([k,n])=>typeof b[k]!=='string'||b[k].length>n)||!b.nome.trim()||!b.mensagem.trim()||!b.assunto.trim()||! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email)||b.consentimento!=='sim'||b._gotcha) return res.status(400).json({ok:false});
 const url=process.env.VTJ_APPS_SCRIPT_URL, secret=process.env.VTJ_CONTACT_SECRET;
 if(!url||!secret) return res.status(503).json({ok:false});
 try {const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...Object.fromEntries(Object.keys(limits).map(k=>[k,b[k]])),consentimento:'sim',secret}),signal:AbortSignal.timeout(15000)}); const result=await r.json(); return res.status(r.ok&&result.ok===true?200:502).json({ok:r.ok&&result.ok===true});}catch{return res.status(502).json({ok:false});}
};
