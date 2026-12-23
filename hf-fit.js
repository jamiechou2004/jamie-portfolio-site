/* Keeps the words inside the guide's black capsule (home + gallery).
   Each time the capsule changes, pick the fullest version of the pill row that fits, then the largest type that fits.
   data-fit: 0 full, 1 no small words, 2 no icons, 3 short names, 4 tight. */
window.hfFit = (dock) => {
  'use strict';
  const sub = dock.querySelector('.hf-sub'), row = dock.querySelector('.hf-pills'), text = dock.querySelector('.hf-text');
  if (row && !sub.hidden) {
    const px = (el, ...props) => props.reduce((sum, p) => sum + (parseFloat(getComputedStyle(el)[p]) || 0), 0);
    const box = dock.parentElement;
    row.style.width = 'max-content';
    for (let fit = 0; fit < 5; fit++) {
      dock.dataset.fit = fit;
      const room = box.clientWidth - px(box, 'paddingLeft', 'paddingRight') - px(sub, 'marginLeft', 'marginRight', 'paddingLeft', 'paddingRight');
      if (row.offsetWidth <= room) break;
    }
    row.style.width = '';
  }
  text.style.fontSize = '';
  dock.dataset.spark = 'on';
  for (let size = parseFloat(getComputedStyle(text).fontSize); size > 13 && text.scrollWidth > text.clientWidth; size--) text.style.fontSize = `${size - 1}px`;
  if (text.scrollWidth > text.clientWidth) dock.dataset.spark = 'off'; // last resort: the little star makes room
};
addEventListener('resize', () => document.querySelectorAll('.hf-dock').forEach(window.hfFit));
