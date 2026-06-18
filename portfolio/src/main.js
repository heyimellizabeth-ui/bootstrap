import './style.css';
import { renderContent } from './content.js';
import { initScene } from './scene.js';
import { initAnimations } from './animations.js';

renderContent();
initScene(document.querySelector('#hero-canvas'));
initAnimations();
