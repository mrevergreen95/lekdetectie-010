import { siteConfig } from '@/config/site.mjs';

const domain = siteConfig.domain;
const companyName = siteConfig.companyName;
const clientId = siteConfig.clientId;
const portalUrls = [siteConfig.portalUrl];

export const company = {
  name: companyName,
  clientId,
  domain,
  phone: '+31 6 1289 2333',
  phoneLink: 'tel:+31612892333',
  whatsapp: 'https://wa.me/31612892333',
  email: siteConfig.publicEmail,
  leadEmail: '',
  telegramChatId: '8585622183',
  reviewUrl: '',
  portalUrl: portalUrls[0],
  portalUrls,
  address: 'Zwaanshals',
  postalCode: '3036 KM',
  city: 'Rotterdam',
  region: 'Zuid-Holland',
  country: 'NL',
  kvk: '',
  webhook: 'https://webdash-lead-router.little-king-94cc.workers.dev',
  geo: { latitude: 51.9225, longitude: 4.4792 },
  tagline: 'Vind de lekkage zonder onnodig breekwerk',
  price: '395,-',
  priceText: 'Vast tarief van €395,- excl. btw (inclusief 3 uur lekdetectie, vochtmeting, en erkend verzekeringsrapport)',
  openingHours: [
    { day: 'Maandag', hours: '08:00 - 18:00' },
    { day: 'Dinsdag', hours: '08:00 - 18:00' },
    { day: 'Woensdag', hours: '08:00 - 18:00' },
    { day: 'Donderdag', hours: '08:00 - 18:00' },
    { day: 'Vrijdag', hours: '08:00 - 18:00' },
    { day: 'Zaterdag', hours: '09:00 - 13:00' },
    { day: 'Zondag', hours: 'Gesloten' },
  ],
} as const;

export type ServiceCategory = { slug: string; name: string; icon: string };

export const serviceCategories: ServiceCategory[] = [
  { slug: 'water-vocht', name: 'Waterlekkages & Vochtproblemen', icon: 'droplet' },
  { slug: 'dak-gevel', name: 'Dak & Gevel Lekkages', icon: 'home' },
  { slug: 'leidingen-gas', name: 'Leidingen, Gas & Installaties', icon: 'wrench' },
  { slug: 'speciaal', name: 'Speciale Diensten & Advies', icon: 'clipboard' },
];

export type Service = {
  slug: string;
  name: string;
  icon: string;
  category: string;
  intro: string;
};

