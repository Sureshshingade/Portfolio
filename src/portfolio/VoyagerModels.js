import * as THREE from "three";

export function createVoyagerMarkers(paths) {
  return [2, 3].map((pathIndex, index) => {
    const path = paths[pathIndex];
    const craft = new THREE.Group();
    const material = new THREE.MeshBasicMaterial({ color: 0xb6e4f7 });
    craft.add(new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), material));
    const antenna = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-0.05, 0.015, 0), new THREE.Vector3(0.05, 0.015, 0),
      new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.065, -0.035, 0),
      new THREE.Vector3(-0.025, 0.018, 0), new THREE.Vector3(0, 0.035, 0),
      new THREE.Vector3(0, 0.035, 0), new THREE.Vector3(0.025, 0.018, 0),
    ]), new THREE.LineBasicMaterial({ color: 0xa4d7ee }));
    craft.add(antenna);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(19 * 3), 3));
    const trail = new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: 0x83b9d8, transparent: true, opacity: 0.42, depthWrite: false }));
    trail.frustumCulled = false;
    path.plane.add(trail, craft);
    return { craft, trail, path, phase: index ? 2.7 : 0.5, speed: index ? -0.045 : 0.065 };
  });
}

export function updateVoyagerMarkers(markers, elapsed) {
  for (const { craft, trail, path, phase, speed } of markers) {
    const angle = phase + elapsed * speed;
    craft.position.set(Math.cos(angle) * path.radius, Math.sin(angle) * path.radius, 0);
    craft.rotation.z = angle + Math.PI / 2;
    const positions = trail.geometry.getAttribute("position");
    for (let i = 0; i < positions.count; i++) {
      const a = angle - Math.sign(speed) * (1 - i / (positions.count - 1)) * 0.19;
      positions.setXYZ(i, Math.cos(a) * path.radius, Math.sin(a) * path.radius, 0);
    }
    positions.needsUpdate = true;
  }
}
