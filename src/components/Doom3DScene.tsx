import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';

export type Doom3DVariant =
  | 'hero-stage'
  | 'statue'
  | 'logo-relic'
  | 'footer-portal';

interface Doom3DSceneProps {
  variant?: Doom3DVariant;
  awakened?: boolean;
  interactiveSpinTick?: number;
  targetYaw?: number;
  className?: string;
}

const gltfPromiseCache = new Map<string, Promise<GLTF>>();

function loadCachedGLTF(url: string): Promise<GLTF> {
  let cached = gltfPromiseCache.get(url);
  if (!cached) {
    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    cached = loader.loadAsync(url);
    gltfPromiseCache.set(url, cached);
  }
  return cached;
}

function normalizeAndCenter(object: THREE.Object3D, targetSize: number) {
  const wrapper = new THREE.Group();
  wrapper.add(object);
  const box = new THREE.Box3().setFromObject(wrapper);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z, 0.001);
  const scale = targetSize / maxDim;
  object.scale.multiplyScalar(scale);
  object.position.sub(center.multiplyScalar(scale));
  return wrapper;
}

export function Doom3DScene({
  variant = 'logo-relic',
  awakened = false,
  interactiveSpinTick = 0,
  targetYaw = 0,
  className = '',
}: Doom3DSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const awakenedRef = useRef(awakened);
  const spinPulseRef = useRef(0);
  const targetYawRef = useRef(targetYaw);

  useEffect(() => {
    awakenedRef.current = awakened;
  }, [awakened]);

  useEffect(() => {
    if (interactiveSpinTick > 0) {
      spinPulseRef.current = 1;
    }
  }, [interactiveSpinTick]);

  useEffect(() => {
    targetYawRef.current = targetYaw;
  }, [targetYaw]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let disposed = false;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer | null = null;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 500;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.85;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(
      0,
      variant === 'statue' ? 0.15 : 0,
      variant === 'hero-stage' ? 6.8 : variant === 'statue' ? 5.6 : 5.2
    );

    const ambient = new THREE.AmbientLight(0x28352d, 1.15);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xe8e5dc, 2.7);
    keyLight.position.set(3.2, 4.5, 6.0);
    scene.add(keyLight);

    const doomRim = new THREE.PointLight(0x83b58a, 15, 22);
    doomRim.position.set(-3.4, 2.0, 2.5);
    scene.add(doomRim);

    const emeraldFill = new THREE.PointLight(0x426b50, 9, 18);
    emeraldFill.position.set(0, -0.5, 3.2);
    scene.add(emeraldFill);

    const crimsonEdge = new THREE.PointLight(0x8e2028, 6.5, 16);
    crimsonEdge.position.set(4.0, -1.6, 2.2);
    scene.add(crimsonEdge);

    const logoArmorMat = new THREE.MeshStandardMaterial({
      color: 0xbac0bc,
      metalness: 0.88,
      roughness: 0.22,
    });

    const disposables: Array<{ dispose: () => void }> = [envTarget, logoArmorMat];

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const figureHolder = new THREE.Group();
    const logoHolder = new THREE.Group();
    const statueHolder = new THREE.Group();
    const portalHolder = new THREE.Group();
    rootGroup.add(figureHolder, logoHolder, statueHolder, portalHolder);

    const applyLogoMaterial = (group: THREE.Object3D) => {
      group.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          mesh.material = logoArmorMat;
        }
      });
    };

    const loadModels = async () => {
      try {
        if (variant === 'hero-stage') {
          const figureGltf = await loadCachedGLTF('/assets/models/doom-figure.glb');
          if (disposed) return;

          const figureClone = SkeletonUtils.clone(figureGltf.scene);
          // Face forward (+Z) toward viewer
          figureClone.rotation.y = Math.PI;
          // Sized cleanly (3.45 units) so full hooded head clears top header on laptop/desktop
          const figureNorm = normalizeAndCenter(figureClone, 3.45);
          figureHolder.add(figureNorm);
          figureHolder.position.set(0, -0.46, -3.2);
          figureHolder.scale.setScalar(0.01);
        } else if (variant === 'logo-relic') {
          const logoGltf = await loadCachedGLTF('/assets/models/doom-logo.glb');
          if (disposed) return;

          const logoClone = SkeletonUtils.clone(logoGltf.scene);
          applyLogoMaterial(logoClone);
          logoClone.rotation.x = Math.PI / 2;
          const logoNorm = normalizeAndCenter(logoClone, 2.95);
          logoHolder.add(logoNorm);
        } else if (variant === 'statue') {
          const statueGltf = await loadCachedGLTF('/assets/models/doom-statue.glb');
          if (disposed) return;

          const statueClone = SkeletonUtils.clone(statueGltf.scene);
          const statueNorm = normalizeAndCenter(statueClone, 3.7);
          statueHolder.add(statueNorm);
        } else if (variant === 'footer-portal') {
          const portalGltf = await loadCachedGLTF('/assets/models/doom-portal.glb');
          if (disposed) return;

          const portalClone = SkeletonUtils.clone(portalGltf.scene);
          // Model stands Y-upright (-0.48 base to +10.17 top) facing +X; turn -90 deg on Y to face +Z
          portalClone.rotation.y = -Math.PI / 2;
          const portalNorm = normalizeAndCenter(portalClone, 3.8);
          portalHolder.add(portalNorm);
        }
      } catch (err) {
        console.error('3D model load failed:', err);
      }
    };

    void loadModels();

    let pointerX = 0;
    let pointerY = 0;
    let isDragging = false;
    let dragStartX = 0;
    let manualYaw = 0;
    let circularLogoAngle = 0;

    let containerLeft = 0;
    let containerDocTop = 0;
    let containerW = width;
    let containerH = height;

    const measureContainer = () => {
      const r = container.getBoundingClientRect();
      containerLeft = r.left;
      containerDocTop = r.top + window.scrollY;
      containerW = r.width || container.clientWidth || 600;
      containerH = r.height || container.clientHeight || 500;
    };
    measureContainer();

    // Global viewport-normalized cursor tracking using ResizeObserver/scrollY (zero forced reflow)
    const onPointerMove = (e: MouseEvent) => {
      if (variant === 'hero-stage') {
        pointerX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
        pointerY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      } else if (containerW > 0 && containerH > 0) {
        const viewportTop = containerDocTop - window.scrollY;
        pointerX = Math.max(-1, Math.min(1, ((e.clientX - containerLeft) / containerW - 0.5) * 2));
        pointerY = Math.max(-1, Math.min(1, ((e.clientY - viewportTop) / containerH - 0.5) * 2));
      }
      if (isDragging) {
        manualYaw += (e.clientX - dragStartX) * 0.01;
        dragStartX = e.clientX;
      }
    };

    const onPointerDown = (e: MouseEvent) => {
      isDragging = true;
      dragStartX = e.clientX;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    container.addEventListener('mousedown', onPointerDown, { passive: true });
    window.addEventListener('mouseup', onPointerUp, { passive: true });

    const onResize = () => {
      if (!container || !renderer) return;
      measureContainer();
      camera.aspect = containerW / Math.max(containerH, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(containerW, containerH);
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);
    window.addEventListener('resize', onResize, { passive: true });

    let elapsed = 0;
    let lastTime = performance.now();
    let awakenBlend = 0;

    const renderFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!reducedMotion) {
        elapsed += dt;
      }

      const vh = window.innerHeight || 1;
      const viewportTop = containerDocTop - window.scrollY;
      const total = Math.max(vh + containerH, 1);
      const scrollRatio =
        variant === 'statue'
          ? Math.min(Math.max((vh - viewportTop) / total, 0), 1)
          : 0;

      let extraSpin = 0;
      if (spinPulseRef.current > 0.001) {
        extraSpin = spinPulseRef.current * Math.PI * 2;
        spinPulseRef.current *= 0.9;
      }

      if (variant === 'hero-stage') {
        const targetBlend = awakenedRef.current ? 1 : 0;
        awakenBlend += (targetBlend - awakenBlend) * 0.095;

        const spread = Math.min(2.1, Math.max(0.35, camera.aspect * 1.25));
        const figScale = 0.01 + awakenBlend * 0.99;
        figureHolder.scale.setScalar(figScale);
        figureHolder.position.z = -3.4 + awakenBlend * 4.2;
        figureHolder.position.x = awakenBlend * spread;
        // Brought slightly down (-0.42) so hood peak clears top bar cleanly
        figureHolder.position.y =
          -0.42 + (reducedMotion ? 0 : Math.sin(elapsed * 1.15) * 0.04);

        // Smooth responsive cursor look-tracking left/right & slight head tilt
        const desiredLookY = pointerX * 0.62 - 0.14;
        const desiredLookX = pointerY * 0.24;
        figureHolder.rotation.y += (desiredLookY - figureHolder.rotation.y) * 0.09;
        figureHolder.rotation.x += (desiredLookX - figureHolder.rotation.x) * 0.09;
        doomRim.intensity = 10 + awakenBlend * 14;
      } else if (variant === 'logo-relic') {
        if (!reducedMotion) {
          circularLogoAngle -= 0.42 * dt;
        }
        logoHolder.rotation.z = circularLogoAngle + targetYawRef.current * 0.8 + extraSpin;
        rootGroup.rotation.y += (pointerX * 0.22 + manualYaw - rootGroup.rotation.y) * 0.08;
        rootGroup.rotation.x += (pointerY * 0.14 - rootGroup.rotation.x) * 0.08;
        if (!reducedMotion) {
          logoHolder.position.y = Math.sin(elapsed * 1.1) * 0.06;
        }
      } else if (variant === 'statue') {
        const baseYaw =
          manualYaw + pointerX * 0.35 + (scrollRatio - 0.35) * 0.6 + extraSpin;
        rootGroup.rotation.y += (baseYaw - rootGroup.rotation.y) * 0.08;
        rootGroup.rotation.x += (pointerY * 0.12 - rootGroup.rotation.x) * 0.08;
        if (!reducedMotion) {
          statueHolder.position.y = Math.sin(elapsed * 0.9) * 0.05;
        }
      } else if (variant === 'footer-portal') {
        // Horizontal turntable spin moving front face right-to-left (+Y counter-clockwise from above)
        const continuousRightToLeft = reducedMotion ? 0 : elapsed * 0.34;
        const baseYaw =
          continuousRightToLeft +
          manualYaw +
          pointerX * 0.25 +
          extraSpin;
        portalHolder.rotation.y += (baseYaw - portalHolder.rotation.y) * 0.12;
        rootGroup.rotation.x += (pointerY * 0.08 - rootGroup.rotation.x) * 0.08;
      }

      renderer?.render(scene, camera);
    };

    let isVisible = true;
    const syncLoopState = () => {
      if (!renderer || disposed) return;
      if (isVisible && !document.hidden) {
        lastTime = performance.now();
        renderer.setAnimationLoop(renderFrame);
      } else {
        renderer.setAnimationLoop(null);
      }
    };

    const visObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (entry.boundingClientRect.height > 0) {
          containerLeft = entry.boundingClientRect.left;
          containerDocTop = entry.boundingClientRect.top + window.scrollY;
          containerW = entry.boundingClientRect.width;
          containerH = entry.boundingClientRect.height;
        }
        syncLoopState();
      },
      { threshold: 0.01 }
    );
    visObserver.observe(container);
    document.addEventListener('visibilitychange', syncLoopState);

    syncLoopState();

    return () => {
      disposed = true;
      window.removeEventListener('mousemove', onPointerMove);
      container.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mouseup', onPointerUp);
      window.removeEventListener('resize', onResize);
      resizeObserver.disconnect();
      visObserver.disconnect();
      document.removeEventListener('visibilitychange', syncLoopState);
      renderer?.setAnimationLoop(null);
      disposables.forEach((d) => d.dispose());
      renderer?.dispose();
      if (renderer?.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variant]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`h-full w-full ${className}`}
    />
  );
}
