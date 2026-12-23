import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { createSpaceStation } from "./SpaceStation";
import VoyagerProbes from "./VoyagerProbes";
import { createVoyagerMarkers, updateVoyagerMarkers } from "./VoyagerModels";
import usePrefersReducedMotion from "./usePrefersReducedMotion";

function orbitalSystem() {
  const system = new THREE.Group();
  const globe = new THREE.Group();
  const geometry = new THREE.IcosahedronGeometry(1.22, 2);
  globe.add(new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({
    color: 0x386f9e, metalness: 0.32, roughness: 0.58, flatShading: true,
    transparent: true, opacity: 0.82, depthWrite: true, side: THREE.FrontSide,
    polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1,
  })));
  globe.add(new THREE.LineSegments(
    new THREE.WireframeGeometry(geometry),
    new THREE.LineBasicMaterial({ color: 0xa2c9e9, transparent: true, opacity: 0.52, depthWrite: false }),
  ));
  globe.rotation.z = -0.19;
  const atmosphere = new THREE.Mesh(new THREE.SphereGeometry(1.235, 48, 32), new THREE.ShaderMaterial({
    uniforms: { tint: { value: new THREE.Color(0x72b3e4) } },
    vertexShader: `varying vec3 n; varying vec3 v;
      void main() {
        vec4 p = modelViewMatrix * vec4(position, 1.0);
        n = normalize(normalMatrix * normal);
        v = normalize(-p.xyz);
        gl_Position = projectionMatrix * p;
      }`,
    fragmentShader: `uniform vec3 tint; varying vec3 n; varying vec3 v;
      void main() {
        float rim = pow(1.0 - max(dot(normalize(n), normalize(v)), 0.0), 3.0);
        gl_FragColor = vec4(tint, rim * 0.22);
      }`,
    transparent: true, depthWrite: false,
  }));
  globe.add(atmosphere);
  system.add(globe);

  const paths = [
    [1.39, [0.35, -0.55, -0.25], 0.16, 0x9dbbd4],
    [1.78, [0.78, -0.30, 0.48], -0.11, 0xc0d2e3],
    [2.12, [0.22, 0.60, -0.32], 0.085, 0x799bb7],
    [2.43, [0.58, 0.10, -0.20], -0.055, 0x7292af],
  ].map(([radius, tilt, speed, color], index) => {
    const plane = new THREE.Group();
    plane.rotation.set(...tilt);
    const points = Array.from({ length: 161 }, (_, step) => {
      const angle = step / 160 * Math.PI * 2;
      return new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
    });
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),
      new THREE.LineBasicMaterial({ color, transparent: true, opacity: index === 1 ? 0.72 : 0.43 }));
    plane.add(line);
    const iss = index === 2 ? createSpaceStation() : null;
    if (iss) iss.station.scale.setScalar(0.5);
    const satellite = iss?.station ?? new THREE.Mesh(new THREE.SphereGeometry(index === 1 ? 0.045 : 0.032, 10, 8),
      new THREE.MeshBasicMaterial({ color: 0xc8e2f5 }));
    plane.add(satellite);
    system.add(plane);
    return { plane, satellite, iss, radius, speed, tilt, phase: index * 1.7 };
  });
  return { system, globe, paths };
}

