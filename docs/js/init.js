const htmlEl = document.documentElement;

const initHeader = () => {
  const header = document.querySelector('.header');
  const mobileLayer = document.querySelector('.mobile-layer');
  const mobileNavButton = document.querySelector('[data-mobile-nav]');
  const closeMobileNavButton = document.querySelector('[data-close-mobile-nav]');

  console.log(mobileLayer)

  window.addEventListener('scroll', () => {
    window.scrollY > 0
      ? header.setAttribute('data-fixed', '')
      : header.removeAttribute('data-fixed');
  })

  mobileNavButton.addEventListener('click', () => {
    htmlEl.classList.add('no-scroll');
    mobileLayer.toggleAttribute('aria-hidden');
  });

  closeMobileNavButton.addEventListener('click', () => {
    htmlEl.classList.remove('no-scroll');
    mobileLayer.toggleAttribute('aria-hidden');
  });

}

initHeader();

// init sticky image
const initStickyImage = () => {
  const features = document.querySelectorAll('.feature');

  features.forEach(feature => {
    const tooltip = feature.querySelector('.feature__img-sticky');

    feature.addEventListener('mousemove', (e) => {
      let xPos = e.clientX;
      let yPos = e.clientY;

      tooltip.classList.add('js-active');
      tooltip.style.top = yPos + 'px';
      tooltip.style.left = xPos + 'px';
    });

    feature.addEventListener('mouseleave', (e) => {
      tooltip.classList.remove('js-active');
    });
  })
}

window.addEventListener('load', initStickyImage);
