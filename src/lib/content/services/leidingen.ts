import type { PageContent } from '@/lib/content/types';

export const leidingenContent: Record<string, PageContent> = {
  'gaslek-detectie': {
    sections: [
      {
        title: 'Vermoedt u een gaslek? Handel eerst veilig',
        paragraphs: [
          'Ruikt u gas, hoor u een sissend geluid of voelt u een onverklaarbare hoofdpijn of misselijkheid? Verlaat dan direct de woning, open geen schakelaars of vuur, en bel 112 vanaf een veilige plek. Daarna kan de storingsdienst van uw netbeheerder de situatie veilig maken.',
          'Pas wanneer de situatie veilig is, kunnen wij het onderzoek starten. Wij zoeken met gevoelige meetapparatuur naar de plek waar het gas ontsnapt, zodat de herstelling gericht kan plaatsvinden.',
        ],
      },
      {
        title: 'Onderzoek naar de bron van het gas',
        paragraphs: [
          'Met gasdetectieapparatuur meten wij langs leidingen, aansluitingen en installaties. Zo vinden we lekkende verbindingen die met het blote oog niet te zien zijn. Het onderzoek richt zich op de gasleiding in het pand en de aansluitingen op de installaties.',
        ],
        bullets: [
          'Meting met gevoelige gasdetectie langs de leidingen',
          'Controle van verbindingen en aansluitpunten',
          'Onderzoek van apparaten zoals de cv-ketel en het fornuis',
          'Schriftelijk rapport met de bevindingen',
        ],
      },
      {
        title: 'Herstel door een erkende vakman',
        paragraphs: [
          'Gasleidingen mogen alleen door een erkend installateur worden hersteld. Met ons rapport weet die precies waar het gas ontsnapt en wat er moet gebeuren. Zo wordt het herstel snel en veilig uitgevoerd.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Wat moet ik doen als ik gas ruik?',
        answer: 'Verlaat de woning, open geen deuren of ramen als dat niet veilig is, gebruik geen schakelaars of vuur, en bel 112. Bel pas daarna een onderzoek aan.',
      },
      {
        question: 'Kunnen jullie het gaslek ook repareren?',
        answer: 'Nee. Wij sporen het lek op. Het herstel van gasleidingen is voorbehouden aan een erkende installateur, die met ons rapport gericht kan werken.',
      },
      {
        question: 'Is een gaslek altijd voelbaar of ruikbaar?',
        answer: 'Nee. Gas heeft niet altijd een duidelijke geur, en kleine lekkages zijn soms pas met meetapparatuur vast te stellen.',
      },
    ],
  },

  waterleidingen: {
    sections: [
      {
        title: 'Lekkende waterleidingen in de woning',
        paragraphs: [
          'Waterleidingen blijven vaak verborgen achter wanden, in schachten of onder vloeren. Een lek in zo’n leiding merkt u pas wanneer er vocht, een dalende waterdruk of een hogere waterrekening optreedt. Oorzaken zijn corrosie, verouderde verbindingen, koperen leidingen die na jaren gaan lekken, of schade door werkzaamheden in het pand.',
          'Omdat de leiding onzichtbaar is, is het gissen naar de juiste plek zinloos. Een meting geeft duidelijkheid voordat er wanden of vloeren worden opengebroken.',
        ],
      },
      {
        title: 'Lokaliseren met akoestische en drukmetingen',
        paragraphs: [
          'Met akoestische meting luisteren wij naar het geluid dat water maakt wanneer het uit een leiding ontsnapt. Met drukmetingen controleren we het leidingnet op drukverlies. Samen geven deze methoden een goed beeld van het lek en de plek waar het zit.',
        ],
        bullets: [
          'Akoestische meting van de leidingen',
          'Drukmeting op het leidingnet',
          'Vochtmeting rond de vermoedelijke route',
          'Aanwijzing van de plek voor gericht herstel',
        ],
      },
      {
        title: 'Gericht openen in plaats van gissen',
        paragraphs: [
          'Met de aangewezen plek in het rapport kan een loodgieter gericht werken. Dat beperkt het aantal openingen in wanden en vloeren en houdt de kosten en de overlast laag.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe merk ik dat een waterleiding lekt?',
        answer: 'Let op een hogere waterrekening zonder duidelijke oorzaak, een dalende waterdruk, natte plekken of een muffe geur. Bij twijfel is een meting verstandig.',
      },
      {
        question: 'Moet de wand worden opengebroken om het lek te vinden?',
        answer: 'Niet per se. Met akoestische en drukmetingen bepalen wij de plek vaak zonder breekwerk.',
      },
      {
        question: 'Kan een oude koperen leiding lekken?',
        answer: 'Ja. Corrosie en verouderde verbindingen kunnen na verloop van tijd lekkages geven. Een meting laat zien of dat hier speelt.',
      },
    ],
  },

  'verwarming-vloerverwarming': {
    sections: [
      {
        title: 'Koude plekken en een lekkende vloerverwarming',
        paragraphs: [
          'Koude plekken in de vloer, een dalende cv-druk of een ketel die vaker bijvult, zijn vaak signalen van een lek in de verwarming. Bij vloerverwarming is het lek onder de vloer verborgen, en is het moeilijk te zien waar het water wegloopt. Het kan gaan om een beschadigde leiding, een lekkende verbinding of een slechte afdichting bij de verdeler.',
          'Een lekkende vloerverwarming kan ook tot vochtschade in de vloerconstructie leiden. Vroeg vaststellen van het lek beperkt die schade aanzienlijk.',
        ],
      },
      {
        title: 'Vinden van het lek zonder de vloer open te breken',
        paragraphs: [
          'Wij controleren het verwarmingssysteem op druk en lekkage en meten de vloer met vochtmeting en infrarood. Het infraroodbeeld laat zien waar de warmte ongewenst weglekt of waar vocht zich ophoopt. Zo vinden wij de plek van het lek zonder de vloer onnodig te openen.',
        ],
        bullets: [
          'Drukmeting op het verwarmingssysteem',
          'Infraroodbeeld van de vloer',
          'Vochtmeting van de vloerconstructie',
          'Controle van de verdeler en aansluitingen',
        ],
      },
      {
        title: 'Herstel met een duidelijke aanwijzing',
        paragraphs: [
          'Met het rapport weet de installateur waar het lek zit en wat er nodig is. Het herstel van de installatie gebeurt door een erkend vakman; wij leveren de meetgegevens die daarvoor nodig zijn.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Waarom zakt de cv-druk steeds?',
        answer: 'Dat kan wijzen op een lek in het verwarmingssysteem. Een drukmeting en een inspectie van de leidingen geven duidelijkheid.',
      },
      {
        question: 'Is een vloerverwarming lekken gevaarlijk?',
        answer: 'Het kan leiden tot vochtschade in de vloer en de ondergrond. Daarom is vroeg onderzoek verstandig.',
      },
      {
        question: 'Moet de vloer worden opgebroken?',
        answer: 'Niet altijd. Met meetapparatuur vinden wij vaak eerst de plek van het lek. Pas daarna wordt bepaald of gericht openen nodig is.',
      },
    ],
  },

  'sifons-afvoerleidingen': {
    sections: [
      {
        title: 'Trage afvoer en natte kastjes',
        paragraphs: [
          'Een trage afvoer, geurtjes uit de gootsteen of een nat kastje onder de keukenbank wijzen vaak op een lekkende sifon of een afvoer die niet goed aansluit. Die lekkages zijn klein, maar ze kunnen het hout van het kastje aantasten en vocht in de vloer of muur brengen zonder dat u het direct ziet.',
          'Ook afvoerleidingen in de muur of vloer kunnen lekken, vaak op de verbindingen. Dat is lastig te zien, omdat het water langs de buitenkant van de leiding kan lopen.',
        ],
      },
      {
        title: 'Onderzoek van sifon en afvoer',
        paragraphs: [
          'Wij controleren de sifon, de aansluitingen en de afvoerleiding met vochtmeting en infrarood. Zo zien we of het water uit de sifon komt of uit de leiding in de muur. Daarna bepalen we de snelste en meest gerichte oplossing.',
        ],
        bullets: [
          'Controle van sifon en aansluitingen',
          'Vochtmeting van kastjes, vloer en muur',
          'Infraroodbeeld van de afvoerroute',
          'Advies over vervanging of afdichting',
        ],
      },
      {
        title: 'Snel helderheid over de oorzaak',
        paragraphs: [
          'Met het rapport weet u of een nieuwe sifon volstaat of dat de afvoerleiding aanpassing nodig heeft. Dat voorkomt onnodige vervanging en houdt de schade beperkt.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kan een lekkende sifon veel schade geven?',
        answer: 'Ja, vooral in kastjes en de vloer eronder. Hout kan gaan rotten en schimmel ontstaan. Vroeg vaststellen beperkt die schade.',
      },
      {
        question: 'Is een verstopping hetzelfde als een lek?',
        answer: 'Nee. Een verstopping geeft een trage afvoer, een lek geeft vocht. Ze kunnen wel samen voorkomen, en wij controleren beide.',
      },
      {
        question: 'Moet ik de afvoer in de muur laten onderzoeken?',
        answer: 'Als het vocht niet uit de sifon lijkt te komen, is dat verstandig. Een meting laat zien of de leiding in de muur de oorzaak is.',
      },
    ],
  },

  'vloerleidingwerk-inspectie': {
    sections: [
      {
        title: 'Leidingen onder de vloer',
        paragraphs: [
          'Leidingen onder de vloer zijn onzichtbaar, maar een lek is dat niet. Water, gas en afvoer kunnen onder vloerafwerking door lopen, en een lekkage daar merkt u pas wanneer de vloer vochtig wordt, de afwerking loslaat of het water door een plint verschijnt. Bij oudere woningen is de kans op verouderde verbindingen groter.',
          'Een inspectie zonder de vloer volledig open te breken is daarom waardevol. Het geeft inzicht in wat er onder de vloer gebeurt, zonder onnodige schade.',
        ],
      },
      {
        title: 'Camera en traceergas',
        paragraphs: [
          'Met een inspectiecamera bekijken wij de leidingroute waar mogelijk. Met traceergas kunnen we het lek in een leiding opsporen, omdat het gas via de scheur of het lek naar buiten komt en op de juiste plek kan worden gemeten. Zo krijgen we een betrouwbaar beeld van de situatie.',
        ],
        bullets: [
          'Inspectie van de leidingroute met camera',
          'Traceergas om het lek in de leiding te vinden',
          'Vochtmeting van de vloer en ondergrond',
          'Aanwijzing van de plek voor gericht herstel',
        ],
      },
      {
        title: 'Gericht herstel',
        paragraphs: [
          'Met het rapport kan een vakman gericht openen op de juiste plek, in plaats van de hele vloer te verwijderen. Dat beperkt de kosten en de overlast.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Moet de hele vloer eruit om het lek te vinden?',
        answer: 'Niet altijd. Met camera en traceergas bepalen wij vaak de plek zonder de hele vloer te verwijderen.',
      },
      {
        question: 'Hoe merk ik dat er een lek onder de vloer is?',
        answer: 'Let op een vochtige vloer, loszittende afwerking, een natte plint of een hogere waterrekening zonder duidelijke reden.',
      },
      {
        question: 'Is traceergas veilig?',
        answer: 'Het traceergas wordt in beperkte hoeveelheden en onder controle ingezet door onze technici, volgens de geldende veiligheidsregels. Bewoners hoeven de woning niet te verlaten.',
      },
    ],
  },

  'ontstopping-service': {
    sections: [
      {
        title: 'Verstopping en wateroverlast',
        paragraphs: [
          'Een verstopte afvoer kan leiden tot wateroverlast in de keuken, badkamer of kelder. Vaak is het water dat blijft staan het eerste zichtbare gevolg, maar een verstopping kan ook druk op de leidingen zetten. Dat kan er op termijn toe leiden dat een verbinding lekt.',
          'Daarom kijken wij bij een ontstopping ook meteen of er sprake is van een lek. Ontstoppen en lekdetectie gaan hier hand in hand.',
        ],
      },
      {
        title: 'Ontstoppen en daarna controleren',
        paragraphs: [
          'Wij ontstoppen de leiding met geschikte apparatuur en controleren daarna of de afvoer weer goed doorloopt. Vervolgens meten wij of er sprake is van een lek in de leiding, bijvoorbeeld door vochtmeting langs de route.',
        ],
        bullets: [
          'Ontstopping van keuken-, bad- en vloerafvoeren',
          'Controle van de doorstroming na ontstopping',
          'Vochtmeting langs de afvoerroute',
          'Advies bij een lekkende leiding',
        ],
      },
      {
        title: 'Eén visite, duidelijke uitkomst',
        paragraphs: [
          'Door ontstoppen en lekdetectie te combineren, weet u in één bezoek of de verstopping de enige oorzaak is of dat er een lek bij komt kijken. Dat voorkomt een tweede bezoek en geeft u meteen duidelijkheid.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kunnen jullie een verstopping ook echt oplossen?',
        answer: 'Ja, wij ontstoppen de afvoer met geschikte apparatuur en controleren daarna de doorstroming.',
      },
      {
        question: 'Waarom loopt mijn afvoer steeds vol?',
        answer: 'Een terugkerende verstopping kan wijzen op een beschadigde of verzakte leiding. Een inspectie kan de oorzaak laten zien.',
      },
      {
        question: 'Is ontstoppen ook zonder lekdetectie mogelijk?',
        answer: 'Ja. Wij kunnen alleen ontstoppen. Als er ook een lek wordt vermoed, adviseren wij om de lekdetectie daarna te laten uitvoeren.',
      },
    ],
  },
};
