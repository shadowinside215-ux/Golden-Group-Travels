import * as THREE from 'three';
import { WORLD_CITY_SLIDES } from '../assets/destinations';
import {
  PRIMARY_HERO_SLIDE_INDICES,
  SECONDARY_HERO_SLIDE_INDICES,
  getCachedImage,
  loadDecodedImage
} from '../utils/heroPreload';

export interface DestinationDioramaRig {
  group: THREE.Group;
  update: (
    time: number,
    revealProgress: number,
    autoCityCurrIdx: number,
    autoCityNextIdx: number,
    autoMix: number,
    autoActive: number,
    delta: number
  ) => void;
  setStageSpan: (width: number, height: number) => void;
  isSlideLoaded: (index: number) => boolean;
  primaryReadyPromise: Promise<void>;
  dispose: () => void;
}

const SLIDE_PALETTES: [string, string, string][] = [
  ['#163b63', '#4f86a8', '#e8d4a6'], // Swiss Alps: alpine sky -> turquoise glacier -> sunlit gold
  ['#1a2748', '#7d4f60', '#e5b87b'], // Paris: twilight blue -> rose dusk -> golden glow
  ['#0f1f3d', '#3e4259', '#d8a64d'], // Makkah: night navy -> warm stone -> sacred gold
  ['#133357', '#4a6b8a', '#deb26d'], // Istanbul: Bosphorus blue -> evening haze -> sunset gold
  ['#124f73', '#2d8aa6', '#ead6a8'], // Mediterranean: azure sky -> turquoise sea -> warm coast
  ['#162f52', '#527394', '#e3b566']  // Dubai: twilight marina -> emerald teal -> golden skyline
];

/**
 * Generates an instant (0ms network) warm scenic sky/horizon texture so WebGL
 * NEVER renders a black rectangle while a photograph is downloading.
 */
