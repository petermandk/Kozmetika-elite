export interface ServiceDetail {
  id: string;
  category: string;
  name: string;
  subtitle: string;
  description: string;
  suitableFor: string;
  procedure: string;
  benefits: string;
  important: string;
  aftercare: string;
  duration?: string;
  price?: string;
}

export const SERVICE_DETAILS: ServiceDetail[] = [
  { id: 'elite-1', category: 'ELITE Signature Treatments', name: 'ELITE GLOW', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-2', category: 'ELITE Signature Treatments', name: 'ELITE TIMELESS', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-3', category: 'ELITE Signature Treatments', name: 'ELITE COLLAGEN LIFT', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-4', category: 'ELITE Signature Treatments', name: 'ELITE HYDRA LUX', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-5', category: 'ELITE Signature Treatments', name: 'ELITE CLEAR SKIN', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-6', category: 'ELITE Signature Treatments', name: 'ELITE SENSITIVE CARE', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-7', category: 'ELITE Signature Treatments', name: 'ELITE SKIN REJUVENATION', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-8', category: 'ELITE Signature Treatments', name: 'ELITE PURE SKIN', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-9', category: 'ELITE Signature Treatments', name: 'ELITE GOLD RITUAL', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-10', category: 'ELITE Signature Treatments', name: 'ELITE SIGNATURE EXPERIENCE', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-11', category: 'Prístrojové omladenie a lifting', name: 'HIFU lifting', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-12', category: 'Prístrojové omladenie a lifting', name: 'Rádiofrekvenčný lifting', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-13', category: 'Prístrojové omladenie a lifting', name: 'Microneedling', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-14', category: 'Prístrojové omladenie a lifting', name: 'Mezoterapia', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-15', category: 'Prístrojové omladenie a lifting', name: 'Vital Injector', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-16', category: 'Prístrojové omladenie a lifting', name: 'Mezónite', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-17', category: 'Prístrojové omladenie a lifting', name: 'Kolagénové ošetrenia', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-18', category: 'Prístrojové omladenie a lifting', name: 'Liftingové ošetrenia', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-19', category: 'Prístrojové omladenie a lifting', name: 'Ošetrenia proti vráskam', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-20', category: 'Hĺbkové čistenie a hydratácia', name: 'Hydrodermabrázia', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-21', category: 'Hĺbkové čistenie a hydratácia', name: 'OxyGeneo', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-22', category: 'Hĺbkové čistenie a hydratácia', name: 'Hĺbkové čistenie pleti', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-23', category: 'Hĺbkové čistenie a hydratácia', name: 'Ultrazvukové čistenie', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-24', category: 'Hĺbkové čistenie a hydratácia', name: 'Mikrodermabrázia', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-25', category: 'Hĺbkové čistenie a hydratácia', name: 'Hydratačné ošetrenia', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-26', category: 'Hĺbkové čistenie a hydratácia', name: 'Regeneračné ošetrenia', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-27', category: 'Cielená starostlivosť o pleť', name: 'Aknózna a problematická pleť', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-28', category: 'Cielená starostlivosť o pleť', name: 'Citlivá a reaktívna pleť', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-29', category: 'Cielená starostlivosť o pleť', name: 'Rosacea a kuperóza', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-30', category: 'Cielená starostlivosť o pleť', name: 'Rozjasňujúce ošetrenia', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-31', category: 'Cielená starostlivosť o pleť', name: 'Klasické kozmetické ošetrenia', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-32', category: 'Cielená starostlivosť o pleť', name: 'Enzymatické peelingy', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-33', category: 'Cielená starostlivosť o pleť', name: 'BioRePeelCl3', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-34', category: 'Cielená starostlivosť o pleť', name: 'Chemické peelingy', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-35', category: 'Laserová epilácia', name: 'Laserová epilácia tváre', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-36', category: 'Laserová epilácia', name: 'Laserová epilácia tela', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-37', category: 'Laserová epilácia', name: 'Epilácia jednotlivých partií', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-38', category: 'Laserová epilácia', name: 'Kompletné epilačné balíčky', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-39', category: 'Permanentný make-up', name: 'Permanentný make-up obočia', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-40', category: 'Permanentný make-up', name: 'Permanentný make-up pier', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-41', category: 'Permanentný make-up', name: 'Korekcia permanentného make-upu', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-42', category: 'Permanentný make-up', name: 'Odstránenie permanentného make-upu', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-43', category: 'Permanentný make-up', name: 'Odstránenie tetovania', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-44', category: 'Obočie a mihalnice', name: 'Lash lifting', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-45', category: 'Obočie a mihalnice', name: 'Farbenie mihalníc', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-46', category: 'Obočie a mihalnice', name: 'Laminácia obočia', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-47', category: 'Obočie a mihalnice', name: 'Farbenie obočia', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-48', category: 'Obočie a mihalnice', name: 'Úprava a tvarovanie obočia', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-49', category: 'Obočie a mihalnice', name: 'Kompletný styling obočia', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-50', category: 'Doplnkové beauty služby', name: 'Nastrelovanie náušníc', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-51', category: 'Doplnkové beauty služby', name: 'Diagnostika pleti', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-52', category: 'Doplnkové beauty služby', name: 'Kozmetická konzultácia', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
  { id: 'elite-53', category: 'Doplnkové beauty služby', name: 'Odporúčanie domácej starostlivosti', subtitle: 'INDIVIDUÁLNA STAROSTLIVOSŤ', description: '', suitableFor: '', procedure: '', benefits: '', important: '', aftercare: '' },
];
