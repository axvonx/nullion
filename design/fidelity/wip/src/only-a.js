// one presentation alone, to measure what it weighs
import { mountStage } from './stage.js'; import scene from './letters.js';
export const mount = (canvas, o = {}) => mountStage(canvas, scene, o);
