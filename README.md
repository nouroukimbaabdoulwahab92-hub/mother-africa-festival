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
- **Billetterie** : tickets inclinables avec reflet holographique, un bouton « Acheter » par pass vers la billetterie officielle Tikerama, promo affichée jusqu'à sa date de fin.
- **Fiches artistes** avec l'affiche officielle HD de chaque tête du line-up 2026.
- **Vidéos 2025** : le film officiel dans un téléphone, et des reels verticaux qui se lancent au survol puis s'ouvrent en grand avec le son.
- **Galerie HD** de l'édition 2025 et affiche du line-up 2025 (Asake, Didi B, Keblack, Gims, Himra, Lamano...).
- **Mother Africa Care** : l'action solidaire du festival à l'Orphelinat National de Filles de Grand-Bassam (vidéo + photos).
- **Conférence de presse** de lancement, **logos officiels** des partenaires.
- **Salons VIP**, **after party Drift**, **village exposants**, **FAQ**, carte et ajout à l'agenda (.ics).
- Responsive, accessible au clavier et respectueux du réglage « réduire les animations ».

## Technique

Site statique, sans framework ni dépendance :

```
index.html        la page
css/style.css     le design
js/stripes.js     les vagues WebGL (repli Canvas 2D)
js/son.js         le groove Web Audio
js/main.js        les interactions + les données du festival
assets/           portraits, affiches, galerie, presse, care, logos, vidéos
```

Le contenu modifiable (artistes, pass et tarifs, salons, FAQ) se trouve en haut de `js/main.js`.

## Sécurité

- Site 100 % statique : pas de serveur, pas de base de données, aucun formulaire ni donnée personnelle collectée.
- HTTPS forcé par GitHub Pages (HSTS actif).
- Politique de sécurité du contenu (CSP) : seuls les scripts du site s'exécutent ; seules Google Fonts et la carte Google sont autorisées en externe.
- Aucun script tiers, aucune dépendance, aucun secret dans le dépôt.
- E-mail et numéros de téléphone absents du code en clair : ils sont reconstitués dans le navigateur, ce qui les cache aux robots qui aspirent les contacts pour le spam.
- Les achats se font uniquement sur la billetterie officielle Tikerama.

## Lancer en local

Depuis le dossier du projet :

```
python -m http.server 8642
```

puis ouvrir http://localhost:8642.

## Crédits

Visuels, logo et line-up : Mother Africa Festival (KT7 Production). Lettrage « Mother Africa » extrait du logo officiel. Polices : Kenia, Love Ya Like A Sister et Outfit (Google Fonts).
