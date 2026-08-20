# Portfolio — Edem Junior Esseh

Portfolio personnel, développé en HTML5 / CSS3 / JavaScript pur (sans framework), présentant mon parcours et mes projets en tant qu'étudiant en Informatique à l'IAI-Togo (Institut Africain d'Informatique).

**Démo en ligne :** [mon-portfolio-bay-xi.vercel.app](https://mon-portfolio-bay-xi.vercel.app/)

## À propos

Le site est pensé autour d'une identité visuelle inspirée du monde réseau / ligne de commande (terminal, tables de statut d'interfaces `show ip interface brief`) — un clin d'œil à mon orientation réseaux (CCNA) et systèmes (GNU/Linux).

## Sections

- **Accueil** — présentation animée façon terminal (effet de frappe)
- **À propos** — parcours et formation
- **Compétences** — technologies maîtrisées, affichées comme des interfaces réseau actives
- **Projets**
  - **Pomodoro App** — application de gestion du temps (HTML/CSS/JS + Bootstrap)
  - **TRANSLOMÉ** — TP intégrateur réseaux (Cisco Packet Tracer) : plan d'adressage VLSM, configuration des équipements, services DHCP/DNS/HTTP, durcissement sécurité
- **Contact** — email, téléphone, LinkedIn, GitHub

## Stack technique

- HTML5
- CSS3 (variables CSS, grilles/flexbox, animations)
- JavaScript vanilla (aucune dépendance JS)
- Police : [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) + [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts

L'image de topologie réseau (TRANSLOMÉ) est encodée en base64 directement dans le HTML, donc aucune ressource externe n'est nécessaire à part les polices et les deux fichiers ci-dessous.

## Structure du projet

```
.
├── index.html      # Structure de la page
├── styles.css      # Mise en forme (thème terminal/réseau, responsive)
├── script.js       # Animation terminal, menu mobile, interactions
└── README.md
```

## Lancer le projet en local

Aucune installation requise — c'est du HTML/CSS/JS statique.

```bash
git clone https://github.com/essehedemjunior-collab/portfolio.git
cd portfolio
```

Puis ouvre simplement `index.html` dans ton navigateur (il charge `styles.css` et `script.js` automatiquement), ou lance un serveur local :

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Déploiement

Déployé sur [Vercel](https://vercel.com). Comme le site est composé de fichiers statiques, il est aussi compatible avec GitHub Pages, Netlify, ou tout hébergeur statique — il suffit de déposer `index.html`, `styles.css` et `script.js` à la racine (même dossier).

## Accessibilité & compatibilité

- Responsive (mobile, tablette, desktop)
- Focus clavier visible sur tous les éléments interactifs
- Respecte `prefers-reduced-motion` (désactive les animations si l'utilisateur le demande)

## Auteur

**Edem Junior Esseh**
Étudiant en Informatique — IAI-Togo (Institut Africain d'Informatique)

- Email : [essehedemjunior@gmail.com](mailto:essehedemjunior@gmail.com)
- Téléphone : [+228 98 31 77 28](tel:+22898317728)
- LinkedIn : [edem-junior-esseh](https://www.linkedin.com/in/edem-junior-esseh-79b400392)
- GitHub : [@essehedemjunior-collab](https://github.com/essehedemjunior-collab)

## Licence

Projet personnel — libre de consultation. Merci de ne pas réutiliser le contenu (bio, projets) tel quel sans autorisation.
