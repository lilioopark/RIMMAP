let gridPattern: CanvasPattern | null = null;
var _window = this || self || window;
 

self.onmessage = (evt) => {
  const canvas: OffscreenCanvas = evt.data.canvas;
  const ctx = canvas.getContext("2d");  
  const dpr = evt.data.dpr
  if (ctx) {  
    ctx.scale(dpr, dpr); 
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.15)';
    ctx.lineWidth = 0.5;
    
    const width = canvas.width;
    const height = canvas.height; 
    const gap = 20;
    
    for (let x = 0; x <= width; x += gap) { 
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke()
    }

    // 가로선
    
    for (let y = 0; y <= height; y += gap) { 
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    } 
  }
};