'use strict';

///////////////////////////////////////
// Modal window

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.btn--close-modal');
const btnsOpenModal = document.querySelectorAll('.btn--show-modal');
const btnScrollTo = document.querySelector('.btn--scroll-to');
const section1 = document.querySelector('#section--1');
const tabsContainer = document.querySelector('.operations__tab-container');
const tabs = document.querySelectorAll('.operations__tab');
const tabsContent = document.querySelectorAll('.operations__content');
const nav = document.querySelector('.nav');
const header = document.querySelector('.header');
const allSections = document.querySelectorAll('.section');
const imgTargets = document.querySelectorAll('img[data-src]');
const slides = document.querySelectorAll('.slide');
const slider = document.querySelector('.slider');
const btnLeft = document.querySelector('.slider__btn--left');
const btnRight = document.querySelector('.slider__btn--right');
const dots = document.querySelector('.dots');

// Functions

const openModal = function (e) {
  e.preventDefault();
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

const handleHover = function (e) {
  const link = e.target;
  if (link.classList.contains('nav__link')) {
    const siblings = link.closest('.nav__links').querySelectorAll('.nav__link');
    const logo = link.closest('.nav').querySelector('img');
    siblings.forEach(sib => {
      if (sib !== link) sib.style.opacity = this;
    });
    logo.style.opacity = this;
  }
};

//Event Listeners

btnsOpenModal.forEach(btn => btn.addEventListener('click', openModal));

btnCloseModal.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});

// Button scrolling
btnScrollTo.addEventListener('click', function (e) {
  section1.scrollIntoView({
    behavior: 'smooth',
  });
});

// Page navigation
document.querySelector('.nav__links').addEventListener('click', function (e) {
  e.preventDefault();
  const id = e.target.getAttribute('href');
  // console.log(id);
  if (e.target.classList.contains('nav__link'))
    document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
});

// Tabbed component
tabsContainer.addEventListener('click', function (e) {
  const tab = e.target.closest('.operations__tab');
  if (!tab) return;

  tabs.forEach(t => t.classList.remove('operations__tab--active'));
  tabsContent.forEach(t => t.classList.remove('operations__content--active'));

  document
    .querySelector(`.operations__tab--${tab.dataset.tab}`)
    .classList.add('operations__tab--active');
  document
    .querySelector(`.operations__content--${tab.dataset.tab}`)
    .classList.add('operations__content--active');
});

// Menu fade animation
nav.addEventListener('mouseover', handleHover.bind(0.5));
nav.addEventListener('mouseout', handleHover.bind(1));

// Sticky navigation bar
const navHeight = nav.getBoundingClientRect().height;
const stickyNav = function (entries) {
  const [entry] = entries; // destructuring
  if (!entry.isIntersecting) nav.classList.add('sticky');
  else nav.classList.remove('sticky');
};
const heightObserver = new IntersectionObserver(stickyNav, {
  root: null,
  threshold: 0,
  rootMargin: `-${navHeight}px`,
});
heightObserver.observe(header);

// Reveal sections
const revealSection = function (entries, observer) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.remove('section--hidden');
    observer.unobserve(entry.target);
  });
};
const sectionObserver = new IntersectionObserver(revealSection, {
  root: null,
  threshold: 0.1,
});

allSections.forEach(function (section) {
  section.classList.add('section--hidden');
  sectionObserver.observe(section);
});

// Lazy loading images
const loadImg = function (entries, observer) {
  const [entry] = entries;
  if (!entry.isIntersecting) return;

  entry.target.src = entry.target.dataset.src;
  entry.target.addEventListener('load', function () {
    entry.target.classList.remove('lazy-img');
  });
  observer.unobserve(entry.target);
};
const imgObserver = new IntersectionObserver(loadImg, {
  root: null,
  threshold: 0,
  rootMargin: '200px',
});

imgTargets.forEach(img => {
  imgObserver.observe(img);
});

// Slider
let curSlide = 0;
const numSlides = slides.length;

