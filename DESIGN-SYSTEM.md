# Origines Media — Design System (Home Page)

Reference document pour la construction des pages internes du site.
Derniere mise a jour : 24 avril 2026.

---

## 1. Fondations

### Couleurs

```
Fond & texte
  --ink:       #0A0A0A    (texte principal, fonds sombres)
  --paper:     #F7F5F0    (fond principal, creme chaud)
  --pure:      #FFFFFF    (mega-menu, overlays)

Echelle de gris (stone)
  --stone900:  #141414
  --stone700:  #3A3A3A
  --stone500:  #6B6B6B
  --stone300:  #B8B6AF
  --stone100:  #E8E5DE
  --stone50:   #F0EDE6

Univers (5 piliers editoriaux)
  L'Esprit:    #7B5CD6  (dark: #4A2FA8)
  Le Corps:    #5AA352  (dark: #2A6F22)
  Les Liens:   #E67839  (dark: #B04E15)
  Le Monde:    #2E9B74  (dark: #0A6848)
  L'Avenir:    #2E94B5  (dark: #0A6383)

Rubriques header (hover fill-up)
  Articles:    #7B5CD6
  Collections: #D64C90
  Videos:      #2E94B5
  Guides:      #E67839
  Journal:     #C99B1E
  Boutique:    #5AA352

Accent supplementaire
  Rose:        #D64C90  (CTA principal, bloc guide hero)
  Indigo:      #5A66D6
  Or:          #C99B1E
  Brun:        #A07850
  Mauve:       #9B6B8D

Degrade CTA principal
  background: linear-gradient(135deg, #D64C90, #7B5CD6)
  Utilise pour : bouton header, CTA compact tablette, bouton "Toute la selection"
```

### Typographie

```
4 familles via next/font/google :

--display  Archivo        Titres, impact
--body     Inter Tight    Corps de texte, UI
--mono     JetBrains Mono Labels, meta, uppercase
--serif    Fraunces       Italiques editoriales, accents

Tailles recurrentes :
  Titre hero:       clamp(30px, 3.5vw, 50px)  --display 900
  Titre section:    clamp(30px, 4vw, 52px)     --display 900
  Titre interlude:  24px                       --display 800
  Titre carte:      15-18px                    --display 700-800
  Corps:            14-16px                    --body 400-500
  Label mono:       9-11px                     --mono 500-600, letter-spacing 0.12-0.22em, uppercase
  Accent serif:     <em> dans les titres       --serif italic 400-500

Regle cle :
  Les <em> dans les titres passent en --serif italic (jamais en --display italic).
  Le body text sur fond noir passe en font-weight 450-500 pour compenser l'effet optique.
```

### Espacement

```
  --max:   1360px   (largeur max container)
  --side:  48px     (padding lateral container)

  Sections :         margin-top 72px entre sections majeures
  Interludes :       margin 72px 0, padding 48px 0
  Chapter marks :    padding-top 48px, margin-bottom 20-32px
  Composants grille: gap 16-20px
```

### Forme

```
  ZERO border-radius partout (pas de pilules, pas d'arrondis).
  Exception unique : les dots/puces (border-radius: 50%).
  Boutons : rectangulaires, bords droits.
  Thumbnails : rectangulaires, bords droits.
  Tags : rectangulaires.
```

---

## 2. Composants recurrents

### Chapter mark

Bandeau de section avec numero de chapitre.

```css
font-family: var(--mono);
font-size: 11px;
letter-spacing: 0.14-0.18em;
text-transform: uppercase;
border-top: 1px solid var(--ink);  /* ou transparent sur fond noir */
```

Structure : `Ch.01 / A la une`

### Section header

Grille 2 colonnes : titre a gauche, CTA ou contenu a droite.

```
Gauche :
  - Kicker (dot + label mono uppercase, stone500)
  - Titre h2 (--display 900, avec <em> --serif italic)
  - Deck (--body 15px, stone500/opacity 0.5 sur fond noir)

Droite :
  - CTA type "Toute la selection ->" (--mono 11px uppercase, stone500)
  - ou contenu complementaire
```