function createWarmHorizonPlaceholderTexture(slideIndex: number): THREE.CanvasTexture {
  const [topColor, midColor, lowColor] =
    SLIDE_PALETTES[slideIndex % SLIDE_PALETTES.length] ?? SLIDE_PALETTES[0];
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 36;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0.0, topColor);
    grad.addColorStop(0.54, midColor);
    grad.addColorStop(1.0, lowColor);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const glow = ctx.createRadialGradient(
      canvas.width * 0.5,
      canvas.height * 0.62,
      2,
      canvas.width * 0.5,
      canvas.height * 0.62,
      canvas.width * 0.6
    );
    glow.addColorStop(0, 'rgba(252, 237, 162, 0.34)');
    glow.addColorStop(1, 'rgba(252, 237, 162, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

function createSoftCloudTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    const blobs = [
      [0.5, 0.54, 0.36, 0.55],
      [0.35, 0.56, 0.28, 0.45],
      [0.66, 0.55, 0.28, 0.45],
      [0.47, 0.42, 0.27, 0.5],
      [0.58, 0.46, 0.24, 0.42]
    ];
    blobs.forEach(([cx, cy, r, a]) => {
      const grad = ctx.createRadialGradient(
        size * cx,
        size * cy,
        0,
        size * cx,
        size * cy,
        size * r
      );
      grad.addColorStop(0.0, `rgba(255, 251, 244, ${a})`);
      grad.addColorStop(0.55, `rgba(248, 241, 228, ${a * 0.45})`);
      grad.addColorStop(1.0, 'rgba(248, 241, 228, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(size * cx, size * cy, size * r, 0, Math.PI * 2);
      ctx.fill();
    });
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Creates a GPU shader that:
 * 1. During paper tearing (uAutoActive = 0), reveals a 3-destination scenic triptych (Swiss Alps, Mediterranean, Makkah).
 * 2. After the airplane exits (uAutoActive -> 1), smoothly crossfades between randomized world cities (uTexAutoCurr -> uTexAutoNext).
 */
function createLandscapeBlendMaterial(
  texAlps: THREE.Texture,
  texMakkah: THREE.Texture,
  texMed: THREE.Texture
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTexAlps: { value: texAlps },
      uTexMakkah: { value: texMakkah },
      uTexMed: { value: texMed },
      uTexAutoCurr: { value: texAlps },
      uTexAutoNext: { value: texAlps },
      uTime: { value: 0 },
      uReveal: { value: 0 },
      uAutoActive: { value: 0 },
      uAutoMix: { value: 0 }
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 pos = position;
        // Gentle panoramic theater arc so horizon wraps in 3D depth
        float cx = (uv.x - 0.5) * 2.0;
        pos.z += (cx * cx) * 0.85;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uTexAlps;
      uniform sampler2D uTexMakkah;
      uniform sampler2D uTexMed;
      uniform sampler2D uTexAutoCurr;
      uniform sampler2D uTexAutoNext;
      uniform float uTime;
      uniform float uReveal;
      uniform float uAutoActive;
      uniform float uAutoMix;
      varying vec2 vUv;

      void main() {
        vec2 driftA = vec2(sin(uTime * 0.08) * 0.007, 0.0);
        vec2 driftB = vec2(-sin(uTime * 0.07) * 0.006, 0.0);

        // Triptych coordinates during initial paper tear
        vec2 uvAlpsPan = clamp(vec2(vUv.x, (vUv.y - 0.24) / 0.76) + driftA, 0.0, 1.0);
        vec2 uvMedPan  = clamp(vec2(vUv.x * 1.38, vUv.y * 1.48) + driftB, 0.0, 1.0);
        vec2 uvMakPan  = clamp(vec2((vUv.x - 0.30) * 1.42, vUv.y * 1.52) + driftA, 0.0, 1.0);

        vec3 colAlps = texture2D(uTexAlps, uvAlpsPan).rgb;
        vec3 colMed  = texture2D(uTexMed,  uvMedPan).rgb;
        vec3 colMak  = texture2D(uTexMakkah, uvMakPan).rgb;

        float wTop = smoothstep(0.32, 0.62, vUv.y);
        float wLeft = (1.0 - smoothstep(0.36, 0.60, vUv.x)) * (1.0 - smoothstep(0.42, 0.68, vUv.y));
        float wRight = smoothstep(0.40, 0.64, vUv.x) * (1.0 - smoothstep(0.42, 0.68, vUv.y));
        float sumW = max(0.001, wTop + wLeft + wRight);
        vec3 panColor = (colAlps * wTop + colMed * wLeft + colMak * wRight) / sumW;

        // Subtle Ken Burns gentle pan/zoom when auto-cycling world cities
        float zoom = 1.0 - 0.035 * (0.5 + 0.5 * sin(uTime * 0.25));
        vec2 uvCity = clamp((vUv - 0.5) * zoom + 0.5 + driftA * 0.8, 0.0, 1.0);
        vec3 colCurr = texture2D(uTexAutoCurr, uvCity).rgb;
        vec3 colNext = texture2D(uTexAutoNext, uvCity).rgb;
        vec3 autoColor = mix(colCurr, colNext, smoothstep(0.0, 1.0, uAutoMix));

        vec3 finalRgb = mix(panColor, autoColor, uAutoActive);

        // Warm golden atmospheric glow
        float vignette = smoothstep(0.0, 0.14, uReveal);
        vec3 sunGlow = vec3(1.0, 0.94, 0.80) * 0.05 * (1.0 - vUv.y) * smoothstep(0.35, 0.65, vUv.x);
        finalRgb = finalRgb * mix(0.86, 1.03, vignette) + sunGlow;

        gl_FragColor = vec4(finalRgb, 1.0);
      }
    `
  });
}

export function createDestinationDiorama(maxAnisotropy: number): DestinationDioramaRig {
  const group = new THREE.Group();
  group.name = 'DestinationsDiorama';

  let isDisposed = false;

  const createImageTexture = (img: HTMLImageElement): THREE.Texture => {
    const tex = new THREE.Texture(img);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAnisotropy;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = true;
    tex.needsUpdate = true;
    return tex;
  };

  // Start immediately with either already-decoded cached images or warm scenic placeholders (NEVER black)
  const slideLoadedFlags: boolean[] = WORLD_CITY_SLIDES.map(() => false);
  const cityTextures: THREE.Texture[] = WORLD_CITY_SLIDES.map((slide, idx) => {
    const cached = getCachedImage(slide.image);
    if (cached) {
      slideLoadedFlags[idx] = true;
      return createImageTexture(cached);
    }
    return createWarmHorizonPlaceholderTexture(idx);
  });

  const cloudTex = createSoftCloudTexture();

  // 1. Main Panorama Backdrop Curtain behind the paper
  const backdropGeo = new THREE.PlaneGeometry(1, 1, 48, 24);
  const backdropMat = createLandscapeBlendMaterial(
    cityTextures[0],
    cityTextures[2],
    cityTextures[4]
  );
  const backdropMesh = new THREE.Mesh(backdropGeo, backdropMat);
  backdropMesh.position.set(0, 0, -4.4);
  group.add(backdropMesh);

  // 2. Fore-depth Floating 3D Destination Relief Cards during reveal phase
  const makeParallaxCard = (tex: THREE.Texture, x: number, y: number, z: number) => {
    const cardGeo = new THREE.PlaneGeometry(5.6, 3.3, 1, 1);
    const cardMat = new THREE.ShaderMaterial({
      uniforms: {
        uMap: { value: tex },
        uOpacity: { value: 0.0 }
      },
      transparent: true,
      depthWrite: false,
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D uMap;
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          vec4 c = texture2D(uMap, vUv);
          vec2 d = (vUv - 0.5) * 2.0;
          float mask = smoothstep(1.0, 0.35, length(d));
          gl_FragColor = vec4(c.rgb, mask * uOpacity);
        }
      `
    });
    const mesh = new THREE.Mesh(cardGeo, cardMat);
    mesh.position.set(x, y, z);
    group.add(mesh);
    return { mesh, geo: cardGeo, mat: cardMat };
  };

  const medLayer = makeParallaxCard(cityTextures[4], -3.5, -1.65, -2.9);
  const makkahLayer = makeParallaxCard(cityTextures[2], 3.5, -1.6, -2.7);
  const alpsLayer = makeParallaxCard(cityTextures[0], 0.0, 1.15, -3.3);

  const applySlideTexture = (idx: number, img: HTMLImageElement) => {
    if (isDisposed) return;
    const prevTex = cityTextures[idx];
    const nextTex = createImageTexture(img);
    cityTextures[idx] = nextTex;
    slideLoadedFlags[idx] = true;

    if (idx === 0) {
      backdropMat.uniforms.uTexAlps.value = nextTex;
      alpsLayer.mat.uniforms.uMap.value = nextTex;
    } else if (idx === 2) {
      backdropMat.uniforms.uTexMakkah.value = nextTex;
      makkahLayer.mat.uniforms.uMap.value = nextTex;
    } else if (idx === 4) {
      backdropMat.uniforms.uTexMed.value = nextTex;
      medLayer.mat.uniforms.uMap.value = nextTex;
    }

    if (prevTex && prevTex !== nextTex) {
      prevTex.dispose();
    }
  };

  // Load the 3 primary triptych scenes FIRST at high priority, then load the remaining 3 city slides
  const primaryPromises = PRIMARY_HERO_SLIDE_INDICES.map((idx) => {
    if (slideLoadedFlags[idx]) return Promise.resolve();
    const url = WORLD_CITY_SLIDES[idx]?.image;
    if (!url) return Promise.resolve();
    return loadDecodedImage(url, 'high')
      .then((img) => applySlideTexture(idx, img))
      .catch(() => undefined);
  });

  const primaryReadyPromise = Promise.all(primaryPromises).then(() => {
    if (isDisposed) return;
    SECONDARY_HERO_SLIDE_INDICES.forEach((idx) => {
      if (slideLoadedFlags[idx]) return;
      const url = WORLD_CITY_SLIDES[idx]?.image;
      if (!url) return;
      loadDecodedImage(url, 'low')
        .then((img) => applySlideTexture(idx, img))
        .catch(() => undefined);
    });
  });

  // 3. Instanced Volumetric Cloud Puffs between landscapes & paper
  const cloudCount = 34;
  const cloudGeo = new THREE.PlaneGeometry(3.2, 1.8);
  const cloudMat = new THREE.MeshBasicMaterial({
    map: cloudTex,
    transparent: true,
    opacity: 0.4,
    depthWrite: false
  });
  const cloudInstanced = new THREE.InstancedMesh(cloudGeo, cloudMat, cloudCount);
  cloudInstanced.frustumCulled = false;

  const cloudSeeds: {
    baseX: number;
    baseY: number;
    z: number;
    scale: number;
    speed: number;
  }[] = [];

  const dummy = new THREE.Object3D();
  for (let i = 0; i < cloudCount; i++) {
    const baseX = (Math.random() - 0.5) * 18;
    const baseY = -2.8 + Math.random() * 6.4;
    const z = -2.3 + Math.random() * 1.9;
    const scale = 0.75 + Math.random() * 1.15;
    const speed = (0.12 + Math.random() * 0.16) * (i % 2 === 0 ? 1 : -1);
    cloudSeeds.push({ baseX, baseY, z, scale, speed });
  }
  group.add(cloudInstanced);

  // 4. Warm Sunlit Golden Atmospheric Dust Motes
  const dustCount = 90;
  const dustPositions = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPositions[i * 3] = (Math.random() - 0.5) * 18;
    dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
    dustPositions[i * 3 + 2] = -2.5 + Math.random() * 5.2;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  const dustMat = new THREE.PointsMaterial({
    color: 0xfceda2,
    size: 0.055,
    transparent: true,
    opacity: 0.5,
    depthWrite: false
  });
  const dustPoints = new THREE.Points(dustGeo, dustMat);
  group.add(dustPoints);

  let smoothAutoActive = 0;

  return {
    group,
    primaryReadyPromise,
    isSlideLoaded: (index: number) => Boolean(slideLoadedFlags[index]),
    update: (time, revealProgress, autoCurrIdx, autoNextIdx, autoMix, autoActive, delta) => {
      const dt = Math.min(0.05, Math.max(0.001, delta));
      smoothAutoActive = THREE.MathUtils.damp(smoothAutoActive, autoActive, 2.2, dt);

      const safeCurr = Math.abs(autoCurrIdx) % cityTextures.length;
      const safeNext = Math.abs(autoNextIdx) % cityTextures.length;

      backdropMat.uniforms.uTime.value = time;
      backdropMat.uniforms.uReveal.value = revealProgress;
      backdropMat.uniforms.uTexAutoCurr.value = cityTextures[safeCurr];
      backdropMat.uniforms.uTexAutoNext.value = cityTextures[safeNext];
      backdropMat.uniforms.uAutoMix.value = autoMix;
      backdropMat.uniforms.uAutoActive.value = smoothAutoActive;

      // Subtle relief parallax layers during & just after tearing, fading smoothly into full-city mode
      const layerVis =
        THREE.MathUtils.smoothstep(revealProgress, 0.25, 0.72) * (1.0 - smoothAutoActive);
      medLayer.mat.uniforms.uOpacity.value = layerVis * 0.42;
      makkahLayer.mat.uniforms.uOpacity.value = layerVis * 0.44;
      alpsLayer.mat.uniforms.uOpacity.value = layerVis * 0.36;

      for (let i = 0; i < cloudCount; i++) {
        const s = cloudSeeds[i];
        const wrappedX = (((s.baseX + time * s.speed + 10) % 20) + 20) % 20 - 10;
        dummy.position.set(
          wrappedX,
          s.baseY + Math.sin(time * 0.4 + i) * 0.08,
          s.z
        );
        dummy.scale.set(s.scale, s.scale * 0.9, 1);
        dummy.updateMatrix();
        cloudInstanced.setMatrixAt(i, dummy.matrix);
      }
      cloudInstanced.instanceMatrix.needsUpdate = true;

      dustPoints.rotation.y = Math.sin(time * 0.06) * 0.05;
      dustPoints.position.y = Math.cos(time * 0.2) * 0.12;
    },
    setStageSpan: (width, height) => {
      const minW = width * 1.48;
      const minH = height * 1.48;
      const imgAspect = 16 / 9;
      let scaleW = minW;
      let scaleH = minH;
      if (minW / Math.max(0.01, minH) < imgAspect) {
        scaleH = minH;
        scaleW = minH * imgAspect;
      } else {
        scaleW = minW;
        scaleH = minW / imgAspect;
      }
      backdropMesh.scale.set(scaleW, scaleH, 1);
      medLayer.mesh.position.set(-width * 0.24, -height * 0.16, -2.9);
      makkahLayer.mesh.position.set(width * 0.24, -height * 0.15, -2.7);
      alpsLayer.mesh.position.set(0, height * 0.16, -3.3);
    },
    dispose: () => {
      isDisposed = true;
      backdropGeo.dispose();
      backdropMat.dispose();
      [medLayer, makkahLayer, alpsLayer].forEach((l) => {
        l.geo.dispose();
        l.mat.dispose();
      });
      cloudGeo.dispose();
      cloudMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      cityTextures.forEach((tex) => tex.dispose());
      cloudTex.dispose();
    }
  };
}