export const services: Service[] = [
  { slug: 'algemene-waterlekkage', name: 'Algemene Waterlekkage', icon: 'droplet', category: 'water-vocht', intro: 'Vermoedt u een lek maar ziet u geen vlekken? Wij sporen waterlekkages op in leidingen, vloeren en wanden, zonder onnodig open te breken.' },
  { slug: 'badkamerlekkage', name: 'Badkamerlekkage', icon: 'droplet', category: 'water-vocht', intro: 'Een lekkende douche, kraan of badkamervloer kan maandenlang ongemerkt schade veroorzaken. Wij lokaliseren de bron met niet-destructieve technieken.' },
  { slug: 'kelders-zwembaden', name: 'Kelders & Zwembaden', icon: 'waves', category: 'water-vocht', intro: 'Vochtige kelders en lekkende zwembaden vragen om een precieze diagnose. Wij meten waar het water binnenkomt en welke route het neemt.' },
  { slug: 'spouwmuurlekkage', name: 'Spouwmuurlekkage', icon: 'layers', category: 'water-vocht', intro: 'Vocht in de spouwmuur is lastig te zien, maar kan grote schade aanrichten. Met infraroodmetingen vinden we de oorzaak zonder de gevel te slopen.' },
  { slug: 'muren-plafonds', name: 'Muren & Plafonds', icon: 'layout', category: 'water-vocht', intro: 'Vlekken, schimmel of afbladderend stucwerk op muren en plafonds wijzen vaak op een verborgen lek. Wij achterhalen waar het vandaan komt.' },
  { slug: 'daklekkages', name: 'Daklekkages', icon: 'home', category: 'dak-gevel', intro: 'Een druppelend plafond of een natte zolder vraagt om snelle actie. Wij traceren het lek op het dak en de route naar het pand.' },
  { slug: 'daken-glaskoepels', name: 'Daken & Glaskoepels', icon: 'sparkles', category: 'dak-gevel', intro: 'Glaskoepels en platte daken lekken vaak op naden en aansluitingen. Wij inspecteren de constructie en tonen de exacte locatie van het lek.' },
  { slug: 'bitumen-dakinspectie', name: 'Bitumen Dakinspectie', icon: 'layers', category: 'dak-gevel', intro: 'Bitumen daken verouderen en krijgen scheuren of blaasjes. Een gerichte inspectie laat zien waar het dak het begeeft.' },
  { slug: 'pvc-dakinspectie', name: 'PVC Dakinspectie', icon: 'search', category: 'dak-gevel', intro: 'PVC-dakbedekking kan lekken op lassen en doorvoeren. Wij controleren het membraan en de aansluitingen op onzichtbare beschadigingen.' },
  { slug: 'balkon-dakgoten', name: 'Balkon & Dakgoten', icon: 'droplet', category: 'dak-gevel', intro: 'Lekkende dakgoten en balkons geven vaak vocht aan de gevel en het plafond eronder. Wij achterhalen de route van het water.' },
  { slug: 'kozijnen-gevel', name: 'Kozijnen & Gevel', icon: 'building', category: 'dak-gevel', intro: 'Water dat langs kozijnen of de gevel naar binnen trekt, is vaak moeilijk te herkennen. Wij controleren aansluitingen en afdichtingen.' },
  { slug: 'muren-voegen', name: 'Muren & Voegen', icon: 'layout', category: 'dak-gevel', intro: 'Doorlopende vochtplekken op een muur kunnen komen door verweerde voegen. Wij onderzoeken waar het water de muur binnendringt.' },
  { slug: 'schoorsteeninspectie', name: 'Schoorsteeninspectie', icon: 'flame', category: 'dak-gevel', intro: 'Een lekkende schoorsteen leidt tot vochtschade en kan gevaarlijke situaties veroorzaken. Wij inspecteren de schoorsteen en de aansluitingen op het dak.' },
  { slug: 'vensters-deuren', name: 'Vensters & Deuren', icon: 'eye', category: 'dak-gevel', intro: 'Tocht of lekkage rond ramen en deuren kost energie en geeft vocht. Wij bepalen of de afdichting of de constructie het probleem is.' },
  { slug: 'gaslek-detectie', name: 'Gaslek Detectie', icon: 'alert', category: 'leidingen-gas', intro: 'Vermoedt u een gaslek? Bel direct 112 en verlaat de woning. Daarna onderzoeken wij met gevoelige meetapparatuur waar het gas ontsnapt.' },
  { slug: 'waterleidingen', name: 'Waterleidingen', icon: 'droplet', category: 'leidingen-gas', intro: 'Lekkende waterleidingen blijven vaak verborgen achter wanden of onder vloeren. Wij lokaliseren het lek met akoestische en drukmetingen.' },
  { slug: 'verwarming-vloerverwarming', name: 'Verwarming & Vloerverwarming', icon: 'thermometer', category: 'leidingen-gas', intro: 'Koude plekken, een dalende cv-druk of een lekkende vloerverwarming vragen om een gerichte diagnose. Wij vinden het lek zonder de vloer open te breken.' },
  { slug: 'sifons-afvoerleidingen', name: 'Sifons & Afvoerleidingen', icon: 'wrench', category: 'leidingen-gas', intro: 'Trage afvoer, geurtjes of natte kastjes onder de gootsteen wijzen vaak op een lekkende sifon of afvoer. Wij sporen het probleem snel op.' },
  { slug: 'vloerleidingwerk-inspectie', name: 'Vloerleidingwerk Inspectie', icon: 'search', category: 'leidingen-gas', intro: 'Leidingen in de vloer zijn onzichtbaar, maar een lek niet. Wij inspecteren met camera en traceergas wat er onder de vloer gebeurt.' },
  { slug: 'ontstopping-service', name: 'Ontstopping Service', icon: 'wrench', category: 'leidingen-gas', intro: 'Een verstopte afvoer kan leiden tot wateroverlast. Wij ontstoppen de leiding en controleren daarna of er ook sprake is van een lek.' },
  { slug: 'erkend-lekdetectierapport', name: 'Opstellen Erkend Lekdetectierapport', icon: 'clipboard', category: 'speciaal', intro: 'Een erkend rapport met bevindingen, meetresultaten en advies, bruikbaar voor uw verzekeraar of een aannemer.' },
  { slug: 'second-opinion-lekkage', name: 'Second Opinion Lekkage', icon: 'eye', category: 'speciaal', intro: 'Heeft een aannemer al een diagnose gesteld die u niet vertrouwt? Wij geven een onafhankelijke second opinion, zonder onnodig breekwerk.' },
  { slug: 'warmteverlies-tocht-inspectie', name: 'Warmteverlies & Tocht Inspectie (Thermografisch)', icon: 'wind', category: 'speciaal', intro: 'Met thermografie maken we zichtbaar waar warmte ontsnapt en waar tocht binnenkomt. Handig bij vocht, koude plekken en hoge energierekeningen.' },
  { slug: 'technisch-hersteladvies', name: 'Technisch Hersteladvies', icon: 'file', category: 'speciaal', intro: 'Na een lekkage weet u vaak niet wat de beste herstelmethode is. Wij adviseren over de juiste aanpak, zodat de reparatie blijvend werkt.' },
];

