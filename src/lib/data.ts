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
  leadEmail: 'info@webdashagency.nl, info@lekkageexpert.nl',
  telegramChatId: '8585622183, 6452186622',
  reviewUrl: '',
  portalUrl: portalUrls[0],
  portalUrls,
  address: '',
  postalCode: '3036 KM',
  city: 'Rotterdam',
  region: 'Zuid-Holland',
  country: 'NL',
  kvk: '',
  webhook: 'https://webdash-lead-router.little-king-94cc.workers.dev',
  tagline: 'Lekdetectie in Rotterdam voor bewoners, VvE\u2019s en vastgoedbeheerders',
  price: '395,-',
  priceText: 'Vast tarief van €395,- excl. btw (inclusief 3 uur lekdetectie, vochtmeting, en erkend verzekeringsrapport)',
  publicLocation: '3036 KM Rotterdam',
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
  { slug: 'algemene-waterlekkage', name: 'Algemene Waterlekkage', icon: 'droplet', category: 'water-vocht', intro: 'Een natte plek zonder duidelijke bron? Wij onderzoeken leidingen, vloeren en constructies in woningen en bedrijfspanden en wijzen de oorzaak aan.' },
  { slug: 'badkamerlekkage', name: 'Badkamerlekkage', icon: 'droplet', category: 'water-vocht', intro: 'Vocht bij de benedenburen na het douchen? Wij onderzoeken afdichtingen, afvoeren en waterleidingen zonder de tegels te slopen.' },
  { slug: 'kelders-zwembaden', name: 'Kelders & Zwembaden', icon: 'waves', category: 'water-vocht', intro: 'Een vochtige kelder of een zwembad dat water verliest vraagt om een precieze diagnose. Wij meten waar het water binnenkomt en welke route het neemt.' },
  { slug: 'spouwmuurlekkage', name: 'Spouwmuurlekkage', icon: 'layers', category: 'water-vocht', intro: 'Vocht in de spouwmuur is van buitenaf vaak niet te zien. Met infrarood en vochtmeting vinden we de insteekplek zonder de gevel te openen.' },
  { slug: 'muren-plafonds', name: 'Muren & Plafonds', icon: 'layout', category: 'water-vocht', intro: 'Een vlek op het plafond kan beginnen bij de bovenburen. Wij onderzoeken de route van het water door vloeren en muren en leggen de bevindingen vast.' },
  { slug: 'daklekkages', name: 'Daklekkages', icon: 'home', category: 'dak-gevel', intro: 'Lekkage op de bovenste verdieping of onder een plat dak van een complex? Wij traceren de bron op het dak en de route naar binnen.' },
  { slug: 'daken-glaskoepels', name: 'Daken & Glaskoepels', icon: 'sparkles', category: 'dak-gevel', intro: 'Glaskoepels en platte daken lekken vaak op naden en aansluitingen. Wij inspecteren de constructie en tonen waar het water binnentreedt.' },
  { slug: 'bitumen-dakinspectie', name: 'Bitumen Dakinspectie', icon: 'layers', category: 'dak-gevel', intro: 'Bitumen veroudert door zon en vorst. Een gerichte inspectie laat zien waar scheuren en naden water doorlaten, vóór de schade groter wordt.' },
  { slug: 'pvc-dakinspectie', name: 'PVC Dakinspectie', icon: 'search', category: 'dak-gevel', intro: 'PVC-dakbedekking geeft vaak verlies op lassen en doorvoeren. Wij controleren het membraan en de aansluitingen, ook op verborgen beschadiging.' },
  { slug: 'balkon-dakgoten', name: 'Balkon & Dakgoten', icon: 'droplet', category: 'dak-gevel', intro: 'Wateroverlast onder een balkon of langs de gevel wijst vaak op een goot- of balkonprobleem. Wij onderzoeken de vermoedelijke bronnen gericht.' },
  { slug: 'kozijnen-gevel', name: 'Kozijnen & Gevel', icon: 'building', category: 'dak-gevel', intro: 'Water langs kozijnen of door de gevel laat zich met het oog zelden vinden. Wij controleren aansluitingen en afdichtingen met meetapparatuur.' },
  { slug: 'muren-voegen', name: 'Muren & Voegen', icon: 'layout', category: 'dak-gevel', intro: 'Terugkerende vochtplekken na regen wijzen vaak op verweerd voegwerk. Wij bepalen waar het water de muur binnendringt en wat dat voor herstel betekent.' },
  { slug: 'schoorsteeninspectie', name: 'Schoorsteeninspectie', icon: 'flame', category: 'dak-gevel', intro: 'Vocht langs de schoorsteen komt vaak door de aansluiting op het dak. Wij inspecteren kap, loodslab en metselwerk zonder destructief werk.' },
  { slug: 'vensters-deuren', name: 'Vensters & Deuren', icon: 'eye', category: 'dak-gevel', intro: 'Tocht of vocht rond ramen en deuren kan verschillende oorzaken hebben. Met thermografie en vochtmeting bepalen wij wat de werkelijke bron is.' },
  { slug: 'gaslek-detectie', name: 'Gaslek Detectie', icon: 'alert', category: 'leidingen-gas', intro: 'Vermoedt u een gaslek? Bel direct 112 en verlaat de woning. Wanneer de situatie veilig is, meten wij waar het gas ontsnapt.' },
  { slug: 'waterleidingen', name: 'Waterleidingen', icon: 'droplet', category: 'leidingen-gas', intro: 'Waterverlies uit verborgen leidingen of een gezamenlijke stijgleiding lokalisieren wij met drukonderzoek en akoestische meting, per verdieping.' },
  { slug: 'verwarming-vloerverwarming', name: 'Verwarming & Vloerverwarming', icon: 'thermometer', category: 'leidingen-gas', intro: 'Drukverlies op de cv of koude plekken in de vloer wijzen op waterverlies. Wij zoeken het lek in het leidingtraject zonder de vloer open te breken.' },
  { slug: 'sifons-afvoerleidingen', name: 'Sifons & Afvoerleidingen', icon: 'wrench', category: 'leidingen-gas', intro: 'Een nat kastje of vocht onder de gootsteen komt vaak uit een sifon of afvoerleiding. Wij bepalen of de bron zichtbaar of verborgen is.' },
  { slug: 'vloerleidingwerk-inspectie', name: 'Vloerleidingwerk Inspectie', icon: 'search', category: 'leidingen-gas', intro: 'Leidingen in de vloer zijn onzichtbaar, hun lekkages niet altijd. Met camera en traceergas brengen wij in kaart wat er onder de vloer gebeurt.' },
  { slug: 'ontstopping-service', name: 'Ontstopping Service', icon: 'wrench', category: 'leidingen-gas', intro: 'Een verstopte afvoer kan wateroverlast geven en druk op leidingen zetten. Wij ontstoppen en controleren direct of er ook een lek speelt.' },
  { slug: 'erkend-lekdetectierapport', name: 'Opstellen Erkend Lekdetectierapport', icon: 'clipboard', category: 'speciaal', intro: 'Een technisch rapport met bevindingen, foto\u2019s en meetresultaten, bruikbaar voor uw verzekeraar, uw VvE en de herstelpartij.' },
  { slug: 'second-opinion-lekkage', name: 'Second Opinion Lekkage', icon: 'eye', category: 'speciaal', intro: 'Terugkerende lekkage of twijfel over een eerdere diagnose? Wij herbeoordelen de bevindingen met aanvullende onderzoeksmethoden.' },
  { slug: 'warmteverlies-tocht-inspectie', name: 'Warmteverlies & Tocht Inspectie (Thermografisch)', icon: 'wind', category: 'speciaal', intro: 'Thermografie maakt zichtbaar waar warmte ontsnapt en waar tocht binnenkomt. Inzichtelijk voor bewoners, VvE\u2019s en beheerders.' },
  { slug: 'technisch-hersteladvies', name: 'Technisch Hersteladvies', icon: 'file', category: 'speciaal', intro: 'Wij vertalen onderzoeksresultaten naar een helder hersteladvies, waarmee onderhoudspartijen en beheerders gericht aan de slag kunnen.' },
];

