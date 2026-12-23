const icons = new Map([
  ['♥',['หัวใจ','M12 22 2 12C-3 4 6-2 12 5C18-2 27 4 22 12Z']],
  ['★',['ดาว','M12 1 15.5 8 23 9 17.5 14.5 19 22 12 18 5 22 6.5 14.5 1 9 8.5 8Z']],
  ['♫',['โน้ตคู่','M6 5 21 2V17a4 3.5 0 1 1-2-3V7L8 9V19a4 3.5 0 1 1-2-3Z']],
  ['♪',['โน้ตเดี่ยว','M11 1H13C14 6 23 6 18 15Q18 10 13 10V18a5 4 0 1 1-2-3.2Z']],
  ['🐾',['อุ้งเท้า','M5 16Q12 4 19 16Q24 24 12 21Q0 24 5 16M1 10a2.4 3.3 0 1 0 4.8 0a2.4 3.3 0 1 0-4.8 0M6 6a2.5 3.7 0 1 0 5 0a2.5 3.7 0 1 0-5 0M13 6a2.5 3.7 0 1 0 5 0a2.5 3.7 0 1 0-5 0M18.2 10a2.4 3.3 0 1 0 4.8 0a2.4 3.3 0 1 0-4.8 0']],
  ['👍',['ยกนิ้ว','M1 10H6V22H1ZM8 10Q13 6 13 1Q18 0 16 9H21Q24 9 23 13L21 20Q21 22 18 22H8Z']],
  ['☻',['หน้ายิ้ม','M1 12a11 11 0 1 0 22 0a11 11 0 1 0-22 0M6 9a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0M15 9a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0M6 14H18Q12 23 6 14']],
  ['⚡',['สายฟ้า','M8 1H18L14 9H21L6 24 10 14H4Z']],
  ['✿',['ดอกไม้','M8 5C8-1 16-1 16 5C23 2 26 11 20 13C26 19 18 25 13 20C9 26 1 22 4 15C-3 13 0 4 8 5M8.5 12a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0']],
  ['∞',['อินฟินิตี้']],['☾',['จันทร์เสี้ยว','M10 1A11 11 0 1 0 23 15A10 10 0 0 1 10 1']],
  ['☀',['พระอาทิตย์','M17.850 10.800L22.600 10.800A1.2 1.2 0 0 1 22.600 13.200L17.850 13.200A5.972 5.972 0 0 1 16.985 15.288L20.344 18.647A1.2 1.2 0 0 1 18.647 20.344L15.288 16.985A5.972 5.972 0 0 1 13.200 17.850L13.200 22.600A1.2 1.2 0 0 1 10.800 22.600L10.800 17.850A5.972 5.972 0 0 1 8.712 16.985L5.353 20.344A1.2 1.2 0 0 1 3.656 18.647L7.015 15.288A5.972 5.972 0 0 1 6.150 13.200L1.400 13.200A1.2 1.2 0 0 1 1.400 10.800L6.150 10.800A5.972 5.972 0 0 1 7.015 8.712L3.656 5.353A1.2 1.2 0 0 1 5.353 3.656L8.712 7.015A5.972 5.972 0 0 1 10.800 6.150L10.800 1.400A1.2 1.2 0 0 1 13.200 1.400L13.200 6.150A5.972 5.972 0 0 1 15.288 7.015L18.647 3.656A1.2 1.2 0 0 1 20.344 5.353L16.985 8.712A5.972 5.972 0 0 1 17.850 10.800Z']],
  ['&',['แอมเพอร์แซนด์']],['#',['แฮช']]
]);
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ', digits='0123456789';
function drawGlyph(value,x,color,width){
  const path=icons.get(value)?.[1];
  if(!path) return text(value,x,380,82,color,width);
  ctx.save();
  ctx.translate(x-32,348);
  ctx.scale(64/24,64/24);
  ctx.fillStyle=color;
  ctx.fill(new Path2D(path),'evenodd');
  ctx.restore();
}
function watermark(width){
  ctx.save();
  ctx.translate(600,290);
  ctx.rotate(-0.16);
  ctx.globalAlpha=.37;
  const size=Math.min(91,(width+40)/7.6);
  ctx.font='bold '+size+'px "DM Sans",sans-serif';
  ctx.textAlign='center';
  ctx.textBaseline='middle';
  ctx.lineWidth=size*.055;
  ctx.strokeStyle='#342431';
  ctx.fillStyle='white';
  ctx.strokeText('theshirohouse®',0,0,width+40);
  ctx.fillText('theshirohouse®',0,0,width+40);
  ctx.restore();
}
const el = id => document.getElementById(id);
const canvas = el('art'), ctx = canvas.getContext('2d'), word = el('word');
const palette = {
  ขาว:'#ffffff', ดำ:'#28272d', เทา:'#989ba4', น้ำตาล:'#925f42',
  แดง:'#e43a48', ส้ม:'#ff862d', เหลือง:'#ffcf32', เขียว:'#35ae66',
  ฟ้า:'#6ac6f6', น้ำเงิน:'#315bd0', ม่วง:'#9656cd', ชมพู:'#ff91b8'
};
let count = 4, frame = 'ชมพู', upper = 'ดำ';
const caps = Array(8).fill('ขาว'), ink = Array(8).fill('แดง');
const segmenter = typeof Intl.Segmenter === 'function' && new Intl.Segmenter('th');
const letters = () => segmenter ? Array.from(segmenter.segment(word.value),x=>x.segment) : Array.from(word.value);