const createDots = function () {
  slides.forEach(function (_, idx) {
    dots.insertAdjacentHTML(
      'beforeend',
      `<button class="dots__dot" data-slide="${idx}"></button>`
    );
  });
};
const activateDot = function (slide) {
  document
    .querySelectorAll('.dots__dot')
    .forEach(d => d.classList.remove('dots__dot--active'));
  document
    .querySelector(`.dots__dot[data-slide="${slide}"]`)
    .classList.add('dots__dot--active');
};

const goToSlide = function (slide) {
  slides.forEach(
    (s, idx) => (s.style.transform = `translateX(${(idx - slide) * 100}%)`)
  );
};
const nextSlide = function () {
  curSlide++;
  curSlide %= numSlides;
  goToSlide(curSlide);
  activateDot(curSlide);
};
const prevSlide = function () {
  curSlide--;
  curSlide >= 0 ? curSlide : (curSlide = numSlides - 1);
  goToSlide(curSlide);
  activateDot(curSlide);
};
const init = function () {
  createDots();
  activateDot(0);
  goToSlide(0);
};
init();

btnRight.addEventListener('click', nextSlide);
btnLeft.addEventListener('click', prevSlide);
document.addEventListener('keydown', function (e) {
  if (e.key === 'ArrowLeft') prevSlide();
  e.key === 'ArrowRight' && nextSlide();
});

dots.addEventListener('click', function (e) {
  if (e.target.classList.contains('dots__dot')) {
    curSlide = e.target.dataset.slide;
    goToSlide(curSlide);
    activateDot(curSlide);
  }
});

//////////////////////////////////////////////////////////// dots__dot--active
// Lectures

// // 198
// console.log(document.documentElement);
// console.log(document.head);
// console.log(document.body);

// console.log(document.querySelector('.head'));
// console.log(document.querySelectorAll('.section'));

// console.log(document.getElementById('section--1'));
// console.log(document.getElementsByTagName('button'));
// /* returns an HTML collection, different from a node list
// an HTML collection is called life collection
// this means that if the DOM changes, the collection is immediately updated automatically */

// console.log(document.getElementsByClassName('btn'));
// // returns a life HTML collection

// const message = document.createElement('div');
// // a DOM object that we can use to do something on, but it is not yet in the DOM itself
// message.classList.add('cookie-message');
// message.textContent =
//   'We use cookies for improved functionality and analytics.';
// message.innerHTML =
//   'We use cookies for improved functionality and analytics. <button class="btn btn--close-cookie">Got it!</button>';
// const header = document.querySelector('.header');
// // header.prepend(message);
// // header.append(message.cloneNode(true));
// header.append(message);

// header.before(message); // inserts message before header element
// header.after(message); // inserts message after header element

// document
//   .querySelector('.btn--close-cookie')
//   .addEventListener('click', function () {
//     // message.remove();
//     message.parentElement.removeChild(message); // old way
//   });

// // 199
// // styles
// message.style.backgroundColor = '#37383d';
// message.style.width = '120%';

// console.log(message.style.color); // nothing
// console.log(message.style.backgroundColor); // rgb(55, 56, 61)

// console.log(getComputedStyle(message).color); // rgb(187, 187, 187)
// console.log(getComputedStyle(message).height); // 49px

// message.style.height =
//   Number.parseInt(getComputedStyle(message).height) + 30 + 'px';
// console.log(getComputedStyle(message).height); // 89px

// // attributes
// const logo = document.querySelector('.nav__logo');
// console.log(logo.alt); // Bankist logo
// console.log(logo.src); // http://127.0.0.1:8080/img/logo.png
// console.log(logo.className); // nav__logo
// console.log(logo.designer); // undefined
// console.log(logo.getAttribute('designer')); // Sohila

// logo.alt = 'Beautiful minimalist logo';
// console.log(logo.alt); // Beautiful minimalist logo
// logo.setAttribute('company', 'Bankist');
// console.log(logo.getAttribute('company')); // Bankist

// console.log(logo.getAttribute('src')); // img/logo.png

