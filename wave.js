// Decorative point cloud. Redraw only when its container changes size.
const canvas = document.getElementById('wave');
const ctx = canvas.getContext('2d');

function drawWave() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const scale = Math.min(window.devicePixelRatio || 1, 3);
  canvas.width = w * scale;
  canvas.height = h * scale;
  ctx.scale(scale, scale);
  const size = Math.min(w / 540, h / 395);
  const point = (x, depth) => {
    const crest = Math.exp(-(((x - .63 - depth * .18) / .16) ** 2));
    const ridge = Math.exp(-(((x - .29 + depth * .21) / .17) ** 2));
    return [x * w, h * (.51 + depth * .36 - crest * (.45 - .21 * depth)
      - ridge * .18 + .072 * Math.sin(10 * x - 4 * depth))];
  };
  function dot(x,y,r,colour) {
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.arc(x,y,r,0,Math.PI*2);
    ctx.fill();
  }
  for (let row = 0; row <= 54; row++) {
    const depth = row/54;
    for (let col = 0; col < 110; col++) {
      const x = (col + .45 * Math.sin(depth * 9)) / 110;
      const [px,py] = point(x,depth);
      ctx.globalAlpha = Math.min(1, x * 6, (1-x) * 7) * (.92 - depth * .54);
      dot(px,py,size*(1.65 - depth*.6),row < 25 ? '#007263' : '#088772');
    }
  }
  ctx.globalAlpha = 1;
  for (const [x,depth] of [[.27,.17],[.46,.61],[.65,.13],[.825,.76]]) {
    const [px,py] = point(x,depth);
    ctx.strokeStyle = '#657d70';
    ctx.setLineDash([3,5]);
    ctx.beginPath();
    ctx.moveTo(px,py);
    ctx.lineTo(px,h*.92);
    ctx.stroke();
    dot(px,h*.92,2*size,'#657d70');
    dot(px,py,8*size,'#fbfbf6');
    dot(px,py,5.6*size,'#f56837');
  }
}
new ResizeObserver(drawWave).observe(canvas);
