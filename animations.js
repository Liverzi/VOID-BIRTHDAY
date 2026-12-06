
document.getElementById('present').addEventListener('click', () => {
  document.querySelector('.happy-birthday').scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
  document.querySelector('main').style.overflowY = 'auto';
});

document.getElementById('envelope').addEventListener('click', () => {
    document.querySelector('.congrats-letter').style.display = 'flex';
  document.querySelector('.congrats-letter').scrollIntoView({
    behavior: 'auto',
    block: 'start'
  });
});

let articles = document.querySelectorAll('.reveal');

let observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -10% 0px'
});

articles.forEach(el => observer.observe(el));


let target = document.querySelector('.happy-birthday');
let scroller = document.querySelector('main');

let animationObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animated');
      animationObserver.unobserve(entry.target);
    }
  });
}, {
  root: scroller,   // ← скролл-контейнер
  threshold: 0.3
});

animationObserver.observe(target);