// // data att.
// console.log(logo.dataset.versionNumber); // 3.0

// // classes
// logo.classList.add('c', 'l');
// logo.classList.remove('c');
// logo.classList.toggle('c');
// logo.classList.contains('c'); // not includes

// // Do not use, override all the existing classes
// logo.className = 'soso';

// // 201
// const h1 = document.querySelector('h1');
// const alertH1 = function (e) {
//   alert('addEventListener: Great You are reading the heading');
//   h1.removeEventListener('mouseenter', alertH1);
// };

// h1.addEventListener('mouseenter', alertH1);

// h1.onmouseenter = function (e) {
//   alert('addEventListener: Great You are reading the heading');
// };

// 203

// const randomNumber = (min, max) =>
//   Math.floor(Math.random() * (max - min + 1)) + min;
// const randomColor = () =>
//   `rgb(${randomNumber(0, 255)},${randomNumber(0, 255)},${randomNumber(
//     0,
//     255
//   )})`;

// document.querySelector('.nav__link').addEventListener('click', function (e) {
//   this.style.backgroundColor = randomColor();
//   console.log('Link', e.target); // nav__link
//   console.log(e.currentTarget); // nav__link

//   e.stopPropagation();
// });
// document.querySelector('.nav__links').addEventListener('click', function (e) {
//   this.style.backgroundColor = randomColor();
//   console.log('Container', e.target); // nav__link
//   console.log(e.currentTarget); // nav__links
// });
// document.querySelector('.nav').addEventListener(
//   'click',
//   function (e) {
//     this.style.backgroundColor = randomColor();
//     console.log('Nav', e.target); // nav__link
//     console.log(e.currentTarget); // nav
//   },
//   true
// );

// // 205

// const h1 = document.querySelector('h1');

// // going downwards -> selecting a child element

// // 1.
// console.log(h1.querySelectorAll('.highlight'));
// // this will work no matter how deep these chile elements will be inside of the h1 element
// // if there are another elements with the same class in the page but not children of h1, they will not be selected

// // 2.
// console.log(h1.childNodes);
// // NodeList(9) [text, comment, text, span.highlight, text, br, text, span.highlight, text], only direct children (all nodes of all types)

// // 3.
// console.log(h1.children);
// // HTMLCollection(3) [span.highlight, br, span.highlight]

// // 4.
// h1.firstElementChild.style.color = 'white';
// h1.lastElementChild.style.color = 'pink';

// // going upwards, selecting a parent element:

// // 1.
// console.log(h1.parentNode);

// // 2.
// console.log(h1.parentElement);

// // 3.
// h1.closest('.header').style.background = 'var(--gradient-secondary)';

// h1.closest('h1'); // h1 itself

// // going sideways, selecting a sibling element:

// console.log(h1.previousElementSibling); // null
// console.log(h1.nextElementSibling); // h4

// console.log(h1.previousSibling); // #text -> returns nodes
// console.log(h1.nextSibling); // #text

// console.log(h1.parentElement.children);
// // HTMLCollection(4) [h1, h4, button.btn--text.btn--scroll-to, img.header__img]
// [...h1.parentElement.children].forEach(function (el) {
//   if (el !== h1) el.style.transform = 'scale(0.5)';
// });

// // 209
// const obsCallback = function (entries, observer) {
//   entries.forEach(entry => {
//     console.log(entry);
//     /*
//      intersectionRatio: 0.1097443699836731
//      isIntersecting: true
//      */
//   });
// };
// const obsOptions = {
//   root: null, //target element intersecting the entire viewport
//   threshold: 0.1,
// };

// const observer = new IntersectionObserver(obsCallback, obsOptions);
// observer.observe(section1);

// document.addEventListener('DOMContentLoaded', function (e) {
//   console.log('HTML parsed and DOM tree built!', e);
// });

// window.addEventListener('load', function (e) {
//   console.log('Page fully loaded', e);
// });

// window.addEventListener('beforeunload', function (e) {
//   e.preventDefault();
//   console.log(e);
//   e.returnValue = '';
// });
