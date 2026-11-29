# Taaltrucs.nl — eenvoudige starter

Een kleine, snelle website voor kritische duidingen van woorden zoals **personeelstekort** en **marktconform salaris**.

## Term toevoegen

Maak een nieuw Markdown-bestand in `_termen/`, bijvoorbeeld `geen-budget.md`:

```md
---
title: Geen budget
category: Managementtaal
summary: Budget is een keuze binnen grenzen. Waar gaat het wel naartoe?
conclusion: "Geen budget betekent vaak dat iets anders voorrang krijgt."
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

De conclusie bij `conclusion` verschijnt in de zijbalk onder **In het kort**. Gebruik hiervoor een korte conclusie die door de tekst wordt gedragen.

Commit het bestand. De term verschijnt op de homepage en op `https://taaltrucs.nl/geen-budget/`.

Let op: het **bestand** bepaalt het URL-gedeelte achter de slash. Gebruik kleine letters en streepjes.

### Bronnen toevoegen

Voeg eventueel een lijst met bronnen toe aan de metadata tussen de `---` bovenaan een termbestand:

```yaml
sources:
  - title: Titel van het onderzoek
    url: https://voorbeeld.nl/onderzoek
    description: Toelichting op de relevante bevinding
```

Elke bron heeft een titel en URL; `description` is optioneel. De bronnen verschijnen onderaan de termpagina. Zonder bronnen verschijnt er geen bronnenlijst. Verwijs bij een specifieke bewering ook rechtstreeks in de tekst naar de betreffende bron, bijvoorbeeld: `Volgens [het onderzoek](https://voorbeeld.nl/onderzoek) ...`. Gebruik echte, controleerbare URL's en controleer of de bron de bewering ondersteunt.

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
