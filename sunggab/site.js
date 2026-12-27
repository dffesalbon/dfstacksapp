// Both pages keep ordinary image and video links as a no-script fallback.
const viewer = document.querySelector('#viewer');
const stage = viewer.querySelector('.stage');
const controls = viewer.querySelector('.viewer-controls');
const screenshots = Array.from(document.querySelectorAll('.shot'));
let current = 0;

function displayScreenshot(index) {
  current = (index + screenshots.length) % screenshots.length;
  const image = screenshots[current].querySelector('img').cloneNode();
  image.loading = 'eager';
  stage.replaceChildren(image);
  controls.querySelector('span').textContent = (current + 1) + ' / ' + screenshots.length;
}

if (viewer.showModal) {
  document.querySelectorAll('.shot, .trailer').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      const trailer = link.classList.contains('trailer');
      controls.hidden = trailer;
      viewer.setAttribute('aria-label', trailer ? 'Sunggab trailer' : 'Game screenshots');
      if (trailer) {
        const video = document.createElement('video');
        video.src = link.href;
        video.controls = true;
        video.playsInline = true;
        video.autoplay = true;
        video.setAttribute('aria-label', 'Three Sunggab matches replayed at four times speed with game sounds');
        stage.replaceChildren(video);
      } else {
        displayScreenshot(screenshots.indexOf(link));
      }
      viewer.showModal();
    });
  });

  controls.querySelector('.prev').onclick = () => displayScreenshot(current - 1);
  controls.querySelector('.next').onclick = () => displayScreenshot(current + 1);
  viewer.onkeydown = event => {
    if (controls.hidden) return;
    if (event.key === 'ArrowLeft') displayScreenshot(current - 1);
    if (event.key === 'ArrowRight') displayScreenshot(current + 1);
  };
  viewer.querySelector('.close').onclick = () => viewer.close();
  viewer.onclick = event => {
    if (event.target === viewer) viewer.close();
  };
  viewer.onclose = () => {
    stage.querySelector('video')?.pause();
    stage.replaceChildren();
  };
}

const screens = document.querySelector('#screens');
if (screens) {
  const arrows = document.querySelector('.gallery-controls');
  arrows.hidden = false;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  function scrollGallery(direction) {
    const end = screens.scrollWidth - screens.clientWidth;
    const step = screenshots[1].offsetLeft - screenshots[0].offsetLeft;
    let left = screens.scrollLeft + direction * step;
    if (direction > 0 && screens.scrollLeft >= end - 1) left = 0;
    if (direction < 0 && screens.scrollLeft <= 1) left = end;
    screens.scrollTo({ left, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  }
  arrows.querySelector('.prev').onclick = () => scrollGallery(-1);
  arrows.querySelector('.next').onclick = () => scrollGallery(1);
}

const topics = document.querySelector('.topics');
if (topics) {
  const links = Array.from(topics.querySelectorAll('a'));
  const sections = links.map(link => document.querySelector(link.hash));
  let active = -1;
  function markChapter() {
    const last = window.scrollY + window.innerHeight >= document.body.scrollHeight - 2;
    let index = last ? sections.length - 1 : 0;
    const threshold = topics.offsetHeight + window.innerHeight * .22;
    while (index + 1 < sections.length && sections[index + 1].getBoundingClientRect().top <= threshold) index++;
    if (index === active) return;
    links[active]?.removeAttribute('aria-current');
    links[index].setAttribute('aria-current', 'location');
    active = index;
  }
  addEventListener('scroll', markChapter, { passive: true });
  addEventListener('resize', markChapter);
  markChapter();
}
