import type { PageContent } from '@/lib/content/types';

export const speciaalContent: Record<string, PageContent> = {
  'erkend-lekdetectierapport': {
    sections: [
      {
        title: 'Waarom een erkend rapport belangrijk is',
        paragraphs: [
          'Na een lekkage wil u vaak snel duidelijkheid, maar ook zekerheid voor uw verzekeraar en de aannemer die het herstel uitvoert. Een rapport met meetresultaten, foto-onderbouwing en een helder advies voorkomt discussie over de oorzaak en maakt de vervolgstap eenvoudiger.',
          'Het rapport beschrijft wat er is gemeten, waar het lek zit, welke methoden zijn gebruikt en wat de aanbevolen aanpak is. Daardoor is het ook bruikbaar voor een tweede beoordeling.',
        ],
      },
      {
        title: 'Wat er in het rapport staat',
        paragraphs: [
          'Het rapport bevat de bevindingen van het onderzoek, de gebruikte meetmethoden en de meetresultaten. Daarnaast geven wij een advies over de vervolgstap, zodat u weet welke herstelmaatregelen nodig zijn en welke niet.',
        ],
        bullets: [
          'Beschrijving van de bevindingen en de locatie van het lek',
          'Meetresultaten van vocht, infrarood en druk',
          'Gebruikte methoden en de reden daarvoor',
          'Advies over de vervolgstap en herstelopties',
        ],
      },
      {
        title: 'Bruikbaar voor verzekeraar en aannemer',
        paragraphs: [
          'Met dit rapport kunt u uw verzekeraar informeren over de oorzaak van de schade. Een aannemer kan er gericht mee werken, zonder eerst op zoek te gaan naar het lek. Dat bespaart tijd en voorkomt dubbel werk.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Wordt het rapport door verzekeraars geaccepteerd?',
        answer: 'Ons rapport is geschreven om door verzekeraars te worden beoordeeld. Of en in welke mate schade wordt vergoed, hangt af van uw polis en de afspraken met uw verzekeraar.',
      },
      {
        question: 'Hoe lang duurt het voordat ik het rapport heb?',
        answer: 'Het rapport ontvangt u na het onderzoek. Hoe lang dat duurt, hangt af van de omvang van het onderzoek en de situatie in uw woning.',
      },
      {
        question: 'Kan ik het rapport ook achteraf laten opstellen?',
        answer: 'Dat is in veel gevallen mogelijk, zolang de sporen van het lek nog meetbaar zijn. Neem contact met ons op om de mogelijkheden te bespreken.',
      },
    ],
  },

  'second-opinion-lekkage': {
    sections: [
      {
        title: 'Twijfel over de diagnose van een aannemer',
        paragraphs: [
          'Heeft een aannemer al een diagnose gesteld die u niet vertrouwt? Dat is begrijpelijk, zeker wanneer het herstel kostbaar is. Een second opinion geeft u een onafhankelijk oordeel, zonder dat wij zelf het herstel uitvoeren. Zo weet u of de voorgestelde aanpak logisch is.',
          'Vaak wordt bij een twijfelachtige diagnose meteen gesloopt of geopend. Een meting vooraf voorkomt dat er op basis van een vermoeden onnodig werk wordt gedaan.',
        ],
      },
      {
        title: 'Onafhankelijk onderzoek zonder onnodig breekwerk',
        paragraphs: [
          'Wij nemen de eerdere bevindingen mee en controleren die met onze eigen meetmethoden. Met infrarood, vochtmeting en drukmeting bepalen wij of de voorgestelde bron klopt en of er ook andere oorzaken mogelijk zijn.',
        ],
        bullets: [
          'Beoordeling van de eerdere diagnose en het voorstel',
          'Eigen meting met vocht, infrarood en druk',
          'Controle op alternatieve oorzaken',
          'Schriftelijk advies over de vervolgstap',
        ],
      },
      {
        title: 'Een tweede mening die u kunt gebruiken',
        paragraphs: [
          'U ontvangt een helder advies dat u kunt bespreken met uw aannemer of verzekeraar. Of de diagnose wordt bevestigd of aangepast, u weet daarna waar u aan toe bent.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Voeren jullie het herstel ook uit?',
        answer: 'Nee. Wij geven een onafhankelijk advies en een rapport. Het herstel laat u uitvoeren door een vakman van uw keuze.',
      },
      {
        question: 'Wat als de tweede mening anders is dan die van de aannemer?',
        answer: 'Dan heeft u twee onderbouwde meningen om te vergelijken. Het rapport is daarbij een goede basis voor het gesprek met de aannemer.',
      },
      {
        question: 'Kan een second opinion ook worden gevraagd voor een verzekeringszaak?',
        answer: 'Ja. Het rapport kan worden gebruikt als onafhankelijke onderbouwing. Hoe het wordt beoordeeld, hangt af van uw verzekeraar.',
      },
    ],
  },

  'warmteverlies-tocht-inspectie': {
    sections: [
      {
        title: 'Waar warmte ontsnapt en tocht binnenkomt',
        paragraphs: [
          'Warmteverlies en tocht zijn vaak onzichtbaar, maar ze kosten energie en veroorzaken koude plekken. Ze komen vaak voor bij ramen, deuren, kieren rond leidingen, zoldervloeren en de aansluitingen tussen gevel en dak. Op dezelfde plekken kan ook vocht binnendringen, waardoor de koude en het vocht vaak samen voorkomen.',
          'Met thermografie maken wij zichtbaar waar de warmte weglekt. Zo weet u welke delen van de woning het meeste verlies veroorzaken en waar eerst aandacht nodig is.',
        ],
      },
      {
        title: 'Thermografische inspectie',
        paragraphs: [
          'Met een warmtebeeldcamera inspecteren wij de woning van binnen en, waar mogelijk, van buiten. Temperatuurverschillen worden zichtbaar in kleuren, waardoor koude plekken en warmteverlies meteen duidelijk zijn. We combineren dit met vochtmeting om te zien of de koude plek ook vocht vasthoudt.',
        ],
        bullets: [
          'Warmtebeeld van gevels, ramen en deuren',
          'Inspectie van zolder, vloeren en dakaansluitingen',
          'Vochtmeting op plekken met koude of verdachte vlekken',
          'Overzicht van de grootste warmteverliezen',
        ],
      },
      {
        title: 'Van beeld naar gerichte maatregel',
        paragraphs: [
          'Het rapport laat zien welke plekken het meeste verlies veroorzaken, en welke maatregelen het meeste effect hebben. Dat kan helpen bij de keuze voor afdichting, isolatie of herstel van een aansluiting.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is thermografie ook geschikt bij vochtproblemen?',
        answer: 'Ja. Vochtige plekken koelen vaak anders af dan droge delen, waardoor de inspectie vocht zichtbaar kan maken.',
      },
      {
        question: 'Kan ik met thermografie zien welke isolatie nodig is?',
        answer: 'Het beeld laat zien waar warmte verloren gaat. Welke isolatiemaatregel het beste past, bepaalt u samen met een adviseur op basis van het rapport.',
      },
      {
        question: 'Moet de woning voor de inspectie verwarmd zijn?',
        answer: 'Ja. Een temperatuurverschil tussen binnen en buiten maakt warmteverlies zichtbaar. Wij adviseren de woning een tijd op temperatuur te houden voor het bezoek.',
      },
    ],
  },

  'technisch-hersteladvies': {
    sections: [
      {
        title: 'Na een lekkage weet u vaak niet wat te doen',
        paragraphs: [
          'Na een lekkage volgen vaak meerdere vragen: moet de wand open, is de afdichting voldoende, of is vervanging nodig? Zonder goede informatie is het lastig om de juiste herstelmethode te kiezen. Kiezen voor een te zware oplossing kost geld, en kiezen voor een te lichte oplossing zorgt dat het lek terugkomt.',
          'Met een technisch hersteladvies krijgt u een onafhankelijk oordeel over de juiste aanpak, gebaseerd op metingen in uw eigen woning.',
        ],
      },
      {
        title: 'Van meting naar herstelplan',
        paragraphs: [
          'Wij beginnen met de bevindingen van het onderzoek en leggen de oorzaak uit. Daarna beschrijven we de herstelopties, met de voor- en nadelen en de verwachte inspanning. Zo kiest u een aanpak die blijvend werkt.',
        ],
        bullets: [
          'Analyse van de oorzaak op basis van metingen',
          'Overzicht van de herstelopties',
          'Voor- en nadelen per methode',
          'Advies over de volgorde van de werkzaamheden',
        ],
      },
      {
        title: 'Blijvend herstel met een goede keuze',
        paragraphs: [
          'Met het advies kunt u gericht een vakman inschakelen en de werkzaamheden vergelijken. Dat voorkomt dat het lek na herstel opnieuw ontstaat omdat de oorzaak niet is aangepakt.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Voeren jullie het herstel zelf uit?',
        answer: 'Nee. Wij adviseren over de juiste aanpak. Het herstel laat u uitvoeren door een vakman van uw keuze.',
      },
      {
        question: 'Wanneer is een technisch hersteladvies zinvol?',
        answer: 'Wanneer u een lekkage heeft gehad en niet zeker weet welke herstelmethode het beste is, of wanneer er verschillende offertes liggen.',
      },
      {
        question: 'Is het advies ook zonder eerdere meting mogelijk?',
        answer: 'Het advies is het meest betrouwbaar wanneer er metingen zijn gedaan. Zonder meting wordt het advies vaak gebaseerd op een vermoeden.',
      },
    ],
  },
};
