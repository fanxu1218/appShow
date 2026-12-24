'use strict';

// AppGallery can open the detail page on HarmonyOS. Other devices use the on-page QR guide.
const harmony = navigator.userAgent.match(/\b(?:OpenHarmony|HarmonyOS)[ /](\d+)/i);
if (harmony && Number(harmony[1]) >= 5) {
  for (const link of document.querySelectorAll('[data-appgallery]')) {
    link.href = link.dataset.appgallery;
    link.querySelector('[aria-hidden]').textContent = '↗';
  }
  for (const note of document.querySelectorAll('[data-appgallery-note]')) {
    note.hidden = false;
  }
  const guide = document.getElementById('market-guide');
  const direct = document.getElementById('market-direct');
  if (guide && direct) {
    guide.hidden = true;
    direct.hidden = false;
  }
}
