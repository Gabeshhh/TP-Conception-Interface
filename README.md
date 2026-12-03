# FestYval, compagnon numérique de festival

Application React qui permet de consulter le programme d'un festival de musique (2 jours, 3 scènes, 12 artistes). Elle est pensée d'abord pour le smartphone, en extérieur, au milieu de la foule.

## Lancer le projet

```bash
npm install
npm run dev
```

## Identité graphique

- **Nom** : *FestYval*, un festival imaginaire ancré à Montpellier (photo de la ville en fond d'en-tête).
- **Couleurs** : un fond crème chaud (`#ffe9be`) qui évoque le soleil et l'été, et un gris anthracite (`#333`) pour le texte et les éléments actifs. Ce fort contraste reste lisible en plein soleil.
- **Typographies** : *Courgette*, manuscrite et festive, pour le titre. *Bungee*, épaisse et très lisible, pour les noms d'artistes et les boutons de jour. *Arial* pour les informations secondaires.
- **Un code couleur par scène** : Atlas en rouge, Écho en bleu, Rivage en jaune.

## Fonctionnalités

- Choisir la journée affichée (samedi ou dimanche).
- Ajouter ou retirer un concert de sa sélection grâce au bouton « ★ Ajouter » / « ✓ Retirer » présent sur chaque carte.
- Consulter sa sélection avec l'onglet « ★ (n) », qui affiche le nombre de concerts choisis et le prix total (toujours faire payer ^^).
- Chaque concert affiche son prix.

## Choix de conception et principes ergonomiques

### 1. Loi de Fitts : les boutons de choix de la journée

- **Élément** : les deux boutons « Samedi » et « Dimanche » (`.jour`).
- **Choix** : chaque bouton occupe presque la moitié de la largeur de l'écran (`width: 48%`). Sa zone de clic est haute (`padding: 14px`) et il est placé juste sous l'en-tête, avant la liste des concerts.
- **Bénéfice** : la loi de Fitts dit qu'une cible est d'autant plus rapide et sûre à atteindre qu'elle est grande et proche. Avec une main, en marchant ou en étant bousculé, on change de journée du pouce sans viser précisément ni risquer de se tromper de bouton.

### 2. Loi de Hick : un seul niveau de choix, avec seulement trois options

- **Élément** : la barre de navigation (`<nav className="jours">`) : « Samedi », « Dimanche » et « ★ » (ma sélection).
- **Choix** : plutôt que d'afficher les 12 concerts d'un coup ou de proposer plusieurs filtres combinables (scène, style, horaire), l'utilisateur ne fait qu'un seul choix, entre trois options. La sélection personnelle n'est pas cachée dans un menu à part : c'est un onglet de plus dans la même barre. Le samedi est sélectionné par défaut, donc le programme s'affiche dès l'ouverture.
- **Bénéfice** : selon la loi de Hick, le temps de décision augmente avec le nombre d'options. Avec trois options seulement, le choix est quasi instantané et on accède au programme ou à sa sélection sans réfléchir à « quel filtre utiliser ».

### 3. Loi de Miller : découper le programme en groupes de 6 concerts

- **Élément** : la liste des concerts (`.liste-concerts`), filtrée par jour.
- **Choix** : on n'affiche jamais plus de 6 concerts à la fois, ceux de la journée choisie. Chaque carte ne contient que 4 informations, toujours dans le même ordre : horaire, artiste, scène, style.
- **Bénéfice** : la loi de Miller rappelle que la mémoire de travail retient environ 7 (± 2) éléments. Avec 6 concerts, le festivalier peut garder toute sa journée en tête, alors qu'une liste de 12 l'obligerait à faire défiler et à revenir en arrière pour comparer.

### 4. Gestalt : un code couleur par scène et les cartes comme regroupements

- **Éléments** : les cartes de concert (`.carte`), leur bordure gauche colorée et le badge de scène (`.badge-scene`).
- **Choix** :
  - *Similarité* : tous les concerts d'une même scène partagent la même couleur, sur la bordure gauche de la carte et sur le badge.
  - *Région commune* : chaque concert est enfermé dans une carte blanche avec une ombre, ce qui sépare nettement un concert du suivant.
  - *Proximité* : l'horaire, le nom et les badges sont collés les uns aux autres dans la carte, alors que les cartes sont espacées entre elles (`margin-bottom: 18px`).
  - *Différence* : un concert ajouté à la sélection change d'aspect (fond plus chaud, contour épais, bouton inversé « ✓ Retirer »), ce qui le distingue des autres.
- **Bénéfice** : l'œil associe immédiatement « rouge = Atlas », sans avoir à lire le nom de la scène. En parcourant la liste, on repère d'un coup d'œil tous les concerts d'une même scène. Comme les cartes sont triées par horaire, on voit aussi les concerts simultanés (par exemple 15h00 sur Atlas et 15h30 sur Écho) : deux couleurs différentes qui se suivent.

### 5. Loi de Jakob : reprendre des conventions déjà connues

- **Éléments** : le sélecteur de jour en forme d'onglets et la liste de cartes verticale.
- **Choix** :
  - Le jour actif est affiché en couleur inversée (fond sombre, texte clair), comme les onglets des applications de billetterie ou de festival (Fnac Spectacles, Shotgun, applis officielles de festivals).
  - Le programme est une liste verticale de cartes à faire défiler, le modèle le plus courant sur mobile.
  - Les badges arrondis (« pilules ») pour la scène et le style reprennent la façon dont les applis affichent habituellement des étiquettes.
- **Bénéfice** : la loi de Jakob dit que les utilisateurs passent la plupart de leur temps sur d'autres applications et s'attendent à ce que la nôtre fonctionne pareil. Le festivalier n'a rien à apprendre : il reconnaît tout de suite des onglets et une liste, et sait comment interagir.
# TP-Conception-Interface
