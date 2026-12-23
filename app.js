const dialog=document.querySelector('dialog');
for(const button of document.querySelectorAll('.preview')){button.addEventListener('click',()=>{document.querySelector('#preview-name').textContent=button.dataset.name;document.querySelector('#preview-thai').textContent=button.dataset.thai;const image=document.querySelector('#preview-image');image.src=button.dataset.image;image.alt=button.dataset.name+' product artwork';dialog.showModal();});}
document.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});

const angles = document.querySelector('#angles');
const largePhoto = document.querySelector('#preview-image');
for (const product of document.querySelectorAll('.preview')) {
  product.addEventListener('click', () => {
    angles.replaceChildren();
    if (!product.dataset.angles) return;
    const ids = product.dataset.angles.split(' ');
    ids.forEach((id, index) => {
      const button = document.createElement('button');
      const thumbnail = new Image();
      thumbnail.src = 'assets/holiday/' + id + '.jpg';
      thumbnail.alt = '';
      button.append(thumbnail);
      button.setAttribute('aria-label', 'มุมที่ ' + (index + 1));
      button.setAttribute('aria-pressed', index === 0);
      button.onclick = () => {
        largePhoto.src = thumbnail.src;
        largePhoto.alt = product.dataset.thai + ' มุมที่ ' + (index + 1);
        for (const item of angles.children) item.setAttribute('aria-pressed', item === button);
      };
      angles.append(button);
    });
    angles.scrollLeft = 0;
  });
}
