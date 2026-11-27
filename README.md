# Taaltrucs.nl — eenvoudige starter

Een kleine, snelle website voor kritische duidingen van woorden zoals **personeelstekort** en **marktconform salaris**.

- Website: `https://taaltrucs.nl`
- Elke term krijgt automatisch een URL zoals `/personeelstekort/`
- Geen database, betaalde hosting of JavaScript-framework nodig.
- Nieuwe termen voeg je toe als Markdown-bestand; GitHub Pages bouwt de website met Jekyll.

## Publiceren via GitHub Pages

1. Maak een **openbare** GitHub-repository, bijv. `taaltrucs`.
2. Upload **de inhoud** van deze map naar de hoofdmap van de repository. Dus `_config.yml` en `index.html` moeten direct in de repository-root staan.
3. Ga in GitHub naar **Settings → Pages → Build and deployment**.
4. Kies **Deploy from a branch**, `main`, `/(root)` en sla op. GitHub Pages verwerkt de Jekyll-bestanden automatisch.
5. Ga in dezelfde Pages-instellingen naar **Custom domain** en stel `taaltrucs.nl` in (het bestand `CNAME` is al aanwezig).
6. Maak bij de DNS-beheerder van `taaltrucs.nl` de volgende records aan:

   | Type | Naam | Waarde |
   | --- | --- | --- |
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | dwayneselsig.github.io |

   Gebruik de waarde `@` voor het hoofddomein voor zover je DNS-provider die notatie gebruikt. Verwijder conflicterende A/AAAA/CNAME-records voor dezelfde hosts; laat bestaande MX/TXT-records voor e-mail met rust.

7. Zodra het certificaat beschikbaar is, zet **Enforce HTTPS** aan in Settings → Pages. DNS-wijzigingen en HTTPS-provisioning kunnen tijd kosten.

> GitHub heeft exacte en actuele instructies: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

## Term toevoegen

Maak een nieuw Markdown-bestand in `_termen/`, bijvoorbeeld `geen-budget.md`:

```md
---
title: Geen budget
category: Managementtaal
summary: Budget is een keuze binnen grenzen. Waar gaat het wel naartoe?
claim: "Daar is geen budget voor."
reframe: "Is het onmogelijk, of heeft iets anders voorrang?"
question: "Welke prioriteiten zijn gesteld, en wie heeft die afweging gemaakt?"
tags: [budget, keuzes, prioriteiten]
---

## Wat betekent deze term?

Korte uitleg in gewone taal.

## Wat blijft onderbelicht?

De concrete vraag die je hieraan kunt verbinden.
```

Commit het bestand. De term verschijnt op de homepage en op `https://taaltrucs.nl/geen-budget/`.

Let op: het **bestand** bepaalt het URL-gedeelte achter de slash. Gebruik kleine letters en streepjes.

## Tekst of vormgeving wijzigen

- Homepage: `index.html`
- Teksten van de termen: `_termen/*.md`
- Vormgeving: `assets/styles.css`
- Opbouw van een termpagina: `_layouts/term.html`
- Algemene navigatie en footer: `_layouts/default.html`
- Sitegegevens: `_config.yml`

## Lokaal previewen (optioneel)

Met Ruby, Bundler en Jekyll geïnstalleerd kun je `bundle exec jekyll serve` gebruiken. Voor het online publiceren is dit niet nodig. Je kunt de site rechtstreeks via GitHub bewerken.

## Redactionele lijn

Maak onderscheid tussen wat een term *betekent*, wat hij *suggereert* en welke *vragen* nog openstaan. Een woord is niet automatisch fout of bewust misleidend.
