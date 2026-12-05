import { useEffect, useRef, useState } from 'react';
import {
  BoxGeometry,
  CanvasTexture,
  DoubleSide,
  DirectionalLight,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  WebGLRenderer,
} from 'three';

export default function RoyalHeroScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({
        canvas,
        alpha: true,
        antialias: window.devicePixelRatio < 2,
        preserveDrawingBuffer: import.meta.env.DEV,
        powerPreference: 'low-power',
      });
    } catch {
      setUnavailable(true);
      return;
    }

    const scene = new Scene();
    const camera = new PerspectiveCamera(36, 1, 0.1, 40);
    camera.position.set(0, 0.2, 7.4);

    const ambient = new HemisphereLight('#fff8e9', '#1d352c', 2.1);
    scene.add(ambient);
    const keyLight = new DirectionalLight('#fff0d6', 4.2);
    keyLight.position.set(-3.2, 4.5, 5);
    scene.add(keyLight);
    const rimLight = new PointLight('#c6a56b', 34, 12);
    rimLight.position.set(3.2, 1.6, 2.7);
    scene.add(rimLight);

    const emerald = new MeshPhysicalMaterial({
      color: '#0b5b45',
      roughness: 0.32,
      metalness: 0.16,
      clearcoat: 0.55,
      clearcoatRoughness: 0.22,
    });
    const darkEmerald = new MeshStandardMaterial({ color: '#123a2f', roughness: 0.42, metalness: 0.12 });
    const gold = new MeshStandardMaterial({ color: '#c6a56b', roughness: 0.24, metalness: 0.78 });

    const labelCanvas = document.createElement('canvas');
    labelCanvas.width = 1024;
    labelCanvas.height = 512;
    const context = labelCanvas.getContext('2d');
    if (context) {
      context.fillStyle = '#0b5b45';
      context.fillRect(0, 0, labelCanvas.width, labelCanvas.height);
      context.strokeStyle = '#c6a56b';
      context.lineWidth = 8;
      context.strokeRect(26, 26, 972, 460);
      context.textAlign = 'center';
      context.fillStyle = '#f8f5ed';
      context.font = '600 108px Georgia';
      context.fillText('ROYAL LUXE', 512, 244);
      context.fillStyle = '#dfc99e';
      context.font = '500 29px Arial';
      context.letterSpacing = '8px';
      context.fillText('SELECTED WITH CARE', 512, 318);
    }
    const labelTexture = new CanvasTexture(labelCanvas);
    labelTexture.colorSpace = SRGBColorSpace;
    const front = new MeshPhysicalMaterial({ map: labelTexture, roughness: 0.34, clearcoat: 0.35 });
    const boxMaterials = [emerald, emerald, emerald, darkEmerald, front, darkEmerald];

    const packageGroup = new Group();
    const box = new Mesh(new BoxGeometry(2.55, 1.5, 1.72), boxMaterials);
    box.position.y = -0.02;
    box.castShadow = true;
    packageGroup.add(box);

    const lid = new Mesh(new BoxGeometry(2.62, 0.16, 1.78), darkEmerald);
    lid.position.y = 0.8;
    lid.castShadow = true;
    packageGroup.add(lid);

    const lidPinstripe = new Mesh(new BoxGeometry(2.64, 0.035, 1.8), gold);
    lidPinstripe.position.y = 0.71;
    packageGroup.add(lidPinstripe);

    const frontRibbon = new Mesh(new BoxGeometry(0.075, 1.48, 1.75), gold);
    frontRibbon.position.set(-0.88, -0.03, 0.01);
    packageGroup.add(frontRibbon);

    const ribbonTop = new Mesh(new BoxGeometry(0.075, 0.025, 1.8), gold);
    ribbonTop.position.set(-0.88, 0.9, 0);
    packageGroup.add(ribbonTop);
    packageGroup.position.set(-0.15, -0.22, 0);
    packageGroup.rotation.set(-0.08, -0.34, -0.025);
    scene.add(packageGroup);

    const produce = new Group();
    const tomatoMaterial = new MeshPhysicalMaterial({ color: '#a94d32', roughness: 0.26, clearcoat: 0.55 });
    const citrusMaterial = new MeshStandardMaterial({ color: '#d2a84f', roughness: 0.42 });
    const leafMaterial = new MeshStandardMaterial({ color: '#82966f', roughness: 0.48, side: DoubleSide });

    const tomato = new Mesh(new SphereGeometry(0.32, 24, 18), tomatoMaterial);
    tomato.position.set(1.48, 0.45, 0.45);
    tomato.scale.set(1, 0.85, 0.9);
    tomato.castShadow = true;
    produce.add(tomato);

    const citrus = new Mesh(new SphereGeometry(0.28, 24, 16), citrusMaterial);
    citrus.position.set(-1.65, 0.05, 0.15);
    citrus.scale.set(1.12, 0.88, 0.9);
    citrus.castShadow = true;
    produce.add(citrus);

    const leafGeometry = new SphereGeometry(0.55, 24, 16);
    const leafOne = new Mesh(leafGeometry, leafMaterial);
    leafOne.position.set(1.65, 1.12, -0.15);
    leafOne.scale.set(0.9, 0.14, 0.38);
    leafOne.rotation.set(0.22, 0.12, -0.65);
    produce.add(leafOne);
    const leafTwo = new Mesh(leafGeometry, leafMaterial);
    leafTwo.position.set(-1.52, 0.75, -0.2);
    leafTwo.scale.set(0.72, 0.12, 0.32);
    leafTwo.rotation.set(-0.24, -0.28, 0.72);
    produce.add(leafTwo);

    const goldAccent = new Mesh(new SphereGeometry(0.075, 20, 14), gold);
    goldAccent.position.set(1.48, -0.12, 1.04);
    produce.add(goldAccent);
    scene.add(produce);

    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const shadowContext = shadowCanvas.getContext('2d');
    if (shadowContext) {
      const gradient = shadowContext.createRadialGradient(64, 64, 8, 64, 64, 62);
      gradient.addColorStop(0, 'rgba(0,0,0,0.32)');
      gradient.addColorStop(1, 'rgba(0,0,0,0)');
      shadowContext.fillStyle = gradient;
      shadowContext.fillRect(0, 0, 128, 128);
    }
    const shadowTexture = new CanvasTexture(shadowCanvas);
    const contactShadow = new Mesh(
      new PlaneGeometry(5.5, 2.8),
      new MeshBasicMaterial({ map: shadowTexture, transparent: true, depthWrite: false }),
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.set(0, -1.16, 0.12);
    scene.add(contactShadow);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const onPointerMove = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      pointer.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      pointer.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    };
    canvas.addEventListener('pointermove', onPointerMove, { passive: true });

    let width = 0;
    let height = 0;
    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = Math.max(bounds.width, 1);
      height = Math.max(bounds.height, 1);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width < 600 ? 1.25 : 1.6));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.z = width < 600 ? 8.3 : 7.4;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();

    let frame = 0;
    let visible = true;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      if (!visible || document.hidden) return;
      const time = performance.now() * 0.00045;
      target.x += (pointer.x - target.x) * 0.035;
      target.y += (pointer.y - target.y) * 0.035;
      packageGroup.rotation.y = -0.34 + (reducedMotion ? 0 : Math.sin(time) * 0.045) + target.x * 0.12;
      packageGroup.rotation.x = -0.08 + target.y * 0.055;
      produce.rotation.y = target.x * 0.08;
      if (!reducedMotion) {
        tomato.position.y = 0.45 + Math.sin(time * 1.8) * 0.05;
        leafOne.rotation.z = -0.65 + Math.sin(time) * 0.035;
      }
      renderer.render(scene, camera);
    };
    const start = () => {
      if (!frame) animate();
    };
    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    }, { threshold: 0.05 });
    intersectionObserver.observe(canvas);
    const onVisibilityChange = () => document.hidden ? stop() : start();
    document.addEventListener('visibilitychange', onVisibilityChange);
    start();

    return () => {
      stop();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      canvas.removeEventListener('pointermove', onPointerMove);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      scene.traverse((object) => {
        if (object instanceof Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          for (const material of materials) {
            if ('map' in material && material.map) material.map.dispose();
            material.dispose();
          }
        }
      });
      renderer.dispose();
    };
  }, []);

  return (
    <div className={`royal-scene ${unavailable ? 'royal-scene-fallback' : ''}`} aria-label="Interactive Royal Luxe emerald delivery presentation">
      <img
        className="royal-scene-image"
        src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=88"
        alt=""
        aria-hidden="true"
        loading="eager"
      />
      <canvas ref={canvasRef} aria-hidden="true" />
      <span className="scene-caption"><span /> A finer way to fill the table</span>
    </div>
  );
}
