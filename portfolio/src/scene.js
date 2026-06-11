import {
  Group,
  IcosahedronGeometry,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  BufferGeometry,
  Float32BufferAttribute,
  Scene,
  WebGLRenderer,
} from 'three';

const lerp = (a, b, t) => a + (b - a) * t;

export function initScene(canvas) {
  const scene = new Scene();
  const camera = new PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.z = 4;

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const geometry = new IcosahedronGeometry(1.4, 1);
  const wireMaterial = new MeshBasicMaterial({
    color: 0xff4b4b,
    wireframe: true,
    transparent: true,
    opacity: 0.7,
  });
  const dotsMaterial = new PointsMaterial({
    color: 0xf6f6f6,
    size: 0.035,
    transparent: true,
  });
  const shape = new Group();
  shape.add(new Mesh(geometry, wireMaterial));
  shape.add(new Points(geometry, dotsMaterial));
  shape.position.x = 1.1;
  scene.add(shape);

  const starPositions = new Float32Array(400 * 3);
  for (let i = 0; i < starPositions.length; i++) {
    starPositions[i] = (Math.random() - 0.5) * 14;
  }
  const starGeometry = new BufferGeometry();
  starGeometry.setAttribute('position', new Float32BufferAttribute(starPositions, 3));
  const stars = new Points(
    starGeometry,
    new PointsMaterial({ color: 0x8a8a8a, size: 0.015, transparent: true, opacity: 0.6 })
  );
  scene.add(stars);

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    shape.position.x = w > 768 ? 1.1 : 0;
  }
  resize();

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    renderer.render(scene, camera);
    return;
  }

  window.addEventListener('resize', resize);

  const pointer = { x: 0, y: 0 };
  window.addEventListener('pointermove', (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  });

  function tick(time) {
    const scroll = Math.min(window.scrollY / window.innerHeight, 1);

    shape.rotation.y = lerp(shape.rotation.y, pointer.x * 0.6 + time * 0.0001, 0.05);
    shape.rotation.x = lerp(shape.rotation.x, pointer.y * 0.4, 0.05);
    stars.rotation.y = time * 0.00002;

    camera.position.z = lerp(camera.position.z, 4 + scroll * 2, 0.1);
    wireMaterial.opacity = 0.7 * (1 - scroll);
    dotsMaterial.opacity = 1 - scroll;

    renderer.render(scene, camera);
  }
  renderer.setAnimationLoop(tick);

  // Stop rendering entirely once the hero is scrolled out of view.
  new IntersectionObserver(([entry]) => {
    renderer.setAnimationLoop(entry.isIntersecting ? tick : null);
  }).observe(canvas);
}