export const specializations = [
  { slug: 'algemene-waterlekkage', name: 'Algemene Waterlekkage', icon: 'droplet', desc: 'Vocht zonder duidelijke bron in woning of bedrijfspand? Wij wijzen de oorzaak aan met gericht onderzoek.' },
  { slug: 'badkamerlekkage', name: 'Badkamerlekkage', icon: 'droplet', desc: 'Vocht bij de benedenburen na het douchen? Wij onderzoeken afdichtingen, afvoer en leidingen zonder sloop.' },
  { slug: 'muren-plafonds', name: 'Muren & Plafonds', icon: 'layout', desc: 'Een vlek op het plafond kan vanuit de bovenwoning komen. Wij volgen het water door de constructie.' },
  { slug: 'daklekkages', name: 'Daklekkages', icon: 'home', desc: 'Lekkage op de bovenste verdieping of onder een plat dak? Wij traceren de bron en de route naar binnen.' },
  { slug: 'waterleidingen', name: 'Waterleidingen', icon: 'wrench', desc: 'Waterverlies uit verborgen leidingen of een stijgleiding lokaliseren wij met drukonderzoek en akoestiek.' },
  { slug: 'erkend-lekdetectierapport', name: 'Erkend Lekdetectierapport', icon: 'clipboard', desc: 'Technisch rapport met foto\u2019s en meetresultaten, bruikbaar voor verzekeraar, VvE en herstelpartij.' },
];

export type Location = { slug: string; name: string; intro: string; lat: number; lng: number; arrivalTime: string };

