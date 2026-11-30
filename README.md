# Mother Africa Festival 2026 · concept de site

Concept de site web pour la 5e édition du **Mother Africa Festival**, les 27 et 28 décembre 2026 à Marcory Zone 4, Abidjan (Côte d'Ivoire).

> Projet non officiel, réalisé comme proposition de site pour le festival.

**Voir le site en ligne :** https://nouroukimbaabdoulwahab92-hub.github.io/mother-africa-festival/

## Ce que fait le site

- **Vagues vivantes** : les bandes orange du logo sont dessinées en temps réel par un shader WebGL. Elles contournent le titre, ondulent et réagissent à la souris.
- **Son généré en direct** : un groove afro-house (grosse caisse, congas, shaker, basse, kalimba) est synthétisé dans le navigateur avec la Web Audio API, sans aucun fichier audio. Les visuels battent au rythme.
- **Intro** avec choix « entrer avec ou sans le son ».
- **Têtes d'affiche** en défilement horizontal épinglé (carrousel sur mobile).
- **Line-up façon affiche** : la photo de l'artiste suit le curseur au survol, une fiche s'ouvre au clic.
- **Billetterie** : tickets inclinables avec reflet holographique, panier avec total, confettis, paiement sur la billetterie officielle Tikerama.
- **Salons VIP**, **after party Drift**, **village exposants**, **galerie** des éditions passées, **FAQ**, carte et ajout à l'agenda (.ics).
- Responsive, accessible au clavier et respectueux du réglage « réduire les animations ».

## Technique

Site statique, sans framework ni dépendance :

```
index.html        la page
css/style.css     le design
js/stripes.js     les vagues WebGL (repli Canvas 2D)
js/son.js         le groove Web Audio
js/main.js        les interactions + les données du festival
assets/           logo, portraits des artistes, photos
```

Le contenu modifiable (artistes, pass et tarifs, salons, FAQ) se trouve en haut de `js/main.js`.

## Lancer en local

Depuis le dossier du projet :

```
python -m http.server 8642
```

puis ouvrir http://localhost:8642.

## Crédits

Visuels, logo et line-up : Mother Africa Festival (KT7 Production). Polices : Archivo Black, Bebas Neue et Outfit (Google Fonts).