function targets(){
  el('target').replaceChildren(new Option('ทุกปุ่ม','all'));
  for(let i=0;i<count;i++) el('target').add(new Option('ปุ่มที่ '+(i+1),i));
}
function swatches(parent,title,current,change){
  const group=document.createElement('fieldset'), legend=document.createElement('legend');
  legend.textContent=title+' · '+current;
  const row=document.createElement('div');
  row.className='swatches';
  for(const [name,color] of Object.entries(palette)){
    const b=document.createElement('button');
    b.title=name;
    b.setAttribute('aria-label',title+' '+name);
    b.style.background=color;
    b.setAttribute('aria-pressed',name===current);
    b.onclick=()=>{
      change(name);
      legend.textContent=title+' · '+name;
      for(const item of row.children) item.setAttribute('aria-pressed',item===b);
      draw();
    };
    row.append(b);
  }
  group.append(legend,row);
  el(parent).append(group);
}
function keyColors(){
  el('keys').replaceChildren();
  const target=el('target').value;
  for(const [label,values] of [['สีปุ่ม',caps],['สีตัวอักษร',ink]]){
    const mixed=new Set(values.slice(0,count)).size>1;
    swatches('keys',label,target==='all'?(mixed?'หลายสี':values[0]):values[target],
      color=>{if(target==='all') values.fill(color); else values[target]=color;});
  }
}
function box(x,y,w,h,r,color){
  ctx.fillStyle=color;
  ctx.beginPath();
  ctx.roundRect(x,y,w,h,r);
  ctx.fill();
}
function text(value,x,y,size,color='#393137',width=1100){
  ctx.fillStyle=color;
  ctx.font='bold '+size+'px "DM Sans","Noto Sans Thai",sans-serif';
  ctx.textAlign='center';
  ctx.textBaseline='middle';
  ctx.fillText(value,x,y,width);
}
function draw(exporting=false){
  const chars=letters(), shown=chars.slice(0,count);
  const conflict=shown.some((v,i)=>v.trim() && caps[i]===ink[i]);
  el('warning').textContent=chars.some(c=>!icons.has(c) && !(alphabet+digits+' ').includes(c))?'กรุณาเลือก A–Z, 0–9 หรือสัญลักษณ์ที่มีให้เท่านั้น':chars.length>count?'ข้อความเกิน '+(chars.length-count)+' ปุ่ม กรุณาลดข้อความหรือเพิ่มจำนวนปุ่ม':conflict?'กรุณาเลือกสีตัวอักษรให้ต่างจากสีปุ่ม':'';
  el('save').disabled=!!el('warning').textContent;
  if(!exporting){
    el('result').style.display='none';
    el('status').textContent='บันทึกแล้วแนบรูปในแชต LINE @theshirohouse เพื่อสั่งจอง';
  }
  canvas.setAttribute('aria-label','เปียโน '+count+' ปุ่ม '+shown.join(' ')+' กรอบสี'+frame+' คีย์บนสี'+upper);
  box(0,0,1200,700,0,'#fbf5f3');
  text('PIANO CUSTOM   /   '+count+' KEYS',600,62,30);
  const step=Math.min(173,1000/count), w=count*step, x=600-w/2;
  ctx.shadowColor='#48263635';ctx.shadowBlur=32;ctx.shadowOffsetY=18;
  box(x-50,119,w+100,385,74,palette[frame]);
  ctx.shadowColor='transparent';
  box(x-50,119,w+100,385,74,'#30142125');
  box(x-50,105,w+100,375,74,palette[frame]);
  box(x-8,155,w+16,304,25,'#30262c');
  for(let i=0;i<count;i++){
    const left=x+i*step;
    box(left+2,161,step-4,292,16,palette[caps[i]]);
    box(left+2,161,step-4,292,16,'#32152225');
    box(left+2,161,step-4,278,16,palette[caps[i]]);
    drawGlyph(shown[i]||'',left+step/2,palette[ink[i]],step-17);
    if(i && !(count===7 && i===3)){
      const width=step*.63;
      box(left-width/2-4,151,width+8,174,20,'#231b22');
      box(left-width/2,155,width,166,16,palette[upper]);
      box(left-width/2,155,width,166,16,'#0003');
      box(left-width/2,155,width,145,16,palette[upper]);
      box(left-width/2+7,162,width-14,128,12,'#ffffff14');
    }
  }
  text('กรอบสี'+frame+'     /     คีย์บนสี'+upper,600,563,34);
  watermark(w);
  if(exporting){
    box(0,700,1200,canvas.height-700,0,'#fff');
    text('ลำดับจากซ้าย     /     ตัวอักษร     /     สีปุ่ม     /     สีตัวอักษร',600,752,32);
    for(let i=0;i<count;i++){
      const y=820+i*58;
      if(i%2===0) box(90,y-28,1020,56,10,'#faf6f6');
      [i+1,icons.get(shown[i])?.[0]||shown[i]?.trim()||'ว่าง',caps[i],shown[i]?.trim()?ink[i]:'–'].forEach((v,j)=>text(v,220+j*250,y,32,'#352c30',210));
    }
  }
}
for(let n=2;n<=8;n++) el('count').add(new Option(n+' ปุ่ม',n,false,n===count));
el('count').onchange=e=>{count=Number(e.target.value);targets();keyColors();draw();};
el('target').onchange=keyColors;
let demo=true;
word.oninput=()=>{
  demo=false;
  const caret=word.selectionStart;
  word.value=word.value.replace(/[a-z]/g,c=>c.toUpperCase());
  word.setSelectionRange(caret,caret);
  draw();
};
word.onfocus=()=>{if(demo) word.select();};
el('clear').onclick=()=>{demo=false;word.value='';draw();};
for(const [id,items] of [['symbols',icons.keys()],['digits',digits],['alphabet',alphabet]]){
  for(const symbol of items){
    const b=document.createElement('button');
    const [name,path]=icons.get(symbol)||[symbol];
    b.title=name;
    b.setAttribute('aria-label',name);
    if(path) b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21"><path fill="currentColor" fill-rule="evenodd" d="'+path+'"/></svg>';
    else b.textContent=symbol;
    b.onclick=()=>{
      if(demo) word.select();
      demo=false;
      word.setRangeText(symbol,word.selectionStart,word.selectionEnd,'end');
      draw();
    };
    el(id).append(b);
  }
}
el('save').onclick=()=>{
  canvas.height=840+count*58;
  draw(true);
  const url=canvas.toDataURL('image/png');
  canvas.height=700;
  draw();
  const link=document.createElement('a');
  link.href=url;
  link.download='theshirohouse-piano-'+count+'.png';
  link.click();
  el('result').src=url;
  el('result').hidden=false;
  el('result').style.display='block';
  el('status').textContent='หากไฟล์ไม่ดาวน์โหลด ให้กดรูปด้านล่างค้างเพื่อบันทึก แล้วแนบรูปในแชต LINE @theshirohouse';
};
targets();
swatches('colors','สีกรอบ',frame,c=>frame=c);
swatches('colors','สีคีย์บน',upper,c=>upper=c);
keyColors();
draw();
document.fonts.ready.then(()=>{if(el('result').hidden) draw();});