### Interlude (widget 50/50)

Grille 3 colonnes : `1fr 1px 1fr` avec separateur central.

```
Chaque moitie :
  - halfHead (dot 6px + label mono 10px uppercase)
  - halfTitle (--display 800, 24px, avec <em>)
  - halfDesc (--body 14px, stone700)
  - halfCta (--mono 10px uppercase, stone500, fleche ->)
```

Responsive : passe en 1 colonne a 880px.

### Carte article

```
Grille : thumbnail + contenu
  - Tag univers (--mono 9px, couleur univers)
  - Titre (--display 700-800, 15-18px)
  - Extrait (--body 13px, stone500, line-clamp 2)
  - Meta (--mono 9px, "Auteur · X min")
  - Hover : titre underline 1px, thumbnail opacity 0.85
```

### Carte video

```
  - Thumbnail 16:9 sans border-radius
  - Play button centre (apparait au hover, drop-shadow)
  - Badge duree (--mono 11px, fond rgba noir, bottom-right)
  - Nom programme (--mono 9px, couleur programme)
  - Titre (--display 700, 15px)
  - Hover : scale 1.04, opacity 0.8
```

### Bouton CTA principal

```css
background: linear-gradient(135deg, #D64C90, #7B5CD6);
color: #fff;
border: none;
font-family: var(--mono);
font-size: 10px;
font-weight: 500;
letter-spacing: 0.14em;
text-transform: uppercase;
height: 36px;
padding: 0 16px;
hover: filter brightness(1.1), box-shadow rose
```

### Bouton secondaire / action

```css
width: 36px;
height: 36px;
border: 1px solid rgba(10,10,10,0.2);
background: transparent;
hover standard: border stone400, bg stone50
hover actif: bg #7B5CD6, color #fff
```

### Navigation link (header)

```
Fill-up hover : pseudo-element ::before, height 0->100%
background: var(--hover) (couleur propre a chaque rubrique)
color passe de --ink a --paper au hover
Transition: 0.35s cubic-bezier(0.65, 0, 0.35, 1)
Numero devant en --mono 9px opacity 0.4
```

### Dropdown (nav item)

```
Position absolute, top: calc(100% + 4px)
Background: --paper, border 1px rgba, box-shadow
Animation: opacity + translateY(-6px) -> 0
Liens avec tiret colore a gauche (::before 6px -> 10px au hover)
"Voir tout" en bas : --mono 10px uppercase, fleche ->
Pont invisible (::before height 8px) pour le curseur
```

---

## 3. Patterns d'interaction

### Hover fill-up

```css
element::before {
  content: '';
  position: absolute;
  inset: auto 0 0 0;
  height: 0;
  background: var(--couleur);
  transition: height 0.35s cubic-bezier(0.65, 0, 0.35, 1);
  z-index: -1;
}
element:hover::before { height: 100%; }
element:hover { color: var(--paper); }
```

Utilise pour : boutons nav, bouton Univers.

### Lien CTA fleche

```
display: inline-flex; align-items: center; gap: 6-8px;
--mono 10px uppercase, stone500
hover: color --ink, gap augmente de 4px
Fleche SVG 14x14 ou entite &rarr;
```

### Vote interactif (DailyPoll)

```
Avant vote : boutons avec dot colore, border au hover
Apres vote : barres animees (cubic-bezier 0.22,1,0.36,1), pourcentage colore
Persistance : localStorage
Animation : double requestAnimationFrame pour trigger CSS
```

### Expand/collapse

```css
.container {
  display: grid;
  grid-template-rows: 0fr;
  overflow: hidden;
  transition: grid-template-rows 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
.container.open { grid-template-rows: 1fr; }
.container > * { min-height: 0; overflow: hidden; }
```

### Scroll to top

```
Bouton fixe, bottom: 28px, right: 28px, z-index: 90
Apparait apres 600px de scroll
Fond --paper, hover inverse noir
40x40px, 36px sur mobile
```