export default function OrbitalScene({ paused }) {
  const host = useRef(null);
  const pausedRef = useRef(paused);
  const resumeRef = useRef(null);
  const labelsRef = useRef([]);
  const reduced = usePrefersReducedMotion();
  const reducedRef = useRef(reduced);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" });
    if (!context) return;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.setClearColor(0x000000, 0);
    element.appendChild(canvas);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
    camera.position.z = 8.1;
    scene.add(new THREE.AmbientLight(0x8ca9cc, 0.9));
    const key = new THREE.DirectionalLight(0xc5ddf1, 2.7);
    key.position.set(3, 4, 4);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x548ac0, 2);
    rim.position.set(-4, 1, -2);
    scene.add(rim);
    const { system, globe, paths } = orbitalSystem();
    const voyagers = createVoyagerMarkers(paths);
    const world = new THREE.Vector3(), screen = new THREE.Vector3(), hit = new THREE.Vector3();
    const raycaster = new THREE.Raycaster();
    const planet = new THREE.Sphere(new THREE.Vector3(), 1.24);
    scene.add(system);
    let frame = 0;
    let previous = 0;
    let elapsed = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let scroll = 0;
    let smoothScroll = 0;
    let visible = true;
    let turnX = 0;
    let turnY = 0;
    const resize = () => {
      const width = element.clientWidth;
      const height = element.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    };
    const onPointer = (event) => {
      if (pausedRef.current) return;
      pointerX = (event.clientX / window.innerWidth - 0.5) * 1.25;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 0.85;
    };
    const onLeave = () => { pointerX = 0; pointerY = 0; };
    const onScroll = () => {
      scroll = Math.min(1, window.scrollY / Math.max(1, element.clientHeight));
    };
    const keydown = (event) => {
      const directions = { ArrowLeft: [-0.16, 0], ArrowRight: [0.16, 0], ArrowUp: [0, -0.12], ArrowDown: [0, 0.12] };
      if (event.key === "Home") { event.preventDefault(); turnX = 0; turnY = 0; }
      else if (directions[event.key]) {
        event.preventDefault();
        turnY += directions[event.key][0];
        turnX = Math.max(-1, Math.min(1, turnX + directions[event.key][1]));
      } else return;
      if (pausedRef.current) { system.rotation.set(turnX, turnY, 0); renderer.render(scene, camera); }
    };
    const draw = (time) => {
      frame = 0;
      if (document.hidden || !visible) return;
      if (!previous || time - previous >= 32) {
        const delta = previous ? Math.min(time - previous, 80) : 0;
        previous = time;
        if (!pausedRef.current) {
          elapsed += delta / 1000;
          const damping = 1 - Math.exp(-Math.max(delta, 1) * 0.004);
          smoothX += (pointerX - smoothX) * damping;
          smoothY += (pointerY - smoothY) * damping;
          smoothScroll += (scroll - smoothScroll) * damping;
          globe.rotation.y = elapsed * 0.17;
          globe.rotation.x = 0.12 + Math.sin(elapsed * 0.21) * 0.08;
          system.rotation.x = smoothY + turnX;
          system.rotation.y = smoothX + turnY;
          camera.position.x = smoothX * 0.25 + Math.sin(smoothScroll * Math.PI) * 0.12;
          camera.position.y = -smoothY * 0.15 - smoothScroll * 0.18;
          camera.position.z = 8.1 + smoothScroll * 0.45;
        }
        paths.forEach(({ plane, satellite, iss, radius, speed, tilt, phase }, index) => {
          const age = elapsed;
          const angle = phase + age * speed;
          satellite.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
          if (iss) {
            satellite.rotation.set(0.32, -0.18, angle + Math.PI / 2);
            const pulse = (Math.sin(age * 3.4) + 1) * 0.5;
            iss.halo.scale.setScalar(0.85 + pulse * 0.6);
            iss.halo.material.opacity = 0.12 + pulse * 0.2;
          }
          plane.rotation.z = tilt[2] + age * speed * 0.12 + Math.sin(age * 0.12 + index) * 0.08;
        });
        updateVoyagerMarkers(voyagers, reducedRef.current ? 0 : elapsed);
        renderer.render(scene, camera);
        const width = element.clientWidth, height = element.clientHeight;
        voyagers.forEach(({ craft }, index) => {
          const label = labelsRef.current[index];
          if (!label) return;
          craft.getWorldPosition(world);
          screen.copy(world).project(camera);
          raycaster.setFromCamera(screen, camera);
          const behindPlanet = raycaster.ray.intersectSphere(planet, hit)
            && hit.distanceTo(camera.position) < world.distanceTo(camera.position) - 0.03;
          const x = (screen.x + 1) * width / 2;
          const y = (1 - screen.y) * height / 2;
          const visibleLabel = !behindPlanet && x > 14 && x < width - 14 && y > 42 && y < height - 40;
          label.style.visibility = visibleLabel ? "visible" : "hidden";
          label.style.left = (x > width - 38 ? x - 25 : x + 8) + "px";
          label.style.top = y + "px";
        });
      }
      if (!pausedRef.current) frame = requestAnimationFrame(draw);
    };
    const resume = () => {
      cancelAnimationFrame(frame);
      previous = 0;
      if (!document.hidden && visible) frame = requestAnimationFrame(draw);
    };
    resumeRef.current = resume;
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      resume();
    }, { rootMargin: "80px" });
    visibility.observe(element);
    element.addEventListener("keydown", keydown);
    window.addEventListener("mousemove", onPointer, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", resume);
    onScroll();
    resize();
    const readyFrame = requestAnimationFrame(() => setReady(true));
    resume();
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(readyFrame);
      observer.disconnect();
      visibility.disconnect();
      element.removeEventListener("keydown", keydown);
      window.removeEventListener("mousemove", onPointer);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", resume);
      const disposed = new Set();
      scene.traverse((item) => {
        for (const resource of [item.geometry, item.material]) {
          if (resource && !disposed.has(resource)) { resource.dispose(); disposed.add(resource); }
        }
      });
      renderer.dispose();
      canvas.remove();
      resumeRef.current = null;
    };
  }, []);
  useEffect(() => {
    pausedRef.current = paused;
    resumeRef.current?.();
  }, [paused]);
  useEffect(() => {
    reducedRef.current = reduced;
    resumeRef.current?.();
  }, [reduced]);
  return <div className={"orbital-scene " + (ready ? "scene-ready" : "")} ref={host}
    role="group" tabIndex={0} aria-label="Interactive orbital scene. Move the mouse or use arrow keys to rotate. Home resets orientation.">
    <div className="scene-fallback"><i /><i /><i /></div>
    <VoyagerProbes labelsRef={labelsRef} />
  </div>;
}
