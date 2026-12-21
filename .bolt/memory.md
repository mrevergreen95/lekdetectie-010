# Projectmemory — Lekdetectie 010

## Merkidentiteit (vast)
- Bedrijfsnaam: Lekdetectie 010
- Productiedomein: https://www.lekdetectie-010.nl
- Client ID: lekdetectie-010
- Publiek e-mailadres (alleen zichtbaar contactlabel voor de berichtenpopup): info@lekdetectie-010.nl
- leadEmail: '' (e-mailnotificaties uitgeschakeld)
- Publieke bedrijfslocatie: uitsluitend postcode + plaatsnaam, zijnde **3036 KM Rotterdam** (geen straat, geen coördinaten van een vestiging in de publieke output)
- Interactieve kaart: alleen de vijftien algemene plaatsmarkers, zonder aparte HQ-marker; Rotterdam is een gewone plaatsmarker met label "Rotterdam"

## Kleurconfiguratie (indigo-paars)
- brand.primary: #302B69 (donker indigo — navigatie, donkere secties, footer, headings)
- brand.primary-dark: #221E52
- brand.dark: #151333
- brand.deep: #1C1944
- brand.tint: #F0EFFF
- accent (primaire CTA indigo): #5142C5, hover #4031A5
- accent.light / lavendel voor highlights op donker: #C7C2FF
- ink (body): #1C2036, ink.muted: #555E75
- WhatsApp, spoed, validatie- en succeskleuren zijn functioneel behouden

## Commerciële positionering
- Breed lekdetectiebedrijf voor Rotterdam en omgeving (Rijnmond)
- Primaire doelgroep: particuliere woningeigenaren, huurders en bewoners
- Aanvullende doelgroepen: VvE's, VvE-beheerders, vastgoedbeheerders, verhuurders, eigenaren van bedrijfspanden, beheerders van appartementencomplexen
- Extra inhoudelijke expertise: lekkages tussen appartementen, boven-/benedenburen, gemeenschappelijke leidingen en stijgleidingen, huurwoningen, vastgoedbeheer
- Toon: direct, helder, oplossingsgericht; u-vorm

## Vaste onderdelen van deze website (niet wijzigen zonder opdracht)
- De interactieve woningconfigurator (LeadForm.astro) met alle tien hotspots (dak, cv-ketel, slaapkamer, muur, badkamer, plafond, woonkamer, keuken, vloer, kruipruimte) en de acht afbeeldingen in public/triage/ is een vast conversieonderdeel
- Behouden conversiearchitectuur: formulierflow Probleem → Pand → Urgentie → Contact, terugbelverzoek, spoed, WhatsApp-concept, fotoupload met compressie, contactopslag, berichtenpopup (ContactMessageModal), WhatsAppModal, MobileCallBar, ChatWidget
- Centrale configuratie: src/config/site.mjs (domain, clientId, companyName, wordmarkBreakAfter: 1, publicEmail, portalUrl/portalUrls)
- Centrale dashboardbestemming: https://lekdetectie.leadswebdashagency.nl/api/leads (via company.portalUrl(s))
- Bestaande Worker-integratie (webdash-lead-router) en Telegram-routing behouden; één Worker-verzoek per verzending
- 24 individuele dienstenpagina's (src/lib/content/services/*) en 15 individuele locatiepagina's (src/lib/content/locations/a.ts en b.ts), ieder met unieke content en per-pagina metaTitle/metaDescription
- Interactieve voorbereidingschecklist op de homepage (sectie #checklist): drie doelgroepen (bewoner, VvE, beheerder) met aanklikbare selectievakjes, voortgangsindicator, lokale browserinteractie en CTA naar #woningcheck
- Anker #woningcheck op de LeadForm-wrapper in Hero.astro
- Dynamische SEO-architectuur: dynamische canonical, sitemap.xml, robots.txt, blog.json, 47 sitemaproutes

## Opleverregels
- De publieke bedrijfslocatie bestaat uitsluitend uit postcode en plaatsnaam (3036 KM Rotterdam)
- Beschermde bestanden (LeadForm.astro, lead.ts, photo.ts, contact-storage.ts, ContactMessageModal.astro, WhatsAppModal.astro, MobileCallBar.astro, ChatWidget.astro) blijven byte voor byte intact
- Definitieve publicatie gebeurt door de beheerder
