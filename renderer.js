(() => {
  'use strict';

  const KEY_LABELS = Object.freeze(['A', 'S', 'D']);
  const soundUrl = new URL('./소스/청축/1.wav', window.location.href).href;
  const soundService = new window.SoundService(soundUrl);
  const keyGroup = document.querySelector('#key-group');
  const template = document.querySelector('#keycap-template');
  const scenes = [];

  soundService.prepare();

  function release(scene) {
    scene.classList.remove('is-pressed');
  }

  function createKeyCap(label) {
    const fragment = template.content.cloneNode(true);
    const scene = fragment.querySelector('.key-scene');
    const button = fragment.querySelector('.keycap');
    const keyContent = fragment.querySelector('.keycap-content');

    button.setAttribute('aria-label', `${label} 키`);
    keyContent.textContent = label;

    button.addEventListener('mousedown', (event) => {
      if (event.button !== 0) {
        return;
      }

      event.preventDefault();
      scene.classList.add('is-pressed');
      soundService.play();
    });

    button.addEventListener('mouseup', () => release(scene));
    button.addEventListener('mouseleave', () => release(scene));
    button.addEventListener('dragstart', (event) => event.preventDefault());

    scenes.push(scene);
    return fragment;
  }

  for (const label of KEY_LABELS) {
    keyGroup.append(createKeyCap(label));
  }

  window.addEventListener('mouseup', () => {
    for (const scene of scenes) {
      release(scene);
    }
  });

  window.addEventListener('blur', () => {
    for (const scene of scenes) {
      release(scene);
    }
  });
})();
