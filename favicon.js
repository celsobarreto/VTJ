(() => {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const icon = document.querySelector('#vtj-favicon');
  if (!ctx || !icon) return;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let timer;
  let angle = 0;
  function draw() {
    ctx.clearRect(0, 0, 64, 64);
    ctx.beginPath();
    ctx.arc(32, 32, 21, 0, Math.PI * 2);
    ctx.fillStyle = '#102e50'; ctx.fill();
    ctx.strokeStyle = '#54b9ff'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.lineWidth = 1;
    for (const [rx, ry] of [[10,21],[21,10]]) {
      ctx.beginPath(); ctx.ellipse(32,32,rx,ry,0,0,Math.PI*2); ctx.stroke();
    }
    ctx.font = 'bold italic 16px Arial, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineWidth = 3; ctx.strokeStyle = '#102e50';
    ctx.strokeText('VTJ',32,33); ctx.fillStyle = '#fff'; ctx.fillText('VTJ',32,33);
    ctx.save(); ctx.translate(32,32); ctx.rotate(angle);
    ctx.strokeStyle = '#5be8ff'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0,0,27,Math.PI*0.5,Math.PI*2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(21,-4); ctx.lineTo(27,7); ctx.lineTo(32,-4); ctx.closePath();
    ctx.fillStyle = '#5be8ff'; ctx.fill(); ctx.restore();
    icon.type = 'image/png'; icon.href = canvas.toDataURL('image/png');
  }
  function sync() {
    clearInterval(timer);
    if (document.hidden) return;
    draw();
    if (!motion.matches) timer = setInterval(() => {
      angle = (angle + Math.PI / 20) % (Math.PI * 2); draw();
    }, 100);
  }
  document.addEventListener('visibilitychange', sync);
  if (motion.addEventListener) motion.addEventListener('change', sync);
  window.addEventListener('pagehide', () => clearInterval(timer));
  window.addEventListener('pageshow', sync);
  sync();
})();
