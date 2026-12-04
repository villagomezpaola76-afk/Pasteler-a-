document.addEventListener('DOMContentLoaded', () => {
document.querySelectorAll('.mi-carrusel').forEach(carousel => {
let index = 0;
const images = carousel.querySelectorAll('img');

if (images.length > 0) {
setInterval(() => {
images[index].classList.remove('active');
index = (index + 1) % images.length;
images[index].classList.add('active');
}, 3000);
}
});
});
