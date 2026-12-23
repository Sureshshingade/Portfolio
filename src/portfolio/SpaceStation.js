import * as THREE from "three";

// A compact, stylized ISS with a pressurized module cluster and solar wings.
export function createSpaceStation() {
  const station = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({ color: 0xb4c7d8, metalness: 0.6, roughness: 0.36 });
  const structure = new THREE.MeshStandardMaterial({ color: 0x557994, metalness: 0.5, roughness: 0.45 });
  const solar = new THREE.MeshStandardMaterial({
    color: 0x17669b, emissive: 0x063657, emissiveIntensity: 0.55,
    metalness: 0.35, roughness: 0.4, side: THREE.DoubleSide,
  });
  const grid = new THREE.LineBasicMaterial({ color: 0x68c9ed, transparent: true, opacity: 0.7 });
  const add = (geometry, material, x, y, z) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    station.add(mesh);
    return mesh;
  };
  const truss = add(new THREE.BoxGeometry(0.94, 0.065, 0.065), structure, 0, 0, 0);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(truss.geometry), grid);
  truss.add(edges);
  for (const x of [-0.2, 0, 0.2]) {
    const module = add(new THREE.CylinderGeometry(0.065, 0.065, 0.23, 10), metal, x * 0.52, 0, x * 0.55);
    module.rotation.x = Math.PI / 2;
  }
  for (const x of [-0.36, -0.23, 0.23, 0.36]) {
    for (const side of [-1, 1]) {
      const panel = add(new THREE.PlaneGeometry(0.105, 0.35), solar, x, side * 0.22, 0);
      const lines = [];
      const w = 0.0525, h = 0.175;
      for (let row = 0; row <= 7; row++) {
        const y = -h + row * (2 * h / 7);
        lines.push(-w, y, 0.001, w, y, 0.001);
      }
      for (let col = 0; col <= 2; col++) {
        const gx = -w + col * w;
        lines.push(gx, -h, 0.001, gx, h, 0.001);
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.Float32BufferAttribute(lines, 3));
      panel.add(new THREE.LineSegments(geometry, grid));
    }
  }
  const beacon = add(new THREE.SphereGeometry(0.035, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0x8ce8ff }), 0, 0.07, 0.08);
  const halo = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 8),
    new THREE.MeshBasicMaterial({ color: 0x60d6ff, transparent: true, opacity: 0.22, depthWrite: false }));
  beacon.add(halo);
  return { station, beacon, halo };
}