export const locations: Location[] = [
  { slug: 'rotterdam', name: 'Rotterdam', intro: 'Van jaren-30 panden en portiekwoningen tot nieuwbouwappartementen en bedrijfspanden: in Rotterdam onderzoeken wij lekkages in elk woningtype, ook wanneer meerdere woningen of de VvE betrokken zijn.', lat: 51.9225, lng: 4.4792, arrivalTime: '± 30 min' },
  { slug: 'schiedam', name: 'Schiedam', intro: 'In Schiedam staan veel oudere rijtjes- en portiekwoningen waarin leidingen en afvoeren decennia in gebruik zijn. Wij vinden de bron van vocht zonder onnodig breekwerk.', lat: 51.9199, lng: 4.3922, arrivalTime: '± 30 min' },
  { slug: 'vlaardingen', name: 'Vlaardingen', intro: 'Naoorlogse wijken en nieuwbouw naast elkaar: in Vlaardingen helpen we bewoners en verhuurders snel vast te stellen waar vocht en water vandaan komen.', lat: 51.9042, lng: 4.3392, arrivalTime: '± 30 min' },
  { slug: 'spijkenisse', name: 'Spijkenisse', intro: 'Spijkenisse telt veel appartementen in VvE-verband. Wij onderzoeken lekkages tussen woningen en leggen de bevindingen vast voor gezamenlijke besluitvorming.', lat: 51.8459, lng: 4.3283, arrivalTime: '30 – 45 min' },
  { slug: 'capelle-aan-den-ijssel', name: 'Capelle aan den IJssel', intro: 'Woningen uit de jaren zestig en zeventig met platte daken en verouderde leidingen: in Capelle aan den IJssel zoeken wij het lek voordat er wordt gesloopt.', lat: 51.9292, lng: 4.5778, arrivalTime: '± 30 min' },
  { slug: 'ridderkerk', name: 'Ridderkerk', intro: 'Dorpse wijken en ruime vrijstaande woningen met kruipruimtes: in Ridderkerk achterhalen wij waar vocht vandaan komt, ook wanneer het lang onzichtbaar bleef.', lat: 51.8725, lng: 4.5906, arrivalTime: '30 – 45 min' },
  { slug: 'barendrecht', name: 'Barendrecht', intro: 'Gezinswoningen met uitbouwen en dakgoten: in Barendrecht onderzoeken wij aansluitingen en afwatering wanneer vochtplekken steeds terugkomen.', lat: 51.8542, lng: 4.5347, arrivalTime: '± 30 min' },
  { slug: 'dordrecht', name: 'Dordrecht', intro: 'Historische panden met kelders en oude constructies vragen om zorgvuldig onderzoek. In Dordrecht vinden wij de lekkage zonder het pand te beschadigen.', lat: 51.7855, lng: 4.6653, arrivalTime: '30 – 45 min' },
  { slug: 'delft', name: 'Delft', intro: 'Monumenten, studentenkamers en huurwoningen: in Delft onderzoeken wij lekkages met respect voor oud materiaal en met duidelijke rapportage voor elke partij.', lat: 52.0116, lng: 4.3571, arrivalTime: '± 30 min' },
  { slug: 'den-haag', name: 'Den Haag', intro: 'Van herenhuizen tot hoogbouwappartementen: in Den Haag volgen wij het water door meerdere bouwlagen en leggen wij de bevindingen vast voor bewoners en beheer.', lat: 52.0787, lng: 4.3130, arrivalTime: '30 – 45 min' },
  { slug: 'zoetermeer', name: 'Zoetermeer', intro: 'Woonwijken uit de jaren tachtig en negentig met vloerverwarming: in Zoetermeer zoeken wij drukverlies en vloerlekken op zonder de vloer te openen.', lat: 52.0607, lng: 4.4940, arrivalTime: '30 – 45 min' },
  { slug: 'gouda', name: 'Gouda', intro: 'Binnenstadpanden en nieuwbouwwijken vragen elk om een eigen aanpak. In Gouda meten wij de volledige situatie, van kelder tot dak.', lat: 52.0122, lng: 4.7123, arrivalTime: '30 – 45 min' },
  { slug: 'maassluis', name: 'Maassluis', intro: 'Woningen dicht bij het water krijgen wind en regen vol te verduren. In Maassluis onderscheiden wij lekkage van condensatie met gerichte metingen.', lat: 51.9206, lng: 4.2528, arrivalTime: '± 30 min' },
  { slug: 'hoogvliet', name: 'Hoogvliet', intro: 'Naoorlogse wijken met verouderde leidingen en daken: in Hoogvliet zoeken wij de lekkage en leggen wij de bevindingen begrijpelijk vast voor bewoners.', lat: 51.8658, lng: 4.3369, arrivalTime: '± 30 min' },
  { slug: 'papendrecht', name: 'Papendrecht', intro: 'Ruime woningen met kelders en grote dakgoten: in Papendrecht bepalen wij of vocht uit de bodem, de goot of een leiding komt.', lat: 51.8312, lng: 4.6878, arrivalTime: '30 – 45 min' },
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