export const specializations = [
  { slug: 'badkamerlekkage', name: 'Badkamerlekkage', icon: 'droplet', desc: 'Lekkende douche, kraan of vloer? Wij vinden de bron zonder de tegels te slopen.' },
  { slug: 'daklekkages', name: 'Daklekkages', icon: 'home', desc: 'Druppels op zolder of een nat plafond? Wij traceren het lek op het dak en in het pand.' },
  { slug: 'verwarming-vloerverwarming', name: 'Verwarming & Vloerverwarming', icon: 'thermometer', desc: 'Koude plekken of een dalende cv-druk? Wij vinden lekkages in de verwarming en de vloer.' },
  { slug: 'gaslek-detectie', name: 'Gaslek Detectie', icon: 'alert', desc: 'Vermoedt u gaslucht? Bel direct 112. Daarna meten wij waar het gas ontsnapt.' },
  { slug: 'erkend-lekdetectierapport', name: 'Opstellen Erkend Lekdetectierapport', icon: 'clipboard', desc: 'Een onderbouwd rapport met meetresultaten en advies, bruikbaar voor uw verzekeraar.' },
  { slug: 'warmteverlies-tocht-inspectie', name: 'Warmteverlies & Tocht Inspectie', icon: 'wind', desc: 'Thermografische inspectie die warmteverlies en tocht zichtbaar maakt.' },
];

export type Location = { slug: string; name: string; intro: string; lat: number; lng: number; arrivalTime: string };

