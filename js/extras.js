// Drag a section heading to reorder. Move buttons remain for keyboard and touch.
let dragged='';
const form=$('form');
const draggable=()=>form.querySelectorAll('details:not([data-id=personal]) summary').forEach(s=>s.draggable=true);
new MutationObserver(draggable).observe(form,{childList:true});draggable();
form.addEventListener('dragstart',e=>{if(e.target.tagName!=='SUMMARY')return;dragged=e.target.parentElement.dataset.id;e.dataTransfer.setData('text/plain',dragged)});
form.addEventListener('dragover',e=>{if(dragged&&e.target.closest('details'))e.preventDefault()});
form.addEventListener('dragend',()=>dragged='');
form.addEventListener('drop',e=>{const to=e.target.closest('details')?.dataset.id;if(!dragged)return;e.preventDefault();
const from=d.order.indexOf(dragged),at=d.order.indexOf(to);if(from<0||at<0||from===at)return;
d.order.splice(at,0,d.order.splice(from,1)[0]);dragged='';redraw()});
// Profile photo: cropped square, kept in this browser, used only by the visual template
const addPhotoField=()=>{const box=form.querySelector('[data-id=personal]');if(!box||box.querySelector('.photo'))return;
box.insertAdjacentHTML('beforeend',`<div class="photo"><label>Photo (used by templates that show a photo)<input type="file" id="photo" accept="image/*"></label>${d.photo?'<div class="row"><button id="nophoto">Remove photo</button></div>':''}</div>`)};
new MutationObserver(addPhotoField).observe(form,{childList:true});addPhotoField();
form.addEventListener('change',async e=>{if(e.target.id!=='photo'||!e.target.files[0])return;
try{const img=await createImageBitmap(e.target.files[0]),side=Math.min(img.width,img.height),c=document.createElement('canvas');c.width=c.height=240;
c.getContext('2d').drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,0,0,240,240);d.photo=c.toDataURL('image/jpeg',.85);redraw()}
catch(err){say('That file could not be read as an image.')}});
form.addEventListener('click',e=>{if(e.target.id==='nophoto'){d.photo='';redraw()}});
