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
  el('warning').textContent=chars.length>count?'ข้อความเกิน '+(chars.length-count)+' ปุ่ม กรุณาลดข้อความหรือเพิ่มจำนวนปุ่ม':conflict?'กรุณาเลือกสีตัวอักษรให้ต่างจากสีปุ่ม':'';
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
    text(shown[i]||'',left+step/2,380,82,palette[ink[i]],step-17);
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
  text('theshirohouse®',600,641,44,'#725a668f');
  if(exporting){
    box(0,700,1200,canvas.height-700,0,'#fff');
    text('ลำดับจากซ้าย     /     ตัวอักษร     /     สีปุ่ม     /     สีตัวอักษร',600,752,32);
    for(let i=0;i<count;i++){
      const y=820+i*58;
      if(i%2===0) box(90,y-28,1020,56,10,'#faf6f6');
      [i+1,shown[i]?.trim()||'ว่าง',caps[i],shown[i]?.trim()?ink[i]:'–'].forEach((v,j)=>text(v,220+j*250,y,32,'#352c30',210));
    }
  }
}
for(let n=2;n<=8;n++) el('count').add(new Option(n+' ปุ่ม',n,false,n===count));
el('count').onchange=e=>{count=Number(e.target.value);targets();keyColors();draw();};
el('target').onchange=keyColors;
word.oninput=()=>draw();
word.onfocus=()=>word.select();
el('clear').onclick=()=>{word.value='';word.focus();draw();};
for(const symbol of ['♥','★','♪']){
  const b=document.createElement('button');
  b.textContent=symbol;
  b.onclick=()=>{word.setRangeText(symbol,word.selectionStart,word.selectionEnd,'end');draw();};
  el('symbols').append(b);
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