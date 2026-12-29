const photos = document.querySelectorAll('.gallery a');
const featured = document.querySelector('#featured');
let index = 0;

function changePhoto(step) {
  index = (index + step + photos.length) % photos.length;
  const link = photos[index];
  const image = link.querySelector('img');
  featured.href = link.href;
  featured.replaceChildren(image.cloneNode());
  document.querySelector('figcaption span').textContent = image.alt;
}

document.querySelector('#prev').onclick = () => changePhoto(-1);
document.querySelector('#next').onclick = () => changePhoto(1);

const theme = document.querySelector('#theme');
theme.onclick = () => {
  const dark = document.body.classList.toggle('dark');
  theme.setAttribute('aria-pressed', dark);
  localStorage.setItem('theme', dark ? 'dark' : 'light');
};
if (localStorage.getItem('theme') === 'dark') theme.click();
