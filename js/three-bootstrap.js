/**
 * Загрузчик Three.js.
 *
 * Подключается в index.html как <script type="module"> ДО js/main.js:
 * модульные скрипты без async выполняются в порядке следования в документе,
 * поэтому к моменту выполнения main.js глобальный window.THREE уже задан.
 *
 * Игровые модули получают THREE через обёртку js/modules/three.js (она читает
 * window.THREE) — это позволяет тестам подменять THREE заглушками.
 *
 * Сборка js/vendor/three/three.module.min.js — локальная (CSP Yandex Games),
 * пересобирается командой `npm run build:three` (см. tools/build-three.mjs).
 * Addons входят в тот же namespace: THREE.RoomEnvironment, THREE.EffectComposer,
 * THREE.RenderPass, THREE.UnrealBloomPass, THREE.OutputPass, THREE.mergeGeometries
 * (список — tools/three-entry.js).
 */
import * as THREE from './vendor/three/three.module.min.js';

window.THREE = THREE;
