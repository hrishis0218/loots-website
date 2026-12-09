/**
 * Publication database. Add new records at the top; the site sorts by year.
 * Each record: authors (as printed), title, journal, year, doi.
 */

export type Publication = {
  year: number
  authors: string
  title: string
  journal: string
  doi: string
}

export const publications: Publication[] = [
  { year: 2026, authors: 'H. Kamble, J. Sancho-Parramon, V. Janicki', title: 'Tuning the optical properties of Ag layers in the infrared region via thermally induced ion diffusion', journal: 'Optical Materials', doi: '10.1016/j.optmat.2025.117765' },
  { year: 2026, authors: 'Isuf Tredhaku, Ana Sánchez-Iglesias, Ivan Petranović, Marek Grzelczak, Jordi Sancho-Parramon, Stefano A. Mezzasalma', title: 'Geometro-optical depolarization manifold as an organizing principle for plasmonic transitions', journal: 'Physical Review A', doi: '10.1103/718h-fn18' },

  { year: 2025, authors: 'M. Bubaš, J. Sancho-Parramon', title: 'Maximizing nanoparticle light absorption: Size, geometry, and a prospect for metal alloys', journal: 'The Journal of Chemical Physics', doi: '10.1063/5.0275249' },
  { year: 2025, authors: 'Aadesh Mohan Naik, Ana Sánchez-Iglesias, José Luis Montaño-Priede, Nirmala Maria D’Souza, Jordi Sancho-Parramon, Stefano A. Mezzasalma, Anish Rao, Marek Grzelczak', title: 'Size Effect on Photothermal Heating Ability of Gold Bipyramids', journal: 'Advanced Optical Materials', doi: '10.1002/adom.202501006' },
  { year: 2025, authors: 'Marija Tkalčević et al.', title: 'Ge and Core/Shell Ge/Al Quantum Dot Lattices in Amorphous SiC Matrix for Application in Photo- and Thermosensitive Devices', journal: 'ACS Applied Nano Materials', doi: '10.1021/acsanm.5c01061' },
  { year: 2025, authors: 'Salvador Bosch, Josep Ferré-Borrull, Jordi Sancho-Parramon, Oriol Arteaga', title: 'Compact formulation of the transparent-absorbing isotropic interface electromagnetic problem: erratum', journal: 'Journal of the Optical Society of America A', doi: '10.1364/josaa.566059' },
  { year: 2025, authors: 'Stefano A. Mezzasalma, Michela Abrami, Gabriele Grassi, Mario Grassi', title: 'Towards a universal size distribution in a polymer network. Implications for drug delivery and plasmonic nanoparticle transport phenomena in polysaccharide and synthetic hydrogels', journal: 'International Journal of Biological Macromolecules', doi: '10.1016/j.ijbiomac.2025.144741' },

  { year: 2024, authors: 'Petar Pervan, Vesna Blažek Bregović, Jordi Sancho-Parramon, Vesna Janicki', title: 'Electric field-assisted dissolution of bimetal-dielectric multilayer systems', journal: 'Journal of Non-Crystalline Solids', doi: '10.1016/j.jnoncrysol.2023.122739' },
  { year: 2024, authors: 'Jordi Sancho Parramon, Tilen Švarc, Peter Majerič, Žiga Jelen, Rebeka Rudolf', title: 'Optical Characteristics of Directly Deposited Gold Nanoparticle Films', journal: 'Surfaces', doi: '10.3390/surfaces7020023' },
  { year: 2024, authors: 'Matej Bubaš, Jordi Sancho-Parramon', title: 'Hot Carrier Distribution Engineering by Alloying: Picking Elements for the Desired Purposes', journal: 'The Journal of Physical Chemistry C', doi: '10.1021/acs.jpcc.3c07135' },
  { year: 2024, authors: 'José Luis Montaño-Priede et al.', title: 'Quantifying Shape Transition in Anisotropic Plasmonic Nanoparticles through Geometric Inversion. Application to Gold Bipyramids', journal: 'The Journal of Physical Chemistry Letters', doi: '10.1021/acs.jpclett.4c00582' },
  { year: 2024, authors: 'Elizabeth Hedl, Vesna Blažek Bregović, Iva Šrut Rakić, Alexander Bergmann, Jordi Sancho-Parramon', title: 'Evolution of optical properties of Au thin films with thermal annealing', journal: 'Optical Materials', doi: '10.1016/j.optmat.2024.115129' },
  { year: 2024, authors: 'Elizabeth Hedl et al.', title: 'A coating design to rule them all: asymmetric Fabry–Perot resonators with diverse optical response based on Au films with high-temperature sensitivity', journal: 'Optics Letters', doi: '10.1364/ol.529572' },
  { year: 2024, authors: 'Vlasta Mohaček-Grošev et al.', title: 'Binding of Glutamic Acid to Silver and Gold Nanoparticles Investigated by Surface-Enhanced Raman Spectroscopy', journal: 'Biosensors', doi: '10.3390/bios14110522' },

  { year: 2023, authors: 'Elizabeth Hedl et al.', title: 'Optical properties of annealed nearly percolated Au thin films', journal: 'Optical Materials', doi: '10.1016/j.optmat.2022.113237' },
  { year: 2023, authors: 'Jordi Sancho-Parramon, Tatiana Amochkina, Steffen Wilbrandt, Hrishikesh Kamble, Vesna Janicki, Krešimir Salamon, Olaf Stenzel, Michael Trubetskov', title: 'Optical Characterization of Al Island Films: A Round Robin Test', journal: 'Coatings', doi: '10.3390/coatings13061073' },
  { year: 2023, authors: 'Petar Pervan, Jordi Sancho-Parramon, Boris Okorn, Vesna Janicki', title: 'Modelling of concentration profiles in thermally poled glasses and correlation with refractive index profiles', journal: 'Journal of Non-Crystalline Solids', doi: '10.1016/j.jnoncrysol.2023.122232' },
  { year: 2023, authors: 'Matej Bubaš et al.', title: 'Unifying stability and plasmonic properties in hybrid nanoislands: Au–Ag synergistic effects and application in SERS', journal: 'Sensors and Actuators B: Chemical', doi: '10.1016/j.snb.2023.133326' },
  { year: 2023, authors: 'Aziz Genç et al.', title: 'Asymmetrical Plasmon Distribution in Hybrid AuAg Hollow/Solid Coded Nanotubes', journal: 'Nanomaterials', doi: '10.3390/nano13060992' },
  { year: 2023, authors: 'Stefano A. Mezzasalma et al.', title: 'Light-Driven Self-Oscillation of Thermoplasmonic Nanocolloids', journal: 'Advanced Materials', doi: '10.1002/adma.202302987' },

  { year: 2022, authors: 'Salvador Bosch et al.', title: 'Compact formulation of the transparent–absorbing isotropic interface electromagnetic problem', journal: 'Journal of the Optical Society of America A', doi: '10.1364/josaa.466318' },
  { year: 2022, authors: 'Boris Okorn, Jordi Sancho-Parramon, Petar Pervan, Vesna Janicki', title: 'Electric field assisted dissolution of metal films on coated soda-lime glass', journal: 'Journal of Non-Crystalline Solids', doi: '10.1016/j.jnoncrysol.2022.121715' },
  { year: 2022, authors: 'TamilSelvi Selvam et al.', title: 'Glass poling as a substrate surface pre-treatment for in situ metal nanoparticle formation by reduction of metal salt', journal: 'Surfaces and Interfaces', doi: '10.1016/j.surfin.2022.102158' },
  { year: 2022, authors: 'TamilSelvi Selvam et al.', title: 'Optical microstructures based on surface-selective growth of Ag nanoparticles on thermally poled soda-lime glass', journal: 'Optics Letters', doi: '10.1364/ol.443106' },
  { year: 2022, authors: 'Ivana Fabijanić et al.', title: 'A versatile technique for micro and nano structuring of conductive thin metal layers using electric field assisted dissolution', journal: 'Materials Science in Semiconductor Processing', doi: '10.1016/j.mssp.2022.106591' },

  { year: 2021, authors: 'Ivana Fabijanić et al.', title: 'Hollow metal island films as plasmonic sensors produced by galvanic replacement', journal: 'Surfaces and Interfaces', doi: '10.1016/j.surfin.2021.101483' },
  { year: 2021, authors: 'Marija Tkalčević et al.', title: '3D networks of nanopores in alumina: Structural and optical properties', journal: 'Microporous and Mesoporous Materials', doi: '10.1016/j.micromeso.2021.111306' },
  { year: 2021, authors: 'Elizabeth Hedl et al.', title: 'Fabrication by Spin-Coating and Optical Characterization of Poly(styrene-co-acrylonitrile) Thin Films', journal: 'Coatings', doi: '10.3390/coatings11091015' },
  { year: 2021, authors: 'Matej Bubaš et al.', title: 'Tailoring plasmonic resonances in Cu-Ag metal islands films', journal: 'Applied Surface Science', doi: '10.1016/j.apsusc.2021.150260' },
  { year: 2021, authors: 'Matej Bubaš, Jordi Sancho-Parramon', title: 'DFT-Based Approach Enables Deliberate Tuning of Alloy Nanostructure Plasmonic Properties', journal: 'The Journal of Physical Chemistry C', doi: '10.1021/acs.jpcc.1c05910' },
  { year: 2021, authors: 'Boris Okorn, Jordi Sancho-Parramon, Miodrag Oljaca, Vesna Janicki', title: 'Metal doping of dielectric thin layers by electric field assisted film dissolution', journal: 'Journal of Non-Crystalline Solids', doi: '10.1016/j.jnoncrysol.2020.120584' },

  { year: 2020, authors: 'Stefano Antonio Mezzasalma, Marek Grzelczak, Jordi Sancho-Parramon', title: 'The Crystal Field Plasmon Splitting', journal: 'ACS Photonics', doi: '10.1021/acsphotonics.0c00381' },
  { year: 2020, authors: 'M. Trubetskov et al.', title: 'Broadband phase-shifting mirrors for ultrafast lasers', journal: 'Applied Optics', doi: '10.1364/ao.59.00a123' },
  { year: 2020, authors: 'Lovro Basioli et al.', title: 'Ge Quantum Dots Coated with Metal Shells (Al, Ta, and Ti) Embedded in Alumina Thin Films for Solar Energy Conversion', journal: 'ACS Applied Nano Materials', doi: '10.1021/acsanm.0c01333' },
  { year: 2020, authors: 'Marija Tkalčević et al.', title: 'Ge quantum dot lattices in alumina prepared by nitrogen assisted deposition: Structure and photoelectric conversion efficiency', journal: 'Solar Energy Materials and Solar Cells', doi: '10.1016/j.solmat.2020.110722' },
  { year: 2020, authors: 'Boris Okorn et al.', title: 'Evolution of electric field assisted dissolution of nanoparticles investigated by spectroscopic ellipsometry', journal: 'Optical Materials', doi: '10.1016/j.optmat.2020.109752' },
  { year: 2020, authors: 'Vito Despoja et al.', title: 'Optical absorption in array of Ge/Al-shell nanoparticles in an Alumina matrix', journal: 'Scientific Reports', doi: '10.1038/s41598-019-56673-8' },

  { year: 2019, authors: 'Jordi Sancho-Parramon, Boris Okorn, Krešimir Salamon, Vesna Janicki', title: 'Plasmonic resonances in copper island films', journal: 'Applied Surface Science', doi: '10.1016/j.apsusc.2018.08.124' },
  { year: 2019, authors: 'Boris Okorn et al.', title: 'Plasmonic Refractive Index Sensing Based on Interference in Disordered Composite Films', journal: 'Physica Status Solidi – Rapid Research Letters', doi: '10.1002/pssr.201900284' },
  { year: 2019, authors: 'Nikolina Nekić et al.', title: 'Preparation of non-oxidized Ge quantum dot lattices in amorphous Al₂O₃, Si₃N₄ and SiC matrices', journal: 'Nanotechnology', doi: '10.1088/1361-6528/ab1d3c' },
  { year: 2019, authors: 'Boris Okorn et al.', title: 'Surface morphology evolution during electric field assisted dissolution of thin metal films', journal: 'Thin Solid Films', doi: '10.1016/j.tsf.2019.06.037' },
  { year: 2019, authors: 'Ivana Fabijanić, Vesna Janicki, Josep Ferré-Borrull, Matej Bubaš, Vesna Blažek Bregović, Lluis F. Marsal, Jordi Sancho-Parramon', title: 'Plasmonic Nanoparticles and Island Films for Solar Energy Harvesting: A Comparative Study of Cu, Al, Ag and Au Performance', journal: 'Coatings', doi: '10.3390/coatings9060382' },
  { year: 2019, authors: 'K. Salamon et al.', title: 'β-TaON thin films: production by reactive magnetron sputtering and the question of non-stoichiometry', journal: 'Journal of Physics D: Applied Physics', doi: '10.1088/1361-6463/ab1d09' },

  { year: 2018, authors: 'V. Janicki, I. Fabijanić, B. Okorn, P. Dubček, J. Sancho-Parramon', title: 'Selective electric field assisted dissolution as a technique for micro and nano structuring of metal thin films', journal: 'Applied Physics Letters', doi: '10.1063/1.5042037' },
  { year: 2018, authors: 'Stefano A. Mezzasalma, Vesna Janicki, Krešimir Salamon, Jordi Sancho-Parramon', title: 'Combination Law for Drude–Sommerfeld’s Electron Damping in Multilayer Thin Metal Films', journal: 'Physica Status Solidi – Rapid Research Letters', doi: '10.1002/pssr.201800149' },
]

export const sortedPublications = [...publications].sort((a, b) => b.year - a.year)
