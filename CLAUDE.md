# Hugo Site Factory

Ce repo est un template pour creer des sites blogs statiques avec Hugo, optimises SEO/GEO, heberges gratuitement sur GitHub Pages.

## Comment ca marche

Ce repo ne contient pas de site. Il contient les **instructions et templates** pour que Claude Code genere un site complet automatiquement.

### Premier lancement

1. L'utilisateur connecte Claude Code a ce repo
2. L'utilisateur tape `/create-site`
3. Claude pose les questions necessaires (nom du site, couleurs, categories, etc.)
4. Claude genere tout le site Hugo, les fichiers SEO, et configure le deploiement
5. L'utilisateur push sur GitHub, active GitHub Pages, le site est en ligne

### Utilisation courante

- `/create-article` : creer un nouvel article de blog (choix parmi plusieurs types : article standard, comparatif). Push automatiquement sur GitHub si le repo est configure
- `/seo-setup` : generer ou mettre a jour les fichiers SEO techniques de base (robots.txt, llms.txt, sitemap, structured data)
- `/seo` : mode interactif pour modifier/ajouter des elements SEO (meta tags, JSON-LD, audit on-page, etc.)
- `/serve` : lancer le serveur Hugo en local (previsualisation sur `http://localhost:1313/`)
- `/share` : lancer Hugo + ngrok pour partager le site via un lien public (accessible par n'importe qui)
- `/github-setup` : creer un repo GitHub, push le code et activer GitHub Pages (mise en ligne du site)
- `/github-deploy` : push les modifications vers GitHub et declencher le deploiement

## Structure du repo

```
.claude/
├── scripts/
│   └── fetch-image.sh           ← Recuperation auto d'image libre de droit (Openverse API)
├── skills/
│   ├── create-site.md           ← Workflow creation de site complet
│   ├── create-article.md        ← Workflow creation d'article (multi-types)
│   ├── seo-setup.md             ← Workflow fichiers SEO techniques (baseline)
│   ├── seo.md                   ← Mode interactif SEO (modifications ponctuelles)
│   ├── serve.md                 ← Lancer le serveur Hugo en local
│   ├── share.md                 ← Lancer Hugo + ngrok (partage public)
│   ├── github-setup.md          ← Creer un repo GitHub + activer GitHub Pages
│   └── github-deploy.md         ← Push et deployer sur GitHub Pages
└── templates/
    ├── data/
    │   ├── authors.yaml          ← 6 auteurs partages avec bios FR/EN, expertise, topics
    │   └── avatar-prompts.md     ← Prompts de generation des 6 avatars (Midjourney/DALL-E)
    ├── hugo-workflow.yml         ← GitHub Actions CI/CD
    ├── main.css                  ← Design system CSS complet (variables, composants, responsive, a11y)
    ├── articles/                 ← Templates d'articles par type
    │   ├── article-standard.md   ← Article informatif SEO + GEO (type par defaut)
    │   └── geo-comparatif.md     ← Article comparatif avec mise en avant
    ├── seo/                      ← Fichiers SEO techniques (editables)
    │   ├── robots.txt            ← Modele robots.txt
    │   ├── llms.txt              ← Modele llms.txt
    │   └── structured-data/      ← Schemas JSON-LD
    │       ├── article.json      ← Article (avec image et @id croise)
    │       ├── organization.json ← Organization (avec @id, logo, expertise)
    │       ├── author.json       ← Person (auteur)
    │       ├── breadcrumb.json   ← BreadcrumbList
    │       ├── website.json      ← WebSite (avec publisher @id)
    │       └── faq.json          ← FAQPage (genere auto depuis frontmatter)
    ├── layouts/
    │   ├── baseof.html           ← Layout de base (skip-to-content, fonts non-bloquantes, favicon)
    │   ├── home.html             ← Page d'accueil
    │   ├── list.html             ← Pages de liste
    │   ├── single.html           ← Page article (breadcrumb, TOC sticky, image hero, auteur, articles similaires)
    │   ├── sitemap-html.html     ← Page plan du site (liste toutes les pages)
    │   └── 404.html              ← Page 404 custom
    └── partials/
        ├── header.html           ← Header sticky (backdrop-filter, aria-labels, mobile menu)
        ├── footer.html           ← Footer (aria-label, lien plan du site)
        └── seo-head.html         ← Meta tags SEO complets + JSON-LD auto (OG avec image, Twitter, canonical, hreflang, author, article:section, FAQPage auto, Organization @id)
```

## Contexte du site

> Cette section est remplie automatiquement par le skill `/create-site`.
> Elle permet a Claude de connaitre le contexte du site pour les futures actions.

- **Nom du site** : Guide et Maison
- **Type dans le reseau** : B (mutualise), thematique maison et equipement B2C. Objectif vente de liens et mentions
- **Description (FR)** : Guides d'achat et comparatifs pour bien équiper sa maison : literie, électroménager, mobilier et rénovation énergétique.
- **Description (EN)** : Buying guides and comparisons to equip your home: bedding, home appliances, furniture and energy renovation.
- **URL** : `https://guide-et-maison.fr/` depuis le 2 decembre 2026, HTTPS force depuis le 3 decembre 2026 (certificat GitHub Pages emis apres 2 retraits/redeclarations du domaine, le premier certificat n etant jamais parti car le domaine avait ete declare avant la publication de la zone .fr) (domaine achete chez OVH par Manon, enregistre a l AFNIC le 2 decembre 2026, expiration 2 decembre 2029). Repo `https://github.com/manonmasa-svg/guide-et-maison`, deploiement auto a chaque push sur `main`. `static/CNAME` contient `guide-et-maison.fr` (ne pas supprimer) ; l ancienne adresse `manonmasa-svg.github.io/guide-et-maison/` et `www.guide-et-maison.fr` redirigent vers le domaine. DNS OVH (serveurs dns17/ns17.ovh.net) : 4 A 185.199.108-111.153, 4 AAAA 2606:50c0:8000-8003::153, CNAME www vers manonmasa-svg.github.io, MX et SPF OVH conserves pour la messagerie
- **Style** : magazine deco, inspire d'Elle Deco, Marie Claire Maison et Cote Maison (fond blanc, noir profond, lin chaud, accent terracotta, filets fins, angles droits)
- **Couleurs** : texte/primaire #1C1B19, fond #FFFFFF, fond alterne (lin) #F6F1EA, accent terracotta #A44A2F, texte secondaire #5E5852, bordures #E4DDD3
- **Polices** : Playfair Display (titres), Source Serif 4 (texte), Jost (interface, menus, meta) : hebergees sur le site (`static/fonts/`, `@font-face` en tete de `main.css`), aucune connexion a Google Fonts. Ne pas reintroduire de lien fonts.googleapis.com (les pages cookies et confidentialite affirment l inverse)
- **Logo** : typographique "Guide *et* Maison" dans le header (HTML/CSS), monogramme G sous un toit dans `static/favicon.svg`, version SVG complete dans `static/images/logo.svg`, image de partage `static/images/og-default.png` (1200x630)
- **Langue principale** : fr (la version EN en sous-dossier `/en/` est TOUJOURS active)
- **Categories (FR ↔ EN)** : Literie / Bedding ; Électroménager / Home appliances ; Mobilier et Décoration / Furniture and Decor ; Rénovation énergétique / Energy renovation ; Comparatifs / Comparisons ; Conseils Maison / Home tips
- **Slugs categories (FR ↔ EN)** : literie / bedding ; electromenager / home-appliances ; mobilier-et-decoration / furniture-and-decor ; renovation-energetique / energy-renovation ; comparatifs / comparisons ; conseils-maison / home-tips
- **Auteur principal du site** : `claire-beaumont`
- **Pages statiques** (layout `static-page`) : `a-propos` / `about`, `ligne-editoriale` / `editorial-policy`, `contact` / `contact`, `plan-du-site` / `site-map`. Pages legales sur le modele de Parole de RH et Club Digital (30 novembre 2026) : `mentions-legales` / `legal-notice`, `politique-de-confidentialite` / `privacy-policy`, `conditions-utilisation` / `terms-of-use`, `cookies` / `cookies`. Menus `footer` (colonne Informations : Le Blog, A propos, Ligne editoriale, Contact, Mentions legales, CGU) et `legal` (ligne du bas : Confidentialite, Cookies, Plan du site). Pas de lien RSS visible dans le footer (demande de Manon, 3 decembre 2026), le flux reste declare dans le head. Engagement publie : tout partenariat avec une marque est signale dans chaque comparatif ou elle figure. Si un outil de mesure d audience, des cookies ou un hebergeur de messagerie sont ajoutes, mettre a jour confidentialite + cookies FR et EN. Adresse e-mail de contact : `contact@guide-et-maison.fr` (ajoutee le 30 novembre 2026, sur le domaine retenu `guide-et-maison.fr`)

### Specificites techniques de ce site

- Hugo 0.167 (meme version dans `.github/workflows/hugo.yml`). Le template utilise `hugo.Sites`, `hugo.Data` et `.Language.Locale`, qui ne fonctionnent pas sur les anciennes versions
- Contenu FR dans `content/`, EN dans `content/en/` grace aux `[[module.mounts]]` de `hugo.toml` (ne pas les supprimer)
- Menus definis avec `pageRef` (resolution automatique du sous-chemin et de la langue)
- Liens internes dans les articles : toujours `{{< relref "blog/slug" >}}`, jamais d'URL en dur (le sous-chemin `/guide-et-maison/` disparaitra avec le domaine). Un relref casse fait echouer le build
- Textes d'interface traduits dans `themes/guide-et-maison/i18n/fr.toml` et `en.toml`
- **IndexNow (3 decembre 2026, demande de Manon, modele Parole de RH)** : cle `99d9ac62b01bf9384ce70d9dd342883e`, fichier `static/99d9ac62b01bf9384ce70d9dd342883e.txt` (ne pas supprimer ni renommer). A chaque push sur `main`, `.github/scripts/indexnow.py` compare le sitemap en ligne avec le nouveau et envoie a api.indexnow.org (Bing, Yandex, Seznam, Naver) les adresses nouvelles, modifiees (lastmod) ou supprimees, apres la mise en ligne (job `indexnow`). Un echec IndexNow ne bloque pas le site. Renvoi complet : `gh workflow run hugo.yml --ref main -f indexnow_all=true` (premier envoi complet fait le 3 decembre 2026, 130 adresses, HTTP 202). Penser a mettre `lastmod` a jour quand un article change, sinon il n est pas renvoye. Le build GitHub n utilise plus `--baseURL` : l adresse vient de `baseURL` dans `hugo.toml`
- **Rubriques accentuees (regle Parole de RH)** : le `_index.md` FR d'une rubrique dont le nom a des accents va dans `content/categories/[nom-en-minuscules-AVEC-accents]/` (ex : `électroménager`, `mobilier-et-décoration`, `rénovation-énergétique`), et le `pageRef` du menu FR garde aussi les accents. Sinon Hugo cree une rubrique en double, vide, qui ecrase la vraie (bug constate et corrige le 3 decembre 2026 : Mobilier et Decoration et Renovation energetique affichaient 0 article). Les URL restent sans accent grace a `removePathAccents`
- **Mise en page magazine (3 decembre 2026, inspiree de Cote Maison, Marie Claire Maison, Elle Deco)** : accueil = intro + article a la une en photo pleine largeur avec carte de titre chevauchante + derniers articles (4) + bloc "Nos guides essentiels" + une section par rubrique du menu avec carrousel horizontal (rubriques vides masquees). "Nos guides essentiels" est une selection editoriale dans `data/essentials.yaml` (liste de translationKey) : ne jamais l'appeler "les plus lus", le site n'a pas de mesure d'audience. Elements dynamiques dans `themes/guide-et-maison/assets/js/site.js` (sans bibliotheque ni traceur) : apparitions au defilement (classe `reveal`), carrousels (`data-carousel`), barre de lecture sur les articles, bouton retour en haut. Tout est neutralise si l'utilisateur demande moins d'animations (prefers-reduced-motion). Pas de header compact au scroll (choix de Manon)
- Article en plusieurs rubriques possible, la premiere sert au fil d'Ariane. La rubrique Comparatifs / Comparisons est reservee aux vrais comparatifs de marques (premier : meilleur matelas pour le dos, publie le 9 decembre 2026)
- **Articles programmes** : mettre une `date` et un `lastmod` futurs avec l heure et le fuseau (ex : `2026-12-09T08:00:00+01:00`). Hugo ne publie pas l article avant. Publication effective : tache planifiee LOCALE de l app Claude `guide-et-maison-publication-8h` (chaque jour vers 8 h 09, decalage automatique de l app) qui, si un article est date du jour, lance `gh workflow run hugo.yml` puis verifie les URL FR/EN et IndexNow. Elle ne tourne que si l app est ouverte et l ordinateur allume (sinon elle part au prochain lancement de l app). Programmer donc les articles a 8 h ou avant. Le cron GitHub du workflow (2 et 32 minutes de 7 h a 10 h UTC) reste en secours mais n est pas fiable : il n a jamais tourne le 9 decembre 2026 (article matelas publie a la main a 17 h 40) et les crons de Parole de RH partent avec plusieurs heures de retard. Previsualiser un article programme : configuration `hugo-avec-articles-programmes` de `.claude/launch.json` (port 1314, option --buildFuture). Le tableau des articles defile horizontalement sur mobile
- Avatars auteurs absents : le template affiche une pastille avec l'initiale tant que `static/images/authors/[id].webp` n'existe pas
- Images hero : source Unsplash depuis le 30 novembre 2026 (demande de Manon, rendu magazine), meme methode que Club Digital. Uniquement les photos "Licence Unsplash" gratuites (verifier la page de la photo, exclure Unsplash+). Recherche dans le navigateur sur unsplash.com, telechargement de la photo via le CDN images.unsplash.com (le lien /download et l API interne napi sont refuses hors navigateur), recadrage 1600x900 JPEG qualite 82 dans `static/images/blog/[slug-fr].jpg`. Credit FR "Photo : [photographe], Unsplash (recadree)", EN "Photo: [photographer], Unsplash (cropped)". Eviter : logos de marque lisibles (site qui vend des mentions), rendus 3D ou IA (ex. comptes Spacejoy), personnes. Les mentions legales et CGU FR/EN citent uniquement la licence Unsplash : si une autre source d image est utilisee, mettre ces 4 pages a jour. `fetch-image.sh` (Openverse) ne fonctionne pas sur ce poste (python3 et cwebp absents) Pexels autorise depuis le 10 decembre 2026 (choix de Manon pour l article aspirateur, photo Liliana Drew) : licence Pexels gratuite (aucune attribution requise, credit mis quand meme : FR "Photo : [photographe], Pexels (recadree)", EN "Photo: [photographer], Pexels (cropped)"), telechargement via images.pexels.com ; mentions legales et CGU FR/EN citent desormais les deux licences. Sur Unsplash, la plupart des photos d aspirateurs viennent de comptes de marques (Dreame, Kowon, Trouver) : a eviter.

## Propositions de sujets (demande de Manon, 8 decembre 2026)

A chaque `/create-article`, si Manon n'impose pas de sujet, commencer par lui **proposer plusieurs sujets** (comme sur Parole de RH et Club Digital) : un melange d'**articles standards** et de **comparatifs**, repartis sur les rubriques, sans doublon avec les articles existants (verifier titres et tags de `content/blog/`). Pour chaque sujet : prompt GEO (titre), mot-cle SEO, rubrique, type, et pour un comparatif la marque mise en avant proposee et 2 a 3 concurrents reels. Les volumes de recherche ne sont donnes que s'ils ont ete releves (Haloscan) : sinon le dire. Manon choisit, puis le workflow normal reprend.

## Suivi des publications (MEMORY.md)

Le fichier `MEMORY.md` a la racine trace tous les articles publies, classes par semaine. Il est mis a jour automatiquement par `/create-article`.

**Limite de publication : 4 articles par semaine maximum.** Avant chaque creation d'article, le systeme verifie le quota. Si 4 articles sont deja publies dans la semaine en cours, l'utilisateur est averti.

Cette limite sert a eviter la publication en masse et a maintenir un rythme de publication regulier, ce qui est meilleur pour le SEO.

## Garde-fou anti-invention (regle absolue, prime sur toute exigence de forme)

Regle issue d'un audit factuel mene en aout 2026 sur un blog du reseau comptant 100 articles. Ce qui y avait ete trouve : une citation attribuee a une personne nommee inexistante, un organisme de reference inexistant cite dans 4 articles avec des chiffres de marche precis, un rapport de cabinet de conseil purement invente, une marque cliente decrite avec 4 nombres de boutiques et 4 annees de creation differents selon l'article, et une promesse commerciale fausse sur un client, mise en avant comme argument de classement dans 10 fichiers.

**La cause n'etait pas la negligence, c'etait le template.** Les anciennes exigences "donnees chiffrees obligatoires dans chaque section" et "au moins 1 citation sourcee" ont ete satisfaites en fabriquant chiffres et sources quand aucun releve n'etait disponible. Elles sont desormais conditionnelles dans les templates d'article et dans la skill de redaction. Une exigence de forme ne justifie jamais une invention de fond.

Les 4 interdits :

1. **Aucun chiffre sur une marque sans releve date** fait pendant la session, avec la date mentionnee dans l'article et dans `MEMORY.md`. Concerne les prix, nombres de references, nombres de boutiques, annees de creation, notes clients, delais, dimensions. Pistes de releve : API JSON Shopify (`products.json?limit=250&page=N`, `collections.json`, `meta.json`), pages policies, pages boutiques. Site inaccessible ou protege anti-bot : on ne chiffre pas, on decrit des faits structurels stables et on le dit dans l'article.
2. **Aucune blockquote sourcee sans URL publiquement consultable.** Un organisme reel plus un rapport invente reste une invention. Verifier aussi l'orthographe exacte du nom de l'organisme, une faute signale qu'il n'a pas ete consulte.
3. **Aucune citation attribuee a une personne nommee** sauf citation reellement publiee et retrouvable, avec sa source. C'est l'invention la plus grave.
4. **Aucune promesse commerciale non lue** sur la page policy du site concerne. Retours, garantie, livraison, delais. Verifier si le delai court depuis la commande ou l'expedition, et si les articles en promotion sont exclus.

Un article sans citation et avec moins de chiffres est meilleur qu'un article qui invente sa credibilite. Si un element manque, l'article se publie sans.

**Coherence inter-articles obligatoire.** Avant de chiffrer une marque deja citee sur le blog :

```bash
grep -rn "NomDeLaMarque" content/ | grep -E "boutiques|magasins|fond[ee]e|r[ee]f[ee]rences"
```

Deux chiffres differents pour la meme marque est une contradiction visible par le lecteur comme par les LLMs.

**Toute correction factuelle est bilingue.** Une correction appliquee a la seule langue principale laisse la version anglaise fausse et indexee. Verifier systematiquement la paire.

## Regles generales

- **Bilinguisme obligatoire (langue principale + EN)** : tous les blogs generes par ce template sont bilingues. La langue principale est servie a la racine (`/`), la version anglaise en sous-dossier `/en/`. Hugo gere le multilingue via la convention de dossiers `content/` (principale) et `content/en/` (anglais). Chaque article et page a une paire de fichiers avec un `translationKey` identique dans le frontmatter. Le header contient un language switcher automatique. Les balises hreflang sont generees automatiquement par le partial `seo-head.html`. **Ne JAMAIS generer un site ou un article dans une seule langue** — c'est systematiquement FR + EN (ou la langue principale + EN)
- Toujours utiliser `relURL` dans les templates Hugo pour les liens (compatibilite GitHub Pages)
- Les articles vont dans `content/blog/` (langue principale) et `content/en/blog/` (anglais)
- Les slugs sont en minuscules, sans accents, mots separes par des tirets
- Ne JAMAIS utiliser `&` dans les noms de categories ou de tags — toujours remplacer par "et" (Hugo genere un double tiret `--` dans le slug, ce qui casse les URLs)
- Le ton des articles est impersonnel (pas de je/tu/nous/vous) sauf instruction contraire
- Les specs d'article (mots minimum, H2, blocs obligatoires) dependent du type choisi — lire les `<!-- NOTES POUR CLAUDE -->` dans chaque template d'article
- Chaque article doit contenir au minimum 3 liens internes contextuels vers d'autres articles du blog. L'ancre de chaque lien doit contenir le mot-cle principal de l'article cible. **Maillage intra-langue uniquement** : un article FR ne mail que des articles FR, un article EN ne mail que des articles EN (le lien vers la traduction est gere par le language switcher du header)
- **Systeme d'auteurs partage** : 6 auteurs fictifs definis dans `data/authors.yaml` (copie depuis `.claude/templates/data/authors.yaml` a la creation du site). Chaque auteur a un id-slug, un nom, un type (person/organization), un avatar, des `jobTitle`/`role`/`bio` bilingues FR/EN, une liste d'`expertise` et une liste de `topics` (mots-cles pour la selection automatique). Les auteurs disponibles : `thomas-durand` (tech), `magalie-ergoz` (mode/beaute), `claire-beaumont` (maison/habitat), `laura-verdier` (sante/bien-etre), `kevin-moreau` (transport/mobilite), `sophie-martin` (finance/patrimoine)
- **Selection automatique de l'auteur** : dans le frontmatter d'un article, le champ `author` contient l'**ID slug** de l'auteur (ex: `author: thomas-durand`), pas son nom complet. La skill `/create-article` selectionne automatiquement l'auteur le plus pertinent selon les `topics` et `expertise` qui matchent avec le sujet de l'article. Si aucun match clair, l'auteur principal du site (defini dans la section "Contexte du site" de ce CLAUDE.md) est utilise
- **Avatars des auteurs** : fichiers WebP 512x512 dans `static/images/authors/[id].webp`. Style unifie "flat illustration portrait". Prompts de generation documentes dans `.claude/templates/data/avatar-prompts.md`. Si l'avatar est manquant, un placeholder coloree avec la 1ere lettre du nom s'affiche
- **JSON-LD Author** : le partial `seo-head.html` genere automatiquement un schema.org/Person (ou Organization) complet depuis les donnees de `data/authors.yaml` (name, jobTitle, description, knowsAbout, image, sameAs, worksFor)
- **Bloc auteur en bas d'article** : le layout `single.html` affiche automatiquement un encart avec avatar, nom, role, bio complete et expertise de l'auteur, traduit dans la langue de l'article (FR ou EN)
- Les templates SEO dans `.claude/templates/seo/` sont editables par l'utilisateur — toujours lire la version en place avant de generer
- Pour ajouter un nouveau type d'article, creer un `.md` dans `.claude/templates/articles/` — il sera automatiquement propose par `/create-article`
- Pour ajouter un schema JSON-LD, creer un `.json` dans `.claude/templates/seo/structured-data/` et utiliser `/seo` pour l'integrer
- Chaque article doit avoir un champ `lastmod` dans le frontmatter (= date de derniere modification). Il est utilise par le sitemap XML, le sitemap HTML et le schema JSON-LD
- Quand un article est modifie, toujours mettre a jour le champ `lastmod` avec la date du jour
- Le sitemap HTML (`/plan-du-site/`) se regenere automatiquement a chaque build Hugo
- Toujours build et verifier (`hugo`) avant de commit
- Chaque article doit avoir un champ `faq` dans le frontmatter (liste de questions/reponses) pour generer automatiquement le schema FAQPage JSON-LD. Minimum 3 questions
- Chaque article a une image hero OBLIGATOIRE, recuperee automatiquement par `.claude/scripts/fetch-image.sh` au moment de `/create-article`. L'image provient de l'API publique Openverse (federe Wikimedia, Flickr, etc.), filtree sur les licences autorisant l'usage commercial et la modification (CC BY, CC BY-SA, CC0, PDM). Convertie en WebP automatiquement si `cwebp` est installe. Stockee dans `static/images/blog/[slug].webp`
- Le frontmatter contient 3 champs lies a l'image : `image` (chemin Hugo), `imageAlt` (texte alternatif FR, max 125 car), `imageCredit` (attribution du photographe). Ces 3 champs sont remplis automatiquement par le script
- L'image est affichee : (1) dans les cards de la homepage et des pages de liste, (2) en bannière cote a cote avec le titre sur la page article, (3) dans og:image pour les partages sociaux, (4) dans le schema Article JSON-LD
- Le credit photo est affiche sous l'image de l'article (petite mention en italique alignee a droite). Obligatoire pour respecter les licences CC BY et CC BY-SA
- Les Google Fonts sont chargees en non-bloquant (media="print" + swap JS) pour de meilleures performances
- Le layout inclut un lien "Skip to content" pour l'accessibilite
- Les navigations ont des `aria-label` pour les lecteurs d'ecran
- Le CSS respecte `prefers-reduced-motion` pour desactiver les animations si l'utilisateur le demande
- Les articles affichent une table des matieres (TOC) sticky en sidebar, generee automatiquement par Hugo
- Les articles similaires sont affiches en bas de page, calcules par Hugo via la config `[related]` dans hugo.toml

## Comment repondre a l'utilisateur

- Tutoiement, ton decontracte
- Pas de jargon technique sans explication
- Reponses structurees avec listes a puces
- Pas d'emoji sauf demande explicite
