import * as THREE from 'three'

export const OPTICAL_DISPERSION_GLASS_PROPS = {
  color: '#f5f0ff',
  metalness: 0.02,
  roughness: 0.03,
  transmission: 0.92,
  thickness: 1.65,
  ior: 1.52,
  dispersion: 0.45,
  iridescence: 0.88,
  iridescenceIOR: 1.36,
  iridescenceThicknessRange: [140, 580] as [number, number],
  clearcoat: 1,
  clearcoatRoughness: 0.03,
  attenuationColor: new THREE.Color('#e6d8ff'),
  attenuationDistance: 2.8,
  envMapIntensity: 2.4,
}

export const LIQUID_CHROME_PROPS = {
  color: '#d4d8e2',
  metalness: 1.0,
  roughness: 0.055,
  iridescence: 1.0,
  iridescenceIOR: 1.42,
  iridescenceThicknessRange: [180, 660] as [number, number],
  clearcoat: 1.0,
  clearcoatRoughness: 0.04,
  envMapIntensity: 2.7,
}

export const OBSIDIAN_GLASS_PROPS = {
  color: '#0e0e14',
  metalness: 0.85,
  roughness: 0.16,
  clearcoat: 1.0,
  clearcoatRoughness: 0.08,
  envMapIntensity: 1.6,
}