---

## 4. Layout des sections (ordre homepage)

```
1.  IntroOverlay     Animation d'entree
2.  Ticker           Barre "EN DIRECT" avec horloge
3.  SiteHeader       Nav sticky, mega-menu, search, CTA
4.  HeroCarousel     3 colonnes : article principal + dossier/video/guide + 3 articles
5.  Interlude 1      Parutions de la semaine + Question/Sondage + Question du jour
6.  Spotlight        Choix de la redaction (pleine largeur) + canaux + 3 articles
7.  Feed             Grille d'articles filtrables par univers, tri, infinite scroll
8.  Triad            3 colonnes editoriales
9.  Interlude 2      Lettre du dimanche + Reco du jour
10. VideoChannel     Programmes video (Netflix rows) sur fond noir
11. Immersions       Reportages immersifs
12. Interlude 3      Newsletter + Chiffres
13. Voix             Voix de la communaute
14. Interlude 4      La redaction + Le mot de la semaine
15. Recos            Recommandations
16. Shop             Boutique
17. Marquee          Bandeau defilant
18. Footer           Manifesto + nav 4 colonnes + legal + wordmark geant
19. ScrollToTop      Bouton flottant fixe
```

---

## 5. Navigation (6 rubriques)

```
01  Articles     violet   #7B5CD6   Recits, Essais, Portraits, Enquetes, Immersions
02  Collections  rose     #D64C90   Le Divan, Le Signal, La Lettre, Le Carnet, Le Virage
03  Videos       bleu     #2E94B5   Reportages, Documentaires, Interviews, Shorts, Live, Nos formats
04  Guides       orange   #E67839   Masterclass, Ateliers, Programmes, Kits gratuits
05  Journal      or       #C99B1E   Lettre du dimanche, Question semaine, Sondages, Calendrier
06  Boutique     vert     #5AA352   Kit Introspection, Guide Mindset, Carnet, Pack Affiches
```

Mega-menu Univers : 5 colonnes, accent bar coloree par univers, tagline, sous-topics, lien "Explorer".

---

## 6. Fond noir (sections sombres)

Regles specifiques pour les sections sur fond `var(--ink)` :

```
Texte principal :    var(--paper) = #F7F5F0
Texte secondaire :   rgba(247, 245, 240, 0.5-0.55)
Texte tertiaire :    rgba(247, 245, 240, 0.3-0.4)
Bordures :           rgba(247, 245, 240, 0.06-0.12)
Body font-weight :   450-500 (bumpe vs 400 sur fond clair)
Hover links :        color var(--paper)
Hover boutons :      bg var(--paper), color var(--ink)
Social icons :       border rgba 0.2, hover inverse
```

---

## 7. Responsive breakpoints

```
1280px   Logo fixe, nav compacte, accountLabel masque
1080px   CTA texte -> CTA icone, numeros masques, hero 2 colonnes
880px    Nav masquee -> burger, hero 1 colonne, interludes 1 col
640px    Logo minimal (carre seul), tailles reduites, search compact
480px    Derniers ajustements taille, elements masques
```

---

## 8. Fichiers cles

```
src/app/globals.css                  Variables, reset, utilitaires
src/app/layout.tsx                   4 Google Fonts, metadata SEO
src/app/page.tsx                     Assemblage des sections
src/data/univers.ts                  Source de verite (5 univers, articles)
src/hooks/useScrollDirection.ts      Hook scroll pour header sticky
src/components/SiteHeader/           Header, mega-menu, search, nav
src/components/HeroCarousel/         Hero 3 colonnes
src/components/Interludes/           4 interludes 50/50
src/components/Spotlight/            Choix de la redaction
src/components/Feed/                 Grille d'articles
src/components/VideoChannel/         Programmes video
src/components/Footer/               Footer 4 colonnes + wordmark
src/components/ScrollToTop/          Bouton flottant retour en haut
```
