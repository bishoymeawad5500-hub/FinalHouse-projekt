
import * as THREE from
  "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

import { OrbitControls } from
  "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/controls/OrbitControls.js";


// ==================================
// STARTA 3D-MODELLEN
// ==================================

const container = document.getElementById("house3d");

if (container) {

  // SCEN

  const scene = new THREE.Scene();

  scene.background = new THREE.Color("#e9e9e5");


  // KAMERA

  const camera = new THREE.PerspectiveCamera(
    40,
    container.clientWidth / container.clientHeight,
    0.1,
    2000
  );

  camera.position.set(33, 25, 38);


  // RENDERARE

  const renderer = new THREE.WebGLRenderer({
    antialias: true
  });

  renderer.setSize(
    container.clientWidth,
    container.clientHeight
  );

  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
  );

  renderer.shadowMap.enabled = true;

  renderer.shadowMap.type =
    THREE.PCFSoftShadowMap;

  renderer.outputColorSpace =
    THREE.SRGBColorSpace;

  container.appendChild(renderer.domElement);


  // ==================================
  // KAMERAKONTROLLER
  // ==================================

  const controls = new OrbitControls(
    camera,
    renderer.domElement
  );

  controls.enableDamping = true;

  controls.dampingFactor = 0.06;

  controls.enableZoom = true;

  controls.enablePan = true;

  controls.minDistance = 12;

  controls.maxDistance = 100;

  controls.maxPolarAngle = Math.PI / 2.05;


  // ==================================
  // LJUS
  // ==================================

  const ambient = new THREE.AmbientLight(
    0xffffff,
    1.5
  );

  scene.add(ambient);


  const sunlight = new THREE.DirectionalLight(
    0xffffff,
    2.4
  );

  sunlight.position.set(30, 45, 25);

  sunlight.castShadow = true;

  sunlight.shadow.mapSize.width = 2048;

  sunlight.shadow.mapSize.height = 2048;

  scene.add(sunlight);


  // ==================================
  // MATERIAL
  // ==================================

  const materials = {

    white: new THREE.MeshStandardMaterial({
      color: "#efefec",
      roughness: 0.85
    }),

    concrete: new THREE.MeshStandardMaterial({
      color: "#777b7d",
      roughness: 0.9
    }),

    dark: new THREE.MeshStandardMaterial({
      color: "#303436",
      roughness: 0.8
    }),

    glass: new THREE.MeshPhysicalMaterial({
      color: "#91b6bf",
      roughness: 0.12,
      metalness: 0.15,
      transparent: true,
      opacity: 0.55
    }),

    wood: new THREE.MeshStandardMaterial({
      color: "#9b704d",
      roughness: 0.85
    }),

    green: new THREE.MeshStandardMaterial({
      color: "#526c51",
      roughness: 1
    }),

    ground: new THREE.MeshStandardMaterial({
      color: "#c5c4bc",
      roughness: 1
    }),

    grass: new THREE.MeshStandardMaterial({
      color: "#87917a",
      roughness: 1
    }),

    black: new THREE.MeshStandardMaterial({
      color: "#202324",
      roughness: 0.8
    })

  };


  // ==================================
  // HUSGRUPP
  // ==================================

  const house = new THREE.Group();

  scene.add(house);


  // ==================================
  // FUNKTION FÖR ATT SKAPA BOXAR
  // ==================================

  function createBox(
    width,
    height,
    depth,
    x,
    y,
    z,
    material,
    parent = house
  ) {

    const geometry = new THREE.BoxGeometry(
      width,
      height,
      depth
    );

    const object = new THREE.Mesh(
      geometry,
      material
    );

    object.position.set(x, y, z);

    object.castShadow = true;

    object.receiveShadow = true;

    parent.add(object);

    return object;

  }


  // ==================================
  // TOMT OCH TRÄDGÅRD
  // ==================================

  // Tomtens underlag

  createBox(
    45, 0.3, 42,
    0, -0.65, 0,
    materials.ground,
    scene
  );


  // Trädgård: 15 x 20 = 300 m²

  createBox(
    15, 0.12, 20,
    -15, -0.43, 3,
    materials.grass,
    scene
  );


  // Trädgårdsgång

  createBox(
    2, 0.15, 13,
    -8, -0.32, 2,
    materials.concrete,
    scene
  );


  // ==================================
  // NEDERVÅNING
  // 10 x 12 = 120 m²
  // ==================================

  // Golv

  createBox(
    10, 0.45, 12,
    0, 0, 0,
    materials.concrete
  );


  // Väggar

  createBox(
    10, 3.2, 0.25,
    0, 1.8, -6,
    materials.white
  );

  createBox(
    10, 3.2, 0.25,
    0, 1.8, 6,
    materials.white
  );

  createBox(
    0.25, 3.2, 12,
    -5, 1.8, 0,
    materials.white
  );

  createBox(
    0.25, 3.2, 12,
    5, 1.8, 0,
    materials.white
  );


  // Fasadens mörka detaljer

  createBox(
    10.5, 0.45, 0.5,
    0, 3.55, 6,
    materials.dark
  );


  // ==================================
  // FÖNSTER NEDERVÅNING
  // ==================================

  for (let i = 0; i < 4; i++) {

    createBox(
      1.8, 2.1, 0.08,
      -3.7 + i * 2.4,
      1.8,
      6.15,
      materials.glass
    );

  }


  // Sidofönster

  createBox(
    0.08, 2.1, 3,
    5.15, 1.8, 0,
    materials.glass
  );


  // ==================================
  // ÖVERVÅNING
  // 20 x 24 = 480 m²
  // ==================================

  // Övre golvplatta

  createBox(
    20, 0.55, 24,
    0, 3.9, 0,
    materials.dark
  );


  // Övre väggar

  createBox(
    20, 3.2, 0.3,
    0, 5.75, -12,
    materials.white
  );

  createBox(
    20, 3.2, 0.3,
    0, 5.75, 12,
    materials.white
  );

  createBox(
    0.3, 3.2, 24,
    -10, 5.75, 0,
    materials.white
  );

  createBox(
    0.3, 3.2, 24,
    10, 5.75, 0,
    materials.white
  );


  // Övre fönsterrad

  for (let i = 0; i < 8; i++) {

    createBox(
      2.1, 2.1, 0.08,
      -8.1 + i * 2.3,
      5.7,
      12.2,
      materials.glass
    );

  }


  // Fönster på sidan

  for (let i = 0; i < 5; i++) {

    createBox(
      0.08, 2.1, 2.5,
      10.15,
      5.7,
      -8 + i * 4,
      materials.glass
    );

  }


  // ==================================
  // TAK
  // ==================================

  createBox(
    20.6, 0.45, 24.6,
    0, 7.55, 0,
    materials.concrete
  );


  // Takdetalj

  createBox(
    8, 0.15, 4,
    2, 7.85, -4,
    materials.white
  );


  // ==================================
  // TERRASS
  // ==================================

  createBox(
    13, 0.35, 5,
    0, 4.15, 14.5,
    materials.white
  );


  // Glasräcke

  createBox(
    12, 1, 0.12,
    0, 4.8, 17,
    materials.glass
  );

  createBox(
    0.12, 1, 5,
    -6, 4.8, 14.5,
    materials.glass
  );

  createBox(
    0.12, 1, 5,
    6, 4.8, 14.5,
    materials.glass
  );


  // ==================================
  // TRAPPA
  // ==================================

  for (let i = 0; i < 12; i++) {

    createBox(
      1.5,
      0.2,
      0.8,
      6,
      0.25 + i * 0.27,
      -5 + i * 0.65,
      materials.dark
    );

  }


  // Trappräcke

  createBox(
    0.12, 3.1, 7,
    6.8, 2, -1,
    materials.wood
  );


  // ==================================
  // UTEMÖBLER
  // ==================================

  // Bord

  createBox(
    2.8, 0.15, 1.1,
    -2, 4.45, 14,
    materials.wood
  );


  // Soffa

  createBox(
    3, 0.5, 1,
    3, 4.5, 15,
    materials.dark
  );


  // Bordben

  for (const x of [-3, -1]) {

    for (const z of [13.7, 14.3]) {

      createBox(
        0.1, 0.65, 0.1,
        x, 4.1, z,
        materials.wood
      );

    }

  }


  // ==================================
  // TRÄDGÅRDSTRÄD
  // ==================================

  function createTree(x, z) {

    createBox(
      0.35, 2.2, 0.35,
      x, 0.7, z,
      materials.wood,
      scene
    );

    const leaves = new THREE.Mesh(
      new THREE.SphereGeometry(1.3, 20, 20),
      materials.green
    );

    leaves.position.set(x, 2.5, z);

    leaves.castShadow = true;

    scene.add(leaves);

  }

  createTree(-19, -5);
  createTree(-11, 12);
  createTree(-20, 10);
  createTree(19, -12);
  createTree(19, 13);


  // ==================================
  // TRÄDGÅRDSBUSKAR
  // ==================================

  function createBush(x, z) {

    const bush = new THREE.Mesh(
      new THREE.SphereGeometry(0.65, 12, 12),
      materials.green
    );

    bush.position.set(x, 0.15, z);

    bush.scale.y = 0.65;

    scene.add(bush);

  }

  createBush(-20, 0);
  createBush(-20, 3);
  createBush(-20, 6);
  createBush(-13, 12);
  createBush(-10, 12);


  // ==================================
  // KAMERA VYER
  // ==================================

  controls.target.set(0, 3, 0);


  // ÅTERSTÄLL

  document.getElementById("resetHouse")
    .addEventListener("click", () => {

      camera.position.set(33, 25, 38);

      controls.target.set(0, 3, 0);

      controls.update();

    });


  // OVANIFRÅN

  document.getElementById("topView")
    .addEventListener("click", () => {

      camera.position.set(0, 65, 0.1);

      controls.target.set(0, 2, 0);

      controls.update();

    });


  // SIDOVY

  document.getElementById("sideView")
    .addEventListener("click", () => {

      camera.position.set(50, 15, 0);

      controls.target.set(0, 3, 0);

      controls.update();

    });


  // ==================================
  // RESPONSIV STORLEK
  // ==================================

  const resizeObserver = new ResizeObserver(() => {

    const width = container.clientWidth;

    const height = container.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;

    camera.updateProjectionMatrix();

    renderer.setSize(width, height);

  });

  resizeObserver.observe(container);


  // ==================================
  // ANIMATION
  // ==================================

  function animate() {

    requestAnimationFrame(animate);

    controls.update();

    renderer.render(scene, camera);

  }

  animate();

}