export const locations: Location[] = [
  { slug: 'rotterdam', name: 'Rotterdam', intro: 'In Rotterdam zien we uiteenlopende panden, van negentiende-eeuwse woningen tot moderne nieuwbouw aan de Maas. Lekkages verschuilen zich hier vaak in oude leidingen en platte daken.', lat: 51.9225, lng: 4.4792, arrivalTime: '± 30 min' },
  { slug: 'schiedam', name: 'Schiedam', intro: 'In Schiedam wonen veel mensen in oudere rijtjeshuizen en portiekwoningen. Vocht in de spouwmuur en lekkende afvoeren komen hier regelmatig voor.', lat: 51.9199, lng: 4.3922, arrivalTime: '± 30 min' },
  { slug: 'vlaardingen', name: 'Vlaardingen', intro: 'Vlaardingen kent een mix van naoorlogse woningen en nieuwbouwwijken. Wij helpen bewoners en verhuurders snel duidelijkheid te krijgen over de oorzaak van vocht.', lat: 51.9042, lng: 4.3392, arrivalTime: '± 30 min' },
  { slug: 'spijkenisse', name: 'Spijkenisse', intro: 'In Spijkenisse werken we veel met eengezinswoningen en appartementen in VvE-verband. Een onafhankelijk rapport helpt bij gezamenlijke besluitvorming.', lat: 51.8459, lng: 4.3283, arrivalTime: '30 – 45 min' },
  { slug: 'capelle-aan-den-ijssel', name: 'Capelle aan den IJssel', intro: 'In Capelle aan den IJssel staan veel woningen uit de jaren zestig en zeventig. Bij deze panden zijn de leidingen en platte daken vaak aan vervanging toe.', lat: 51.9292, lng: 4.5778, arrivalTime: '± 30 min' },
  { slug: 'ridderkerk', name: 'Ridderkerk', intro: 'Ridderkerk combineert dorpse woonwijken met ruime vrijstaande woningen. Vochtproblemen in kruipruimtes en kelders vragen hier om een zorgvuldige aanpak.', lat: 51.8725, lng: 4.5906, arrivalTime: '30 – 45 min' },
  { slug: 'barendrecht', name: 'Barendrecht', intro: 'In Barendrecht vinden we vooral gezinswoningen met tuinen en aanbouwen. Lekkages bij aansluitingen van uitbouwen en dakgoten komen hier vaak voor.', lat: 51.8542, lng: 4.5347, arrivalTime: '± 30 min' },
  { slug: 'dordrecht', name: 'Dordrecht', intro: 'Dordrecht is een stad met veel historische panden en grachten. Wij kennen de uitdagingen van vochtige kelders en oude gevels in deze omgeving.', lat: 51.7855, lng: 4.6653, arrivalTime: '30 – 45 min' },
  { slug: 'delft', name: 'Delft', intro: 'In Delft staan veel historische en monumentale panden. Wij zoeken de lekkage met respect voor het pand, zonder onnodig breekwerk.', lat: 52.0116, lng: 4.3571, arrivalTime: '± 30 min' },
  { slug: 'den-haag', name: 'Den Haag', intro: 'In Den Haag lopen we van statige herenhuizen tot moderne appartementen. Lekkages in woningen met meerdere bouwlagen vragen om een nauwkeurige meting.', lat: 52.0787, lng: 4.3130, arrivalTime: '30 – 45 min' },
  { slug: 'zoetermeer', name: 'Zoetermeer', intro: 'Zoetermeer heeft veel woonwijken uit de jaren tachtig en negentig. Bij deze woningen zien we vaak lekkages bij badkamers en vloerverwarming.', lat: 52.0607, lng: 4.4940, arrivalTime: '30 – 45 min' },
  { slug: 'gouda', name: 'Gouda', intro: 'In Gouda combineren we historische binnenstadpanden met nieuwere wijken. Wij helpen bij zowel vochtige kelders als lekkende daken.', lat: 52.0122, lng: 4.7123, arrivalTime: '30 – 45 min' },
  { slug: 'maassluis', name: 'Maassluis', intro: 'In Maassluis staan veel woningen dicht bij het water. Vocht door wind, regen en luchtvochtigheid is hier een veelvoorkomend probleem.', lat: 51.9206, lng: 4.2528, arrivalTime: '± 30 min' },
  { slug: 'hoogvliet', name: 'Hoogvliet', intro: 'In Hoogvliet wonen veel gezinnen in naoorlogse woningen. Wij zoeken de lekkage in leidingen, daken en gevels, en leggen de bevindingen helder uit.', lat: 51.8658, lng: 4.3369, arrivalTime: '± 30 min' },
  { slug: 'papendrecht', name: 'Papendrecht', intro: 'Papendrecht kent ruime woningen met tuinen en kelders. Vochtproblemen in kelders en lekkages bij dakgoten vormen hier de meeste vragen.', lat: 51.8312, lng: 4.6878, arrivalTime: '30 – 45 min' },
];

export const benefits = [
  'Non-destructief: geen onnodig breekwerk',
  'Erkend verzekeringsrapport',
  'Infrarood, traceergas, ultrasoon en endoscopie',
  'Duidelijk advies en een vast tarief',
  'Snelle beschikbaarheid in heel Rijnmond',
  'Ervaren specialisten in lekdetectie',
];

export const insuranceNote =
  'In 95% van de gevallen wordt het rapport vergoed door uw opstalverzekering.';
