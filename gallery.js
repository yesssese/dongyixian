const photos = [...document.querySelectorAll('.photo')];
const dialog = document.querySelector('dialog');
const viewer = dialog.querySelector('.viewer');
const image = viewer.querySelector('img');
const zoom = document.querySelector('#zoom');
let index = 0;
function magnify(on) {
  viewer.classList.toggle('large', on);
  zoom.textContent = on ? '还原' : '放大';
  viewer.scrollTo(0, 0);
}
function show(i) {
  index = (i + photos.length) % photos.length;
  const current = photos[index];
  image.src = current.querySelector('img').src;
  image.alt = current.dataset.label;
  document.querySelector('#caption').textContent = image.alt;
  if (!dialog.open) dialog.showModal();
  magnify(false);
}
photos.forEach((el,i) => el.onclick = () => show(i));
document.querySelectorAll('.proof').forEach(el => el.onclick = () =>
  show(photos.indexOf(el.closest('article').querySelector('.photo'))));
document.querySelector('#prev').onclick = () => show(index-1);
document.querySelector('#next').onclick = () => show(index+1);
document.querySelector('#close').onclick = () => dialog.close();
zoom.onclick = image.onclick = () => magnify(!viewer.classList.contains('large'));
dialog.onkeydown = e => {
  if (e.key === 'ArrowLeft') show(index-1);
  if (e.key === 'ArrowRight') show(index+1);
};
dialog.onclick = e => {
  const r = dialog.getBoundingClientRect();
  if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) dialog.close();
};
