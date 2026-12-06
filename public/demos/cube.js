/* global document, window, URLSearchParams, ResizeObserver, requestAnimationFrame */
// Independent 54-sticker integer model. No product engine, solvers or models bundled.
(() => {
  const params = new URLSearchParams(window.location.search);
  const en = params.get('lang') === 'en';
  document.documentElement.lang = en ? 'en' : 'tr';
  document.documentElement.dataset.theme =
    params.get('theme') === 'dark' ? 'dark' : 'light';
  document.title = 'KüpÇöz — 3×3×3';
  document.querySelector('#help').textContent = en
    ? 'Drag a face to turn a layer. Drag the background to orbit; scroll to zoom.'
    : 'Katmanı çevirmek için bir yüzü, kamerayı döndürmek için boşluğu sürükleyin. Tekerlekle yakınlaştırın.';
  document.querySelector('#keys').textContent = en
    ? 'Keyboard: U D L R F B turn faces; Shift reverses. Arrow keys orbit. +/− zoom. Home resets.'
    : 'Klavye: U D L R F B yüzleri çevirir; Shift tersine çevirir. Oklar kamerayı döndürür. +/− yakınlaştırır. Home sıfırlar.';
  const resetButton = document.querySelector('#reset');
  resetButton.setAttribute('aria-label', en ? 'Reset cube' : 'Küpü sıfırla');
  const stage = document.querySelector('.stage');
  stage.setAttribute(
    'aria-label',
    en
      ? 'Interactive 3D cube. Keyboard help follows.'
      : 'Etkileşimli 3B küp. Klavye yardımı aşağıdadır.',
  );
  const faces = [
    { name: 'U', axis: 1, sign: 1, color: '#f6f3e9', tilt: 'rotateX(90deg)' },
    { name: 'D', axis: 1, sign: -1, color: '#ffd32c', tilt: 'rotateX(-90deg)' },
    { name: 'L', axis: 0, sign: -1, color: '#ff831d', tilt: 'rotateY(-90deg)' },
    { name: 'R', axis: 0, sign: 1, color: '#de3542', tilt: 'rotateY(90deg)' },
    { name: 'F', axis: 2, sign: 1, color: '#14a46b', tilt: '' },
    { name: 'B', axis: 2, sign: -1, color: '#2378d5', tilt: 'rotateY(180deg)' },
  ];
  const cube = document.querySelector('.cube');
  const slots = [];
  faces.forEach((face, color) => {
    for (let a = -1; a <= 1; a++) {
      for (let b = -1; b <= 1; b++) {
        const position =
          face.axis === 0
            ? [face.sign, a, b]
            : face.axis === 1
              ? [a, face.sign, b]
              : [a, b, face.sign];
        const normal = [0, 0, 0];
        normal[face.axis] = face.sign;
        const tile = document.createElement('span');
        tile.className = 'sticker';
        tile.dataset.slot = String(slots.length);
        tile.style.transform = `translate3d(${position[0] * 52 + normal[0] * 26}px,${-position[1] * 52 - normal[1] * 26}px,${position[2] * 52 + normal[2] * 26}px) ${face.tilt}`;
        cube.append(tile);
        slots.push({ position, normal, color, tile });
      }
    }
  });
  const same = (a, b) => a.every((value, index) => value === b[index]);
  let stickers;
  let moves = 0;
  let zoom = 1;
  let pitch = -24;
  let yaw = -32;
  const camera = () => {
    cube.style.transform = `scale(${zoom}) rotateX(${pitch}deg) rotateY(${yaw}deg)`;
    cube.dataset.camera = `${pitch},${yaw},${zoom}`;
  };
  const render = () => {
    const colors = slots.map((slot) => {
      const sticker = stickers.find(
        (item) =>
          same(item.position, slot.position) && same(item.normal, slot.normal),
      );
      slot.tile.style.setProperty('--color', faces[sticker.color].color);
      slot.tile.dataset.color = String(sticker.color);
      return sticker.color;
    });
    const solved = colors.every((color, index) => color === slots[index].color);
    cube.dataset.state = colors.join('');
    cube.dataset.solved = String(solved);
    cube.dataset.moves = String(moves);
    document.querySelector('#state').textContent = en
      ? solved
        ? 'Solved cube'
        : 'Mixed cube'
      : solved
        ? 'Çözülmüş küp'
        : 'Karışık küp';
  };
  const reset = () => {
    stickers = slots.map(({ position, normal, color }) => ({
      position: [...position],
      normal: [...normal],
      color,
    }));
    moves = 0;
    render();
  };
  // A 90-degree integer rotation preserves cubie positions and all sticker normals.
  const quarter = (vector, axis, direction) => {
    const [x, y, z] = vector;
    if (axis === 0) return [x, -direction * z, direction * y];
    if (axis === 1) return [direction * z, y, -direction * x];
    return [-direction * y, direction * x, z];
  };
  const applyTurn = (axis, layer, direction) => {
    stickers.forEach((sticker) => {
      if (sticker.position[axis] === layer) {
        sticker.position = quarter(sticker.position, axis, direction);
        sticker.normal = quarter(sticker.normal, axis, direction);
      }
    });
    moves++;
    render();
  };

  let busy = false,
    drag;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const rotateLayer = (axis, layer, direction) => {
    if (busy) return;
    busy = true;
    cube.dataset.turning = 'true';
    const group = document.createElement('div');
    group.className = 'turn-layer';
    const tiles = slots
      .filter((slot) => slot.position[axis] === layer)
      .map((slot) => slot.tile);
    tiles.forEach((tile) => group.append(tile));
    cube.append(group);
    const cssAxis = ['X', 'Y', 'Z'][axis];
    const angle = direction * (axis === 1 ? 90 : -90);
    const animation = group.animate(
      [
        { transform: `rotate${cssAxis}(0deg)` },
        { transform: `rotate${cssAxis}(${angle}deg)` },
      ],
      {
        duration: reduced.matches ? 0 : 180,
        easing: 'ease-out',
        fill: 'forwards',
      },
    );
    animation.finished.finally(() => {
      tiles.forEach((tile) => cube.append(tile));
      group.remove();
      applyTurn(axis, layer, direction);
      busy = false;
      cube.dataset.turning = 'false';
    });
  };
  // Project a mathematical cube direction through the same CSS camera rotations.
  const project = (vector) => {
    const [x, y, z] = [vector[0], -vector[1], vector[2]];
    const ry = (yaw * Math.PI) / 180,
      rx = (pitch * Math.PI) / 180;
    const xx = Math.cos(ry) * x + Math.sin(ry) * z;
    const zz = -Math.sin(ry) * x + Math.cos(ry) * z;
    return [xx, Math.cos(rx) * y - Math.sin(rx) * zz];
  };
  const cross = (a, b) => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
  stage.addEventListener('pointerdown', (event) => {
    if (!ready || busy || event.button !== 0 || drag) return;
    const tile = event.target.closest('.sticker');
    drag = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      pitch,
      yaw,
      slot: tile ? slots[Number(tile.dataset.slot)] : undefined,
    };
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener('pointermove', (event) => {
    if (!drag || drag.id !== event.pointerId || drag.slot) return;
    yaw = drag.yaw + (event.clientX - drag.x) * 0.45;
    pitch = Math.max(
      -75,
      Math.min(75, drag.pitch - (event.clientY - drag.y) * 0.45),
    );
    camera();
  });
  const finish = (event) => {
    if (!drag || drag.id !== event.pointerId) return;
    const gesture = drag;
    drag = undefined;
    if (stage.hasPointerCapture(event.pointerId))
      stage.releasePointerCapture(event.pointerId);
    if (event.type !== 'pointerup' || !gesture.slot || busy) return;
    const delta = [event.clientX - gesture.x, event.clientY - gesture.y];
    if (Math.hypot(...delta) < 18) return;
    const slot = gesture.slot;
    const tangents = [0, 1, 2]
      .filter((axis) => slot.normal[axis] === 0)
      .map((axis) => {
        const vector = [0, 0, 0];
        vector[axis] = 1;
        const screen = project(vector);
        const length = Math.hypot(...screen);
        return {
          vector,
          score:
            (delta[0] * screen[0] + delta[1] * screen[1]) /
            Math.max(0.001, length),
        };
      });
    const chosen = tangents.sort(
      (a, b) => Math.abs(b.score) - Math.abs(a.score),
    )[0];
    const rotation = cross(slot.normal, chosen.vector);
    const axis = rotation.findIndex((value) => value !== 0);
    rotateLayer(
      axis,
      slot.position[axis],
      Math.sign(chosen.score) * rotation[axis],
    );
  };
  stage.addEventListener('pointerup', finish);
  stage.addEventListener('pointercancel', finish);
  stage.addEventListener('lostpointercapture', () => {
    drag = undefined;
  });
  stage.addEventListener(
    'wheel',
    (event) => {
      if (!ready) return;
      event.preventDefault();
      zoom = Math.max(0.75, Math.min(1.5, zoom - event.deltaY * 0.001));
      camera();
    },
    { passive: false },
  );
  stage.addEventListener('keydown', (event) => {
    if (!ready || busy || event.ctrlKey || event.altKey || event.metaKey)
      return;
    const face = faces.find((face) => face.name === event.key.toUpperCase());
    if (face) {
      event.preventDefault();
      rotateLayer(face.axis, face.sign, face.sign * (event.shiftKey ? 1 : -1));
      return;
    }
    if (event.key === 'Home') {
      event.preventDefault();
      restore();
    } else if (event.key.startsWith('Arrow')) {
      event.preventDefault();
      if (event.key === 'ArrowLeft') yaw -= 15;
      if (event.key === 'ArrowRight') yaw += 15;
      if (event.key === 'ArrowUp') pitch = Math.max(-75, pitch - 15);
      if (event.key === 'ArrowDown') pitch = Math.min(75, pitch + 15);
      camera();
    } else if (['+', '-', '='].includes(event.key)) {
      event.preventDefault();
      zoom = Math.max(
        0.75,
        Math.min(1.5, zoom + (event.key === '-' ? -0.1 : 0.1)),
      );
      camera();
    }
  });
  const restore = () => {
    if (busy) return;
    drag = undefined;
    reset();
    pitch = -24;
    yaw = -32;
    zoom = 1;
    camera();
  };
  resetButton.addEventListener('click', restore);
  let ready = false;
  reset();
  camera();
  ready = true;
  resetButton.disabled = false;
  stage.setAttribute('aria-busy', 'false');
  cube.dataset.ready = 'true';
  cube.dataset.turning = 'false';
  // No perpetual render loop: CSS composites only camera gestures/180ms turns.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) drag = undefined;
  });
  const reportHeight = () =>
    window.parent.postMessage(
      {
        type: 'portfolio-cube-height',
        height: document.body.getBoundingClientRect().height,
      },
      '*',
    );
  new ResizeObserver(reportHeight).observe(document.body);
  requestAnimationFrame(reportHeight);
})();
