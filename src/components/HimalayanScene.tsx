import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function HimalayanScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = detectSoftwareWebGL();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 680;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf0f9ff, 0.014);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 14, 28);
    camera.lookAt(0, 2, 0);

    // Three-point warm/cool Himalayan studio rig
    const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0xcbd5e1, 0.85);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff7ed, 1.35);
    sunLight.position.set(15, 30, 20);
    scene.add(sunLight);

    const blueRimLight = new THREE.DirectionalLight(0x0284c7, 1.45);
    blueRimLight.position.set(-20, 10, -15);
    scene.add(blueRimLight);

    const expeditionGroup = new THREE.Group();
    scene.add(expeditionGroup);

    // 1. Procedural Low-Poly Himalayan Ridge & Mountain Peaks with carved Ganga gorge
    const mountainGeo = new THREE.PlaneGeometry(46, 30, 38, 26);
    const pos = mountainGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      let zElevation = 0;
      zElevation += Math.sin(x * 0.28) * Math.cos(y * 0.22) * 2.8;
      zElevation += Math.sin(x * 0.6 + y * 0.4) * 1.4;
      if (y > 2) {
        zElevation += Math.pow((y - 2) * 0.45, 1.6) * 1.85;
      }
      const riverDist = Math.abs(x - Math.sin(y * 0.35) * 3.5);
      if (riverDist < 3.2) {
        zElevation -= (3.2 - riverDist) * 1.25;
      }
      pos.setZ(i, zElevation);
    }
    mountainGeo.computeVertexNormals();

    const mountainMat = new THREE.MeshStandardMaterial({
      color: 0xe0f2fe,
      roughness: 0.78,
      metalness: 0.05,
      flatShading: true,
      transparent: true,
      opacity: 0.92,
    });
    const mountainMesh = new THREE.Mesh(mountainGeo, mountainMat);
    mountainMesh.rotation.x = -Math.PI / 2.3;
    mountainMesh.position.set(0, -2, -6);
    expeditionGroup.add(mountainMesh);

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.26,
    });
    const mountainWire = new THREE.Mesh(mountainGeo, wireMat);
    mountainWire.rotation.x = -Math.PI / 2.3;
    mountainWire.position.set(0, -1.97, -6);
    expeditionGroup.add(mountainWire);

    // 2. Flowing Glacial Ganga River Ribbon
    const riverCurvePoints: THREE.Vector3[] = [];
    for (let i = 0; i <= 24; i++) {
      const t = (i / 24) * 28 - 14;
      const rx = Math.sin(t * 0.3) * 3.2;
      const ry = -1.2 + Math.sin(t * 0.2) * 0.3;
      const rz = t;
      riverCurvePoints.push(new THREE.Vector3(rx, ry, rz));
    }
    const riverCurve = new THREE.CatmullRomCurve3(riverCurvePoints);
    const riverTubeGeo = new THREE.TubeGeometry(riverCurve, 64, 0.85, 10, false);
    const riverMat = new THREE.MeshPhysicalMaterial({
      color: 0x0284c7,
      emissive: 0x0369a1,
      emissiveIntensity: 0.32,
      roughness: 0.16,
      metalness: 0.1,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
      transparent: true,
      opacity: 0.9,
    });
    const riverMesh = new THREE.Mesh(riverTubeGeo, riverMat);
    expeditionGroup.add(riverMesh);

    // 3. Composite 3-Part Waypoint Beacons (Nepali Farm Base, Shivpuri Rapid, Mohan Chatti 83m)
    const waypoints = [
      { pos: new THREE.Vector3(-4, 2.5, 4), color: 0xf97316 },
      { pos: new THREE.Vector3(2.5, 1.8, -2), color: 0x0ea5e9 },
      { pos: new THREE.Vector3(-6.5, 5.2, -8), color: 0x10b981 },
    ];

    const beaconGroup = new THREE.Group();
    expeditionGroup.add(beaconGroup);

    const diamondGeo = new THREE.OctahedronGeometry(0.7, 0);
    const ringGeo = new THREE.RingGeometry(0.5, 0.78, 20);
    const lineGeo = new THREE.CylinderGeometry(0.04, 0.04, 1.2, 8);
    const disposableMaterials: THREE.Material[] = [mountainMat, wireMat, riverMat];
    const beaconEntries: Array<{ diamond: THREE.Mesh; ring: THREE.Mesh }> = [];

    waypoints.forEach((wp) => {
      const pinHolder = new THREE.Group();
      pinHolder.position.copy(wp.pos);

      const diamondMat = new THREE.MeshStandardMaterial({
        color: wp.color,
        emissive: wp.color,
        emissiveIntensity: 0.45,
        roughness: 0.2,
        metalness: 0.45,
      });
      const diamond = new THREE.Mesh(diamondGeo, diamondMat);
      pinHolder.add(diamond);

      const ringMat = new THREE.MeshBasicMaterial({
        color: wp.color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.6,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = -1.2;
      pinHolder.add(ring);

      const lineMat = new THREE.MeshBasicMaterial({
        color: wp.color,
        transparent: true,
        opacity: 0.7,
      });
      const line = new THREE.Mesh(lineGeo, lineMat);
      line.position.y = -0.6;
      pinHolder.add(line);

      disposableMaterials.push(diamondMat, ringMat, lineMat);
      beaconEntries.push({ diamond, ring });
      beaconGroup.add(pinHolder);
    });

    // 4. Floating Atmospheric Cloud & Mountain Mist Particle Drift
    const particleCount = 140;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 36;
      particlePositions[i + 1] = Math.random() * 12 - 2;
      particlePositions[i + 2] = (Math.random() - 0.5) * 30;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.22,
      transparent: true,
      opacity: 0.65,
    });
    disposableMaterials.push(particleMat);
    const particles = new THREE.Points(particleGeo, particleMat);
    expeditionGroup.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let frameId = 0;
    let disposed = false;
    let contextLost = false;
    const clock = new THREE.Clock();

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const renderFrame = () => {
      if (disposed || contextLost) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsedTime = clock.getElapsedTime();

      const targetX = mouseX * 0.35;
      const targetY = mouseY * 0.18;

      expeditionGroup.rotation.y = THREE.MathUtils.damp(
        expeditionGroup.rotation.y,
        targetX,
        4.5,
        delta,
      );
      expeditionGroup.rotation.x = THREE.MathUtils.damp(
        expeditionGroup.rotation.x,
        targetY,
        4.5,
        delta,
      );

      if (!prefersReducedMotion) {
        expeditionGroup.position.y = Math.sin(elapsedTime * 0.8) * 0.35;
        beaconEntries.forEach(({ diamond, ring }, index) => {
          diamond.rotation.y = elapsedTime * 1.5 + index;
          diamond.position.y = Math.sin(elapsedTime * 2 + index * 1.5) * 0.2;
          ring.scale.setScalar(1 + Math.sin(elapsedTime * 3 + index) * 0.28);
        });
        particles.rotation.y = elapsedTime * 0.03;
      }

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        if (isSoftwareGl) {
          afterDraw(renderFrame);
        } else {
          frameId = requestAnimationFrame(renderFrame);
        }
      }
    };

    renderFrame();

    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 680;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
    };
    const handleContextRestored = () => {
      contextLost = false;
      renderFrame();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      mountainGeo.dispose();
      riverTubeGeo.dispose();
      diamondGeo.dispose();
      ringGeo.dispose();
      lineGeo.dispose();
      particleGeo.dispose();
      disposableMaterials.forEach((m) => m.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
