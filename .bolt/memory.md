# Project Memory — Lekkage Opsporen Rotterdam

## Centrale websiteconfiguratie

- `src/config/site.mjs` is de centrale websiteconfiguratie:
  - domain: https://www.lekkage-opsporen-rotterdam.nl
  - clientId: lekkage-opsporen-rotterdam
  - companyName: Lekkage Opsporen Rotterdam
  - publicEmail: info@lekkage-opsporen-rotterdam.nl
  - portalUrl/portalUrls: https://lekdetectie.leadswebdashagency.nl/api/leads
  - wordmarkBreakAfter: 2 (regelverdeling van het dynamische woordmerk)
- `company.name` wordt opgehaald uit `siteConfig.companyName` (in `src/lib/data.ts`).
- Het woordmerk in `Logo.astro` wordt dynamisch opgebouwd vanuit de bedrijfsnaam; `wordmarkBreakAfter` bepaalt na hoeveel woorden de naam wordt afgebroken. Zonder geldig breekpunt staat de volledige naam op één regel. Het aria-label is `"{company.name}, naar de homepage"`.
- Bij duplicatie van dit project alleen `src/config/site.mjs` aanpassen; bedrijfsnaam, logo, SEO, sitemap en leadrouting volgen automatisch.

## Dynamische domeininstellingen en SEO

- Alle websitegebonden SEO-instellingen gebruiken de centrale domeinconfiguratie.
- Dynamische canonical-generator in `Layout.astro`: `const canonical = new URL(Astro.url.pathname, Astro.site || Astro.url).href;` — self-referencing canonical op iedere pagina.
- OG-URL, og:image, Twitter Card, Schema.org LocalBusiness (@id, url), BreadcrumbList en BlogPosting volgen `company.domain`.
- SEO-titels en meta descriptions in alle pagina's zijn dynamische Astro-expressies met `company.name` (bijv. `title={`Contact | ${company.name}`}`); "Rotterdam" blijft de vaste geografische aanduiding in lokale teksten.
- Sitemap via `src/pages/sitemap.xml.ts` op basis van `company.domain`; robots.txt dynamisch via `src/pages/robots.txt.ts` naar `${siteConfig.domain}/sitemap.xml` (geen statisch bestand meer).

## Centrale dashboardbestemming en leadherkenning

- Alle aanvraagtypen (intake, configurator, whatsapp, contact, contact_bericht, review) gebruiken de gedeelde `sendLead`-functie in `src/lib/lead.ts`.
- Payloadstructuur: eerst `...fields`, daarna vaste metadata en routeringsvelden — centrale routeringsinstellingen hebben altijd voorrang op formuliergegevens. Precies één definitie van `ontvanger_email: company.leadEmail`.
- Het optionele e-mailadres van de bezoeker wordt uitsluitend als klantgegeven in het veld `email` meegestuurd.
- Alle websites binnen dit project gebruiken het centrale lekdetectiedashboard: https://lekdetectie.leadswebdashagency.nl/api/leads
- De bronwebsite wordt automatisch herkend via `bron_site` en `site_domain` (window.location.hostname); `source_url` bevat de exacte pagina.
- E-mailnotificaties staan uitgeschakeld: `leadEmail: ''` en `email_notifications_enabled: false`. Telegram-notificatie en dashboardregistratie blijven actief.
- De Cloudflare Worker (company.webhook) verzorgt de centrale leadverwerking; één Worker-verzoek per formulierverzending.
- Contactberichten verlopen via de bestaande berichtenpopup (`ContactMessageModal.astro`, triggers via `data-contact-message="true"`).

## Behouden architectuur

- De bestaande interactieve woningconfigurator (hotspots, leadformulierstappen, fotouploads) vormt de technische basis voor toekomstige specialistische configuratoren.
- WhatsApp-popup, telefoonknoppen, spoedfunctionaliteit en contactopslag ongewijzigd.
- 24 diensten, 15 locaties en de blogarchitectuur blijven staan; build levert 47 pagina's.
