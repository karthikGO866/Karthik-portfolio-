import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Code2, Laptop } from 'lucide-react';

interface ThreeDSceneProps {
  theme: 'dark' | 'light';
  reducedMotion: boolean;
}

function createCodeScreenTexture(isDark: boolean): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Screen background
    ctx.fillStyle = isDark ? '#071122' : '#0B162C';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Editor top bar
    ctx.fillStyle = '#0F203D';
    ctx.fillRect(0, 0, canvas.width, 32);

    // Subtle window controls
    const colors = ['#38BDF8', '#3478E5', '#64748B'];
    colors.forEach((c, idx) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(20 + idx * 16, 16, 4.5, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = '#96A6BD';
    ctx.font = '600 12px monospace';
    ctx.fillText('portfolio.py  —  karthik.dev', 78, 20);

    // Sidebar explorer
    ctx.fillStyle = '#0B172E';
    ctx.fillRect(0, 32, 92, canvas.height - 32);

    ctx.fillStyle = '#22D3EE';
    ctx.fillRect(14, 54, 56, 6);
    ctx.fillStyle = '#3478E5';
    ctx.fillRect(14, 72, 44, 6);
    ctx.fillStyle = '#475569';
    ctx.fillRect(14, 90, 62, 6);
    ctx.fillRect(14, 108, 48, 6);

    // Code lines (syntax-highlighted geometric bars)
    const lines = [
      { indent: 0, segs: [{ w: 72, c: '#38BDF8' }, { w: 110, c: '#EAF0FB' }] },
      { indent: 1, segs: [{ w: 58, c: '#76AAFF' }, { w: 140, c: '#96A6BD' }] },
      { indent: 1, segs: [{ w: 86, c: '#22D3EE' }, { w: 96, c: '#EAF0FB' }] },
      { indent: 2, segs: [{ w: 120, c: '#3478E5' }, { w: 74, c: '#22D3EE' }] },
      { indent: 2, segs: [{ w: 92, c: '#EAF0FB' }, { w: 112, c: '#76AAFF' }] },
      { indent: 1, segs: [{ w: 68, c: '#38BDF8' }, { w: 130, c: '#96A6BD' }] },
      { indent: 0, segs: [{ w: 52, c: '#22D3EE' }] },
      { indent: 0, segs: [{ w: 88, c: '#3478E5' }, { w: 126, c: '#EAF0FB' }] },
      { indent: 1, segs: [{ w: 144, c: '#76AAFF' }, { w: 64, c: '#22D3EE' }] },
    ];

    lines.forEach((line, idx) => {
      let x = 116 + line.indent * 18;
      const y = 58 + idx * 24;
      line.segs.forEach((seg) => {
        ctx.fillStyle = seg.c;
        ctx.beginPath();
        ctx.roundRect(x, y, seg.w, 8, 4);
        ctx.fill();
        x += seg.w + 10;
      });
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export default function ThreeDScene({ theme, reducedMotion }: ThreeDSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglSupported, setWebglSupported] = useState(true);
  const themeRef = useRef(theme);
  const reducedMotionRef = useRef(reducedMotion);

  themeRef.current = theme;
  reducedMotionRef.current = reducedMotion;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglSupported(false);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 360;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'pan-y';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.set(0, 1.35, 5.4);
    camera.lookAt(0, 0.2, 0);

    // Soft studio lighting with blue & cyan accents
    const hemiLight = new THREE.HemisphereLight(0x76aaff, 0x080f1e, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xeaf0fb, 1.85);
    keyLight.position.set(4, 5.5, 4.5);
    scene.add(keyLight);

    const cyanRim = new THREE.DirectionalLight(0x22d3ee, 1.35);
    cyanRim.position.set(-4, 2, -3);
    scene.add(cyanRim);

    // Master floating assembly
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Multi-part 3D Developer Laptop
    const laptopGroup = new THREE.Group();
    laptopGroup.position.set(0, -0.3, 0);
    rootGroup.add(laptopGroup);

    const chassisMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#1B2A47'),
      metalness: 0.78,
      roughness: 0.24,
      clearcoat: 0.5,
    });

    const accentMetalMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#3478E5'),
      metalness: 0.65,
      roughness: 0.3,
    });

    const keyMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#0B1528'),
      metalness: 0.25,
      roughness: 0.55,
    });

    // Base chassis
    const baseGeo = new THREE.BoxGeometry(2.35, 0.1, 1.55);
    const baseMesh = new THREE.Mesh(baseGeo, chassisMat);
    laptopGroup.add(baseMesh);

    // Keyboard recessed well
    const keyboardDeckGeo = new THREE.BoxGeometry(1.95, 0.02, 0.72);
    const keyboardDeck = new THREE.Mesh(keyboardDeckGeo, keyMat);
    keyboardDeck.position.set(0, 0.055, -0.18);
    laptopGroup.add(keyboardDeck);

    // Trackpad
    const trackpadGeo = new THREE.BoxGeometry(0.68, 0.015, 0.42);
    const trackpad = new THREE.Mesh(trackpadGeo, accentMetalMat);
    trackpad.position.set(0, 0.052, 0.45);
    laptopGroup.add(trackpad);

    // Hinge cylinder
    const hingeGeo = new THREE.CylinderGeometry(0.04, 0.04, 1.8, 16);
    hingeGeo.rotateZ(Math.PI / 2);
    const hingeMesh = new THREE.Mesh(hingeGeo, accentMetalMat);
    hingeMesh.position.set(0, 0.06, -0.74);
    laptopGroup.add(hingeMesh);

    // Lid pivot group
    const lidGroup = new THREE.Group();
    lidGroup.position.set(0, 0.06, -0.75);
    lidGroup.rotation.x = -0.32; // Open ~108 deg towards viewer
    laptopGroup.add(lidGroup);

    const lidBackGeo = new THREE.BoxGeometry(2.35, 1.48, 0.07);
    const lidBack = new THREE.Mesh(lidBackGeo, chassisMat);
    lidBack.position.set(0, 0.74, 0);
    lidGroup.add(lidBack);

    const screenTexture = createCodeScreenTexture(themeRef.current === 'dark');
    screenTexture.anisotropy = Math.min(
      renderer.capabilities.getMaxAnisotropy(),
      4
    );

    const screenGeo = new THREE.PlaneGeometry(2.16, 1.32);
    const screenMat = new THREE.MeshStandardMaterial({
      map: screenTexture,
      emissiveMap: screenTexture,
      emissive: new THREE.Color('#FFFFFF'),
      emissiveIntensity: 0.72,
      roughness: 0.18,
      metalness: 0.05,
    });
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.set(0, 0.75, 0.04);
    lidGroup.add(screenMesh);

    // 2. Orbiting Geometric & Code-Symbol Objects
    const orbitGroup = new THREE.Group();
    rootGroup.add(orbitGroup);

    const ringGeo = new THREE.TorusGeometry(1.95, 0.018, 12, 80);
    const ringMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#22D3EE'),
      metalness: 0.82,
      roughness: 0.2,
    });
    const orbitRing = new THREE.Mesh(ringGeo, ringMat);
    orbitRing.rotation.x = Math.PI * 0.42;
    orbitRing.rotation.y = Math.PI * 0.1;
    orbitGroup.add(orbitRing);

    const octGeo = new THREE.OctahedronGeometry(0.22, 0);
    const octMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#22D3EE'),
      metalness: 0.55,
      roughness: 0.18,
      clearcoat: 0.9,
    });
    const floatingCrystal = new THREE.Mesh(octGeo, octMat);
    floatingCrystal.position.set(1.62, 0.95, 0.35);
    orbitGroup.add(floatingCrystal);

    // Procedural Code Brackets "< >" built as composite 3D groups
    const bracketMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#76AAFF'),
      metalness: 0.7,
      roughness: 0.25,
    });
    const barGeo = new THREE.BoxGeometry(0.28, 0.065, 0.065);

    const leftBracket = new THREE.Group();
    const lbTop = new THREE.Mesh(barGeo, bracketMat);
    lbTop.position.set(0, 0.09, 0);
    lbTop.rotation.z = Math.PI * 0.24;
    const lbBot = new THREE.Mesh(barGeo, bracketMat);
    lbBot.position.set(0, -0.09, 0);
    lbBot.rotation.z = -Math.PI * 0.24;
    leftBracket.add(lbTop, lbBot);
    leftBracket.position.set(-1.68, 0.92, 0.42);
    orbitGroup.add(leftBracket);

    const rightBracket = new THREE.Group();
    const rbTop = new THREE.Mesh(barGeo, bracketMat);
    rbTop.position.set(0, 0.09, 0);
    rbTop.rotation.z = -Math.PI * 0.24;
    const rbBot = new THREE.Mesh(barGeo, bracketMat);
    rbBot.position.set(0, -0.09, 0);
    rbBot.rotation.z = Math.PI * 0.24;
    rightBracket.add(rbTop, rbBot);
    rightBracket.position.set(1.55, -0.25, 0.65);
    orbitGroup.add(rightBracket);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Mouse parallax + touch drag interaction
    let targetRotX = 0;
    let targetRotY = -0.22;
    let isDragging = false;
    let lastTouchX = 0;
    let lastTouchY = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetRotY = -0.22 + nx * 0.45;
      targetRotX = ny * 0.28;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDragging = true;
        lastTouchX = e.touches[0].clientX;
        lastTouchY = e.touches[0].clientY;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isDragging || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - lastTouchX;
      const dy = e.touches[0].clientY - lastTouchY;
      lastTouchX = e.touches[0].clientX;
      lastTouchY = e.touches[0].clientY;
      targetRotY = THREE.MathUtils.clamp(targetRotY + dx * 0.008, -0.9, 0.5);
      targetRotX = THREE.MathUtils.clamp(targetRotX + dy * 0.005, -0.35, 0.35);
    };

    const onTouchEnd = () => {
      isDragging = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    const domEl = renderer.domElement;
    domEl.addEventListener('touchstart', onTouchStart, { passive: true });
    domEl.addEventListener('touchmove', onTouchMove, { passive: true });
    domEl.addEventListener('touchend', onTouchEnd, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(200, entry.contentRect.width);
        const h = Math.max(200, entry.contentRect.height);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        if (reducedMotionRef.current) {
          renderer.render(scene, camera);
        }
      }
    });
    resizeObserver.observe(container);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      if (!reducedMotionRef.current) {
        laptopGroup.position.y = -0.3 + Math.sin(elapsed * 1.4) * 0.06;
        floatingCrystal.rotation.y += dt * 0.7;
        floatingCrystal.rotation.x += dt * 0.4;
        floatingCrystal.position.y = 0.95 + Math.cos(elapsed * 1.8) * 0.08;
        leftBracket.position.y = 0.92 + Math.sin(elapsed * 1.6) * 0.07;
        rightBracket.position.y = -0.25 + Math.cos(elapsed * 1.5) * 0.07;
        orbitRing.rotation.z += dt * 0.16;

        rootGroup.rotation.y = THREE.MathUtils.damp(
          rootGroup.rotation.y,
          targetRotY,
          4.2,
          dt
        );
        rootGroup.rotation.x = THREE.MathUtils.damp(
          rootGroup.rotation.x,
          targetRotX,
          4.2,
          dt
        );
      } else {
        rootGroup.rotation.y = -0.22;
        rootGroup.rotation.x = 0.04;
      }

      renderer.render(scene, camera);

      if (reducedMotionRef.current) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      domEl.removeEventListener('touchstart', onTouchStart);
      domEl.removeEventListener('touchmove', onTouchMove);
      domEl.removeEventListener('touchend', onTouchEnd);
      resizeObserver.disconnect();
      baseGeo.dispose();
      keyboardDeckGeo.dispose();
      trackpadGeo.dispose();
      hingeGeo.dispose();
      lidBackGeo.dispose();
      screenGeo.dispose();
      ringGeo.dispose();
      octGeo.dispose();
      barGeo.dispose();
      chassisMat.dispose();
      accentMetalMat.dispose();
      keyMat.dispose();
      screenTexture.dispose();
      screenMat.dispose();
      ringMat.dispose();
      octMat.dispose();
      bracketMat.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
  }, [reducedMotion]);

  if (!webglSupported) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#96A6BD]">
        <div className="w-16 h-16 rounded-2xl bg-[#3478E5]/15 border border-[#3478E5]/30 flex items-center justify-center text-[#76AAFF] mb-3">
          <Laptop className="w-8 h-8" />
        </div>
        <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#76AAFF]">
          <Code2 className="w-3.5 h-3.5" />
          <span>Python · React · Three.js</span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D developer laptop scene"
      className="w-full h-full"
    />
  );
}
