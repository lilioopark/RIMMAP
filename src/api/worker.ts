import type { selected_item } from '../types'; 
let canvas: OffscreenCanvas | null = null;
let ctx:OffscreenCanvasRenderingContext2D|null = null;
let dpr = 1;
let scale = 1;
const gap = 80;
type placeItemList ={
  id: number;
  x: number; // 그리드 타일 좌표 (0 ~ 99)
  y: number;
  w: number; // 타일 수
  h: number;
}
const placeItemList:placeItemList[] = [];
const drawGrid = () => { 
  if (!ctx || !canvas) return;

  const width = canvas.width;
  const height = canvas.height;
  const mapSize = 100;
  const total = gap * mapSize;

  // 1. 배경은 변환 초기화 후 물리 픽셀 기준으로 채움
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = "#12161A";
  ctx.fillRect(0, 0, width, height);
 
  // 2. 논리 좌표계(DPR 반영)로 전환
  //가로 기울임 기울임 세로 가로이동 세로이동
  const panX = (width/dpr - total * scale) / 2;
  const panY = (height/dpr - total * scale) / 2;

  ctx.setTransform(scale * dpr, 0, 0, scale * dpr, panX * dpr, panY * dpr);
  ctx.strokeStyle = "#252C32";
  ctx.lineWidth = 0.5 /scale;
 
  ctx.beginPath();
  for (let i = 0; i <= mapSize; i += 1) {
    const pos = i * gap;
    // 세로선
    ctx.moveTo(pos, 0);
    ctx.lineTo(pos, total);
    // 가로선
    ctx.moveTo(0, pos);
    ctx.lineTo(total, pos);
  }
  ctx.stroke();
  drawItems();
};
function POINTER_DOWN(data:{x : number, y: number}){ 
  console.log('POINTER_DOWN') 
  if(!ctx) return;
  const inverse = ctx.getTransform().inverse();  
  const {x,y} = new DOMPoint(data.x,data.y).matrixTransform(inverse);
  const gx = Math.floor(x / gap);
  const gy = Math.floor(y/gap); 

} 
function POINTER_MOVE(){

}
const placeItem = (item:selected_item) =>{
  console.log('placeitem')
  if (!ctx || !canvas || !item.size) return;
  const inverse = ctx.getTransform().inverse(); 
  const w = parseInt(item.size.w) * gap;
  const h = parseInt(item.size.h) * gap;
  const {x,y} = new DOMPoint(canvas.width/2, canvas.height/2).matrixTransform(inverse);
  placeItemList.push({
    id: placeItemList.length,
    x: x, // 그리드 타일 좌표 (0 ~ 99)
    y: y,
    w: w, // 타일 수
    h: h
  }) 
 render();
}
function drawItems(){
  if (!ctx) return;
  for(const item of placeItemList ){ 
    ctx.fillStyle = "#273A3B";   // 내부 채우기 색상
    ctx.strokeStyle = "#537D75"; // 테두리 색상
    ctx.lineWidth = 4;           // 테두리 두께
    const {x,y,w,h} = item;
    ctx.beginPath();
    ctx.moveTo(x,y); 
    ctx.fillRect(x, y, w, h);
    ctx.strokeRect(x, y, w, h);
  }
}
function render() {
  drawGrid();
  drawItems();
}
self.onmessage = (evt) => {
  const data = evt.data; 
  if (data.type === "INIT") {
    canvas = data.canvas;
    ctx = canvas?.getContext("2d") ?? null;
    dpr = data.dpr ?? 1;
    scale = data.scale ?? 1;
    drawGrid();
  } else if (data.type === "ZOOM") {
    scale = data.scale;
    if (data.dpr) dpr = data.dpr;
    drawGrid();
  }else if (data.type == "PLACE"){ 
    placeItem(data.item)
  }else if (data.type ="POINTER_DOWN"){
    POINTER_DOWN(data.axis)
  }
};