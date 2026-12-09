/**
 * Instruments and computational capabilities located at LOOTS.
 * Add `photo` once an equipment photograph is placed in /public/facilities.
 * Do not add measurement conditions or invented specifications.
 */

export type Instrument = { name: string; description: string; photo?: string }
export type InstrumentGroup = { title: string; items: Instrument[] }

export const instrumentGroups: InstrumentGroup[] = [
  {
    title: 'Thin-film fabrication and materials processing',
    items: [
      {
        name: 'Electron-beam evaporation system — Varian',
        description: 'Vacuum deposition of metallic and dielectric thin films, multilayer optical coatings and nanocomposite materials.',
      },
      { name: 'Carbolite Gero programmable universal tube furnace', description: 'Controlled thermal treatment and annealing of materials.' },
      { name: 'Thermo Scientific Lindberg Blue M furnace', description: 'Thermal processing and heat treatment of materials.' },
      {
        name: 'Electric-field-assisted dissolution setup',
        description: 'Custom-built system for thermal poling, metal-ion migration and electric-field-assisted modification of thin-film materials.',
      },
    ],
  },
  {
    title: 'Optical and surface characterisation',
    items: [
      {
        name: 'J.A. Woollam V-VASE spectroscopic ellipsometer',
        description: 'Determination of film thickness, refractive index, extinction coefficient and complex dielectric functions.',
      },
      { name: 'PerkinElmer Lambda 25 UV–Vis spectrophotometer', description: 'Spectral transmittance and reflectance measurements.' },
      {
        name: 'Thorlabs Cerna modular microscope',
        description: 'Equipped with a Thorlabs Zelux 1.6 MP colour CMOS camera for optical imaging and surface inspection.',
      },
      { name: 'Surface profilometer', description: 'Measurement of thin-film thickness, surface profiles and topography.' },
    ],
  },
]

export const computationalCapabilities = [
  'Electronic-structure calculations',
  'Density functional theory',
  'Numerical electrodynamics',
  'Finite-element electromagnetic simulations',
  'Nanoparticle optical-response modelling',
  'Optical absorption and scattering calculations',
  'Plasmonic resonance modelling',
  'Optical multilayer design',
  'Effective-medium modelling',
  'Spectroscopic ellipsometry analysis',
]

export const software = ['COMSOL Multiphysics', 'MATLAB', 'WVASE32', 'Custom numerical codes']
