---
title: "Peut-on télécharger sans danger ?"
date: 2026-12-23
description: "Un guide pratique pour vérifier un site, un lien ou un fichier avant de l'ouvrir ou de l'exécuter."
tags:
  - cybersecurite
  - telechargement
  - guide
---

<a id="haut"></a>

*Un guide pratique pour vérifier les sites web, liens de téléchargement, programmes d'installation, archives, applications et fichiers avant de les ouvrir ou de les exécuter.*

---

### Table des matières

- [Introduction](#introduction)
- [Le système de vérification](#systeme)
- [Niveau 1 — Vérification rapide / débutant](#niveau-1)
  - [1. Protection du navigateur](#s1)
  - [2. Réputation de la source et de la communauté](#s2)
  - [3. Examen de l'URL et du domaine](#s3)
  - [4. Analyse des boutons de téléchargement](#s4)
  - [5. Taille du fichier et contenu attendu](#s5)
- [Niveau 2 — Vérification intermédiaire](#niveau-2)
  - [6. Afficher les extensions de fichiers](#s6)
  - [7. Analyse du nom et de l'extension](#s7)
  - [8. Archives et fichiers compressés](#s8)
  - [9. VirusTotal : guide d'analyse complet](#s9)
  - [10. Vérification de l'empreinte SHA-256](#s10)
  - [11. Contrôles de sécurité du système d'exploitation](#s11)
  - [12. Signatures numériques et certificats](#s12)
- [Niveau 3 — Vérification avancée](#niveau-3)
  - [13. Analyse statique et métadonnées](#s13)
  - [14. Analyse dynamique et rapports de sandbox en ligne](#s14)
  - [15. Isolation locale et Bac à sable Windows](#s15)
  - [16. Indicateurs comportementaux](#s16)
  - [17. Vérification des torrents et téléchargements en plusieurs parties](#s17)
- [Liste de vérification complète](#liste-complete)
- [Liste des motifs d'arrêt immédiat](#arret-immediat)
- [Tableaux de référence : sûr ou risqué](#tableaux)
- [Questions fréquentes](#faq)
- [Vocabulaire de la cybersécurité](#vocabulaire)
- [Outils et ressources recommandés](#outils)
- [Sources et lectures complémentaires](#sources)

---

<a id="introduction"></a>

## Introduction

Télécharger un fichier ne signifie pas qu'on peut lui faire confiance.

Un site légitime peut afficher une publicité malveillante. Un hébergeur de fichiers réputé peut contenir un envoi dangereux d'un utilisateur. Un fichier peut porter un nom convaincant tout en étant un logiciel malveillant. Et, même si c'est peu probable, un fichier qu'aucun antivirus ne détecte peut tout de même être malveillant.

**Aucune vérification, à elle seule, ne peut garantir qu'un site ou un fichier est sûr.** La meilleure approche consiste à combiner des vérifications indépendantes :

1. Vérifiez le site web et l'organisation qui se trouve derrière.
2. Examinez la destination exacte du lien de téléchargement.
3. Contrôlez le nom, le type et le contenu du fichier téléchargé.
4. Consultez les résultats de réputation et comparez avec une empreinte (hash) fiable lorsqu'il en existe une.
5. Vérifiez les signatures et les métadonnées lorsque c'est pertinent.
6. N'exécutez pas un fichier tant que des signaux d'alerte importants restent inexpliqués.

Ce guide prend pour point de départ les ressources maintenues par la communauté FMHY, en particulier son [guide du débutant](https://fmhy.net/beginners-guide), ses pages [Blocage de publicités / Vie privée](https://fmhy.net/privacy), [Téléchargement](https://fmhy.net/downloading), [Sites dangereux](https://fmhy.net/unsafe) et [SafeGuard](https://fmhy.github.io/FMHY-SafeGuard/). Il inclut aussi des vérifications supplémentaires au niveau du système d'exploitation et des fichiers. Ces ajouts sont présentés comme des pratiques générales de défense. Consultez les liens ci-dessus pour en savoir plus sur le sujet.

> **Remarque :** vous pouvez lire une partie du guide pour apprendre à télécharger en sécurité, ou le lire en entier pour savoir comment vérifier un fichier. Pour la plupart des gens, les niveaux 1 et 2 suffisent !

<a id="systeme"></a>

### Le système de vérification

Utilisez ces étiquettes de décision pratiques. Ce ne sont ni des probabilités mathématiques d'infection ni des garanties.

**Code couleur :** 🟢 **VERT = élément rassurant**, 🟠 **ORANGE = à examiner**, 🔴 **ROUGE = arrêtez**

| Évaluation | Signification | Que faire |
|---|---|---|
| 🟢 **Aucune alerte majeure trouvée** | Les vérifications effectuées jusqu'ici sont cohérentes | Poursuivez avec les autres vérifications applicables |
| 🟠 **Incertain** | Des éléments manquent, sont incomplets ou inexpliqués | N'exécutez pas le fichier |
| 🔴 **Forte inquiétude** | Une alerte crédible ou une incohérence grave existe | Arrêtez ; ne l'ouvrez pas et ne l'installez pas |

#### Un outil principal par tâche

Pour éviter les doublons inutiles, ce guide retient une option principale pour chaque tâche.

| Tâche | Option principale |
|---|---|
| Protection du navigateur contre les publicités et redirections | [uBlock Origin](https://github.com/gorhill/uBlock) — version complète |
| Contournement des liens raccourcis (facultatif) | [Bypass All Shortlinks Debloated](https://codeberg.org/gongchandang49/bypass-all-shortlinks-debloated) — services pris en charge uniquement |
| Réputation des sites selon la communauté FMHY | [FMHY SafeGuard](https://fmhy.github.io/FMHY-SafeGuard/) |
| Réputation des URL et fichiers par plusieurs moteurs | [VirusTotal](https://www.virustotal.com/) |
| Rapports automatisés d'analyse comportementale en sandbox | [Triage](https://tria.ge/) |
| Rapports d'analyse complémentaires (fichiers et APK) | [Hybrid Analysis](https://www.hybrid-analysis.com/) — les rapports APK peuvent reposer sur une analyse statique Android |
| Second avis antimalware (facultatif) | [Malwarebytes](https://www.malwarebytes.com/) — analyse manuelle |
| Identification du format et des packers | [Detect It Easy](https://github.com/horsicq/Detect-It-Easy) |
| Comparaison de l'intégrité des fichiers | Utilitaires SHA-256 intégrés |
| Protection antimalware intégrée à Windows | Microsoft Defender |
| Environnement Windows local jetable | Bac à sable Windows (Windows Sandbox), si pris en charge |

Vous n'avez pas besoin de tous ces outils à chaque téléchargement. Une image ou un PDF ordinaire ne demande pas un examen aussi poussé qu'un programme d'installation inconnu.

---

<a id="niveau-1"></a>

## Niveau 1 — vérification rapide / débutant

Ces vérifications se font **avant de télécharger** (celle de la taille du fichier se complète juste après). Elles demandent peu de connaissances techniques et évitent de nombreuses erreurs courantes.

<a id="s1"></a>

### 1. Protection du navigateur

#### 1.1 Utilisez uBlock Origin

**Pourquoi c'est important :** les publicités, pop-ups et redirections peuvent mener à de fausses pages de téléchargement ou à des fichiers indésirables. FMHY recommande expressément un bloqueur de publicités et indique que la version complète d'uBlock Origin est nettement plus efficace que la version Lite.

**Outil principal :** [uBlock Origin (projet officiel)](https://github.com/gorhill/uBlock)

#### Installation et compatibilité des navigateurs

1. Ouvrez la page officielle du projet.
2. Suivez son lien vers la boutique d'extensions officielle de votre navigateur.
3. Vérifiez que l'éditeur est bien l'auteur du projet uBlock Origin, Raymond Hill.
4. Gardez l'extension et ses listes de filtres à jour.
5. Laissez le filtrage par défaut activé, sauf si vous comprenez l'effet d'une modification.

Pour la version complète, **Firefox est le navigateur recommandé**. La prise en charge des extensions évolue avec le temps. Depuis que Chrome a abandonné Manifest V2, l'extension uBlock Origin complète n'a pas d'équivalent dans le produit distinct en Manifest V3, uBlock Origin Lite. Lite est une version réduite, et non la version complète sous un autre nom. Consultez les [notes de compatibilité officielles d'uBlock Origin](https://github.com/gorhill/uBlock#installation) avant de choisir un navigateur ou une extension.

#### Ce qu'uBlock Origin peut aider à limiter

- Les publicités malveillantes ou trompeuses.
- Les faux boutons de téléchargement intégrés aux emplacements publicitaires.
- Les publicités en pop-up et certaines chaînes de redirections.
- Le pistage et les requêtes tierces indésirables.
- Les requêtes vers les domaines couverts par ses listes de filtres actives.

> **Important**\
> Un bloqueur de publicités n'est pas un antivirus et ne peut pas certifier qu'un site ou un fichier est sûr. Notez aussi qu'uBlock Origin peut empêcher certaines redirections vers de faux téléchargements, mais pas toutes.

#### Évitez d'empiler les bloqueurs généralistes

N'utilisez pas plusieurs bloqueurs de publicités généralistes en même temps, sauf raison précise et en connaissant les conflits possibles. FMHY prévient que cela peut provoquer des dysfonctionnements. Il est conseillé de s'en tenir à uBlock Origin pour le blocage dans le navigateur, plutôt que d'ajouter des filtres DNS antipublicité ayant le même but.

<a id="s2"></a>

### 2. Réputation de la source et de la communauté

#### 2.1 Consultez FMHY SafeGuard

**Pourquoi c'est important :** un site peut copier le nom, le logo et la mise en page d'un service de confiance. SafeGuard affiche des informations de réputation issues de FMHY pendant votre navigation.

**Outil principal :** [FMHY SafeGuard](https://fmhy.github.io/FMHY-SafeGuard/)\
**Projet et versions :** [FMHY SafeGuard sur GitHub](https://github.com/fmhy/FMHY-SafeGuard)

![Aperçu de FMHY SafeGuard](https://files.catbox.moe/m6njhw.png)

#### Comment utiliser SafeGuard

1. Installez-le via le lien de la boutique d'extensions figurant sur la page ou le dépôt officiel de SafeGuard.
2. Rendez-vous sur le site à vérifier.
3. Lisez l'état affiché dans la barre d'outils.
4. Ouvrez la fenêtre de l'extension pour voir les notes ou les motifs d'alerte.
5. Suivez les liens de preuve si vous voulez comprendre pourquoi un domaine a été signalé.

**Comprendre les résultats :**

- **Starred** (étoilé) : FMHY met la ressource en avant comme très bonne et digne de confiance.
- **Safe** (sûr) : le site figure dans les données « sûres » de FMHY. Cela ne garantit pas l'absence de compromission ou d'envois dangereux par des utilisateurs.
- **Unknown** (inconnu) : aucun classement trouvé. Cela ne veut pas dire « sûr ».
- **Caution / Potentially Unsafe** (prudence / potentiellement dangereux) : un problème possible a été signalé.
- **Unsafe** (dangereux) : FMHY identifie le site comme dangereux. Évitez-le.

> **Astuce**\
> SafeGuard et la page des sites dangereux sont des ressources de réputation maintenues par la communauté. Ce sont des indices utiles, pas une analyse antivirus en temps réel de chaque fichier.

#### 2.2 Vérifiez l'éditeur d'origine

**Pourquoi c'est important :** un agrégateur de téléchargements ou un hébergeur de fichiers n'est pas forcément le développeur du logiciel qu'il distribue.

Autant que possible :

1. Identifiez le véritable développeur ou projet.
2. Trouvez son site ou son dépôt officiel à partir d'une source indépendante et fiable.
3. Ouvrez la page des versions du développeur.
4. Comparez le nom du produit et la version.
5. Comparez le nom de fichier et la taille attendus.
6. Cherchez une empreinte SHA-256 ou une signature numérique publiée.

| Élément rassurant | Signal d'alerte |
|---|---|
| Page officielle des versions du développeur | Miroir sans rapport qui se prétend officiel |
| Informations cohérentes sur le produit et la version | Numéro de version fantaisiste ou marque incohérente |
| Identité de l'éditeur confirmable de façon indépendante | Éditeur inconnu ou usurpé |
| Empreinte publiée par un canal authentifié | Empreinte fournie uniquement par la page de téléchargement suspecte |

La popularité, le classement dans un moteur de recherche, un design soigné ou un grand nombre de téléchargements ne prouvent pas qu'on peut faire confiance.

<a id="s3"></a>

### 3. Examen de l'URL et du domaine

**Pourquoi c'est important :** les attaquants créent des domaines qui imitent des services légitimes. Le nom affiché en titre d'une page n'est pas forcément le domaine qui la diffuse.

#### 3.1 Identifiez le véritable nom d'hôte et le domaine enregistré

Exemple :

```text
https://real-site.com/download
```

Le nom d'hôte est `real-site.com`.

Comparez maintenant :

```text
https://real-site.com.malware.net/download
```

Le nom d'hôte est `real-site.com.malware.net`, mais le domaine enregistré est `malware.net`. Le texte `real-site.com` placé au début n'en fait pas le site officiel.

![Comparaison d'URL](https://files.catbox.moe/2tl0hf.jpeg)

| URL d'exemple | Ce qu'il faut remarquer |
|---|---|
| `https://real-site.com` | Exemple du domaine voulu |
| `https://real-site-download.xyz` | Un domaine enregistré différent |
| `https://real-site.com.malware.net` | Le domaine qui contrôle l'adresse est `malware.net` |
| `https://real-site.com@malware.net` | Le nom d'hôte, après le `@`, est `malware.net` |
| `https://real-site-com.example.org` | Un sous-domaine de `example.org`, et non `real-site.com` |

Certains domaines nationaux ont un suffixe en plusieurs parties, comme `co.uk`. Ne supposez pas que les deux derniers segments désignent toujours le domaine enregistrable.

#### 3.2 Le typosquattage

**Pourquoi c'est important :** un domaine malveillant peut en imiter un légitime en changeant un seul caractère ou en ajoutant un mot trompeur.

| Exemple attendu | Variante suspecte |
|---|---|
| `example.com` | `examp1e.com` |
| `example.com` | `examplle.com` |
| `example.com` | `example-download.com` |
| `example.com` | `example-free.xyz` |

Vérifiez :

- Les caractères manquants ou ajoutés.
- Les lettres remplacées par des chiffres ou des caractères ressemblants.
- Les traits d'union ou mots en trop.
- Les extensions de domaine inattendues.
- Les mots comme `official`, `premium`, `free` ou `download` ajoutés à un autre domaine.

Une ressemblance de nom ne prouve pas qu'il s'agit du même propriétaire.

#### 3.3 Punycode et caractères Unicode trompeurs

Les noms de domaine internationalisés peuvent contenir des caractères de différents systèmes d'écriture. Certains se ressemblent presque parfaitement tout en ayant des codes différents.

Par exemple, le `a` latin et le `а` cyrillique sont deux caractères distincts. Un domaine trompeur peut utiliser un caractère sosie pour imiter une marque connue.

Le Punycode est une représentation en ASCII des libellés de domaines internationalisés. Un libellé Punycode commence généralement par `xn--`.

```text
https://xn--example-placeholder.invalid
```

Il s'agit d'un exemple fictif, pas d'un véritable domaine malveillant.

Vérifiez le nom d'hôte réel, examinez les libellés `xn--` inattendus et comparez le domaine avec l'adresse de l'éditeur vérifiée de façon indépendante. Tous les domaines internationalisés ou en Punycode ne sont pas malveillants ; le problème est la ressemblance trompeuse ou une identité incohérente et inexpliquée.

#### 3.4 Le HTTPS n'est pas une preuve de sécurité

Le HTTPS protège la connexion entre votre navigateur et le site. Il ne prouve **pas** que :

- Le site est géré par l'organisation qu'il prétend représenter.
- Le site ne contient ni logiciel malveillant ni arnaque.
- Le téléchargement est authentique.
- Le fichier peut être exécuté sans danger.

Un site malveillant peut disposer d'un certificat HTTPS valide.

#### 3.5 Examinez les redirections et les URL raccourcies

Une redirection envoie le navigateur d'une adresse à une autre. Méfiez-vous des raccourcisseurs d'URL inattendus, des domaines publicitaires, des fausses pages de vérification, des noms d'hôte sans rapport, des nouveaux onglets et des pop-ups.

Pour un téléchargement ordinaire chez un hébergeur de fichiers, il est conseillé d'éviter les pages de téléchargement qui s'ouvrent dans un nouvel onglet ou vous envoient vers une page de redirection distincte. En général, le véritable téléchargement reste sur la page de l'hébergeur. C'est un signal d'alerte utile, pas une règle universelle valable pour tous les services légitimes.

Ne supposez jamais que la première adresse est la destination finale. L'aperçu au survol peut ne montrer que le lien initial, sans révéler les redirections déclenchées par JavaScript.

**Outil de confort facultatif :** [Bypass All Shortlinks Debloated](https://codeberg.org/gongchandang49/bypass-all-shortlinks-debloated) est un script utilisateur (userscript) qui peut contourner automatiquement certains raccourcisseurs ou passer leurs étapes de compte à rebours et de redirection. Il peut faire gagner du temps, mais la prise en charge varie selon les sites et ce n'est pas un analyseur de sécurité. Il ne prouve pas que la destination est fiable et ne rend pas le fichier final sûr. Certains contournements font appel à des services externes : une URL raccourcie peut donc être transmise à un autre service. Le projet recommande Firefox ou Brave, Violentmonkey et uBlock Origin ; consultez ses instructions actuelles avant installation. Installez-le uniquement depuis la page officielle du projet, et rappelez-vous qu'un userscript peut exécuter du code sur les pages web.

<a id="s4"></a>

### 4. Analyse des boutons de téléchargement

**Pourquoi c'est important :** une page peut afficher des publicités qui ressemblent davantage à des boutons de téléchargement que le véritable lien.

C'est l'une des raisons pour lesquelles un bon bloqueur de publicités est nécessaire.

#### 4.1 Reconnaître les faux boutons

Les vrais liens de téléchargement sont souvent petits, textuels ou discrètement intégrés à la page, tandis que les faux sont souvent gros et très colorés, utilisent des formules génériques comme « Download Now » et apparaissent parfois plusieurs fois. Signaux d'alerte courants :

- Plusieurs boutons **DOWNLOAD** identiques ou presque.
- De gros boutons très colorés au texte générique, comme `Download Now`.
- Des bannières clignotantes ou des boutons placés au-dessus des vraies informations sur le fichier.
- Des boutons qui ouvrent des domaines sans rapport ou des onglets inattendus.
- Des demandes d'activation des notifications du navigateur.
- De faux CAPTCHA qui mènent à un programme d'installation ou à une commande.
- Des invitations à installer une extension de téléchargement ou un codec particulier.
- Des noms ou tailles de fichiers qui ne correspondent pas à la page.

![Exemple de faux boutons de téléchargement](https://files.catbox.moe/4gjavb.jpeg)

| Plutôt rassurant | Suspect |
|---|---|
| Un seul lien de fichier clairement identifié | Plusieurs boutons de téléchargement sans rapport |
| Le nom correspond à la liste des fichiers | Nom de programme d'installation aléatoire |
| La destination correspond à l'hébergeur attendu | Redirection vers un domaine sans rapport |
| Type de fichier attendu | Exécutable inattendu |
| Aucun pop-up inattendu | Onglets publicitaires à répétition |
| Version et taille cohérentes | Informations contradictoires ou fausses |

#### 4.2 Prévisualisez la destination avant de cliquer

Pour un lien ordinaire :

1. Placez le pointeur sur le lien.
2. Lisez l'aperçu dans la barre d'état du navigateur.
3. Examinez le nom d'hôte, pas seulement le texte du bouton.
4. Vérifiez qu'il correspond à l'hébergeur attendu.
5. Ne cliquez pas si la destination est sans rapport ou trompeuse.

Vous pouvez aussi faire un clic droit sur le lien, choisir **Copier l'adresse du lien** et la coller dans un éditeur de texte brut pour l'examiner. Sur mobile, un appui long peut afficher un aperçu du lien.

> **Limite**\
> L'aperçu d'un lien n'est qu'un premier contrôle. Il peut ne pas révéler les redirections ultérieures, les scripts ou les changements effectués après le chargement de la page.

#### 4.3 Refusez les fausses demandes de vérification

Ne suivez pas les instructions d'une page de téléchargement vous demandant d'installer une mise à jour du navigateur, un lecteur vidéo, un codec, un gestionnaire de téléchargement ou une extension, sauf si vous avez vérifié de façon indépendante que ce logiciel est réellement nécessaire et provient de son véritable éditeur. N'exécutez pas de commande et n'activez pas les notifications juste pour prouver que vous êtes humain.

#### 4.4 Fausses vérifications Cloudflare (ClickFix)

Certaines pages malveillantes imitent un CAPTCHA ou un contrôle Turnstile de Cloudflare, puis prétendent qu'une étape supplémentaire est nécessaire. Au lieu d'un contrôle normal dans le navigateur, la page peut vous demander d'ouvrir **la fenêtre Exécuter de Windows, PowerShell, l'Invite de commandes ou le Terminal Windows**, puis de copier une commande, de la coller et d'appuyer sur Entrée. Elle peut aussi copier du texte dans votre presse-papiers quand vous cliquez sur une fausse case de vérification. Cette technique de manipulation est couramment appelée **ClickFix**. Microsoft a documenté des campagnes utilisant de fausses pages de vérification Cloudflare pour pousser des personnes à exécuter des commandes malveillantes.

![Exemple de fausse vérification ClickFix](https://files.catbox.moe/trvo2q.jpeg)

**Une page de vérification humaine ne doit jamais vous demander d'exécuter une commande sur votre appareil.** Ne copiez, ne collez et n'exécutez aucune commande fournie par un CAPTCHA, une page de téléchargement ou un pop-up. N'ouvrez pas de terminal, n'utilisez pas la fenêtre Exécuter, n'activez pas les notifications, n'installez pas d'extension et ne désactivez aucune protection pour terminer une vérification. Un logo Cloudflare ou une case à cocher familière ne prouvent pas que la demande est authentique.

Si vous voyez ce type d'instructions, fermez la page et abandonnez le téléchargement. Si une commande a été copiée dans votre presse-papiers, ne la collez ni dans un terminal ni dans la fenêtre Exécuter. Si vous l'avez déjà exécutée, considérez l'appareil comme potentiellement compromis et suivez les conseils de la [liste des motifs d'arrêt immédiat](#arret-immediat) ; demandez l'aide d'un adulte de confiance ou d'un professionnel de l'informatique qualifié.

#### 4.5 Redirections malveillantes et fausses pages de téléchargement

Certains hébergeurs de fichiers et services d'envoi multiple peuvent utiliser des régies publicitaires qui exposent les visiteurs à des redirections malveillantes. Un modèle de financement appelé Pay-Per-Install (PPI, « paiement à l'installation ») rémunère des distributeurs pour chaque logiciel installé. Des réseaux malveillants peuvent en abuser pour diffuser des logiciels indésirables ou dangereux.

Un clic sur un bouton de téléchargement peut ouvrir un pop-up ou un nouvel onglet inattendu qui imite un hébergeur connu. La fausse page peut reprendre le nom, le titre et l'identité visuelle du fichier d'origine, ce qui donne au téléchargement une apparence légitime alors qu'il vient d'un autre domaine.

Un nom de fichier est facile à copier et **ne prouve pas que le fichier est authentique**. Certaines campagnes diffusent des logiciels voleurs d'informations, parfois déguisés en jeux Ren'Py placés dans des archives. Dans certains cas, les fausses archives pèsent moins de 1 Go alors que les vrais jeux en font plusieurs. Considérez cet écart comme un simple indice : les téléchargements légitimes varient, et la taille seule ne permet pas de dire si un fichier est malveillant. Une analyse Microsoft Defender sans alerte ne prouve pas non plus qu'il est sûr.

**Signaux d'alerte :**

- Le clic sur le bouton ouvre un pop-up ou un onglet inattendu.
- La nouvelle page imite un hébergeur connu mais utilise un domaine inhabituel ou sans rapport.
- La page affiche le nom de fichier attendu, mais les détails diffèrent.
- On vous propose de télécharger une archive, un programme d'installation ou un exécutable inattendu.
- Vous devez fermer des pop-ups publicitaires à répétition avant d'atteindre le vrai téléchargement.

**Comment vous protéger :**

- Utilisez un bloqueur de contenu réputé, comme [uBlock Origin](https://github.com/gorhill/uBlock), et gardez ses listes de filtres à jour. Le blocage réduit l'exposition, sans rien garantir.
- Si une page inattendue s'ouvre, n'y téléchargez rien. Fermez-la et revenez à la page d'origine.
- Vérifiez le domaine, l'extension, le type et la taille réels au lieu de vous fier à un logo ou à un nom familier.
- N'exécutez pas un programme d'installation ou un jeu inattendu simplement parce qu'il sort d'une archive portant le bon nom.
- Suivez les vérifications des sections 7 à 12 avant d'ouvrir un fichier téléchargé.

**Autres outils et leurs limites :**

Certains gestionnaires de téléchargement peuvent récupérer les fichiers sans charger la page de l'hébergeur ni ses pop-ups. Ils ne fonctionnent toutefois pas avec tous les hébergeurs et peuvent se heurter à des CAPTCHA ou à des protections anti-robots.

Le [userscript Bypass All Shortlinks Debloated](https://codeberg.org/gongchandang49/bypass-all-shortlinks-debloated), présenté à la section 3.5, peut aider à passer les pages de raccourcisseurs pris en charge. Il n'est pas conçu pour certifier les pages d'hébergeurs, vérifier les téléchargements ou bloquer tous les pop-ups malveillants. Ne considérez pas un lien contourné automatiquement comme sûr.

Le filtrage DNS peut ajouter une couche de protection, mais les domaines de pop-ups générés aléatoirement et une infrastructure qui change souvent peuvent rendre les listes de blocage incomplètes. Aucun de ces outils ne remplace une vérification attentive de la source et du fichier.

> **Note sur la source**
>
> L'essentiel des informations sur les menaces, des exemples et du contexte relatif au forum dans cette sous-section est reformulé à partir de la [discussion CS.RIN.RU « How to protect against malicious filehosters »](https://cs.rin.ru/forum/viewtopic.php?f=14&t=159345) (en anglais). Les images d'exemple ci-dessous s'appuient sur les pages de téléchargement qui y sont évoquées. Les conseils pratiques et les explications supplémentaires ont été adaptés pour ce guide.

**Exemple 1 — Faux pop-up de téléchargement**

![Exemple de fausse page de téléchargement](https://i.ibb.co/4gjCgSGw/malware.gif)

*Cet exemple montre une page de téléchargement imitée. Un nom de fichier copié ou un design familier ne prouvent pas que le téléchargement est authentique. [Source](https://cs.rin.ru/forum/viewtopic.php?f=14&t=159345)*

**Exemple 2 — Parcours de téléchargement légitime**

![Exemple de parcours de téléchargement légitime sur Buzzheavier](https://i.ibb.co/PvrvTLh8/right.gif)

*Cet exemple illustre le parcours de téléchargement normal. Vérifiez toujours le domaine de destination et les détails du fichier, et n'interagissez pas avec les pop-ups inattendus. [Source](https://cs.rin.ru/forum/viewtopic.php?f=14&t=159345)*

<a id="s5"></a>

### 5. Taille du fichier et contenu attendu

**Pourquoi c'est important :** le fichier téléchargé doit correspondre à ce que la page annonce.

Supposons qu'une page annonce un jeu complet de 40 Go et fournisse un fichier de 12 Mo nommé `Game_Setup.exe`. C'est une raison de vérifier, pas une preuve automatique d'infection : certains éditeurs légitimes utilisent de petits installateurs en ligne qui téléchargent le reste ensuite. Ce fonctionnement doit être expliqué par le développeur.

Une image ISO de 12 Mo présentée comme l'intégralité d'un jeu de 40 Go serait une incohérence bien plus grave.

| Téléchargement attendu | Fichier obtenu | Évaluation |
|---|---|---|
| Vidéo de 4 Go | `.mkv` de 4 Go | Plausible ; vérifiez tout de même la source |
| Image complète d'un jeu de 40 Go | `.exe` inconnu de 12 Mo | Incohérence majeure ; ne pas exécuter sans explication indépendante |
| Document PDF | Fichier `.scr` | Mauvais type ; arrêtez |
| Piste audio | Fichier `.bat` | Mauvais type ; arrêtez |
| Paquet Linux | Installateur Windows sans rapport | Incohérence ; examinez |
| Installateur officiel | Autre version et autre éditeur | Vérifiez avant utilisation |

Contrôlez que la taille, l'extension, la version, le nom et les explications de l'éditeur concordent. La taille seule ne permet pas de détecter un logiciel malveillant.

---

<a id="niveau-2"></a>

## Niveau 2 — vérification intermédiaire

Ces vérifications se font **après le téléchargement, mais avant d'ouvrir, d'installer ou d'exécuter** un fichier.

<a id="s6"></a>

### 6. Afficher les extensions de fichiers

**Pourquoi c'est important :** Windows peut masquer les extensions connues, ce qui permet à un exécutable de passer pour une vidéo ou un document.

Par exemple, le véritable nom du fichier peut être :

```text
Movie_1080p.mkv.exe
```

Si Windows masque les extensions connues, il peut afficher :

```text
Movie_1080p.mkv
```

De quoi tromper quelqu'un qui attend une vidéo.

#### Windows 11

1. Ouvrez l'Explorateur de fichiers.
2. Cliquez sur **Affichage**.
3. Choisissez **Afficher**.
4. Activez **Extensions de noms de fichiers**.

#### Windows 10

1. Ouvrez l'Explorateur de fichiers.
2. Cliquez sur l'onglet **Affichage**.
3. Cochez **Extensions de noms de fichiers**.

![Activation des extensions de fichiers](https://files.catbox.moe/sxe9rt.jpeg)

#### macOS

1. Ouvrez le Finder.
2. Cliquez sur **Finder** dans la barre des menus.
3. Ouvrez **Réglages**.
4. Choisissez **Options avancées**.
5. Activez l'option affichant toutes les extensions des noms de fichiers.

#### Linux

La plupart des gestionnaires de fichiers Linux affichent le nom complet par défaut. Les exécutables Linux n'ont pas besoin d'une extension `.exe` : contrôler l'extension ne suffit donc pas.

<a id="s7"></a>

### 7. Analyse du nom et de l'extension

**Pourquoi c'est important :** l'extension donne un indice utile sur le rôle prévu d'un fichier, mais ne prouve pas son format réel.

#### 7.1 Extensions Windows courantes liées à l'exécution

| Extension | Nature / raison de s'en méfier |
|---|---|
| `.exe` | Programme exécutable Windows |
| `.scr` | Format exécutable des écrans de veille Windows ; peut exécuter du code |
| `.bat` | Script de commandes Windows (batch) |
| `.cmd` | Script de commandes Windows |
| `.vbs` | Fichier VBScript ; peut s'exécuter via les composants de script de Windows |
| `.js` | Code source JavaScript ; peut s'exécuter dans un environnement associé |
| `.ps1` | Script PowerShell |
| `.msi` | Paquet Windows Installer |
| `.lnk` | Raccourci Windows pouvant lancer une cible ou lui passer des arguments |
| `.com` | Ancien format exécutable DOS/Windows |
| `.hta` | Application HTML pouvant exécuter des scripts |
| `.dll` | Bibliothèque chargée par un autre processus ; pas une application autonome en temps normal |
| `.sys` | Fichier système ou pilote Windows ; son installation ou son chargement exige des privilèges particuliers |

D'autres plateformes ont aussi des formats exécutables ou installables :

- `.app` — application macOS.
- `.dmg` — image disque macOS, pouvant contenir des applications ou des installateurs.
- `.pkg` — paquet d'installation macOS.
- `.sh` — script shell.
- `.AppImage` — format d'application Linux.
- `.jar` — archive Java ; certains JAR s'exécutent lorsqu'on les lance avec Java.

Ces formats ne sont pas malveillants en soi. L'objectif est de reconnaître quand un téléchargement peut exécuter du code ou installer un logiciel.

#### 7.2 Les doubles extensions

Exemples :

```text
Movie.mkv.exe
Invoice.pdf.scr
Photo.png.cmd
Update.mp4.bat
```

C'est la **dernière extension** qui compte. Un nom qui se termine par `.exe` désigne un exécutable, même s'il contient `.mkv`, `.pdf` ou `.png` avant.

#### 7.3 Les documents peuvent contenir du contenu actif

Un document n'est pas automatiquement inoffensif.

| Extension | À savoir |
|---|---|
| `.docm` | Document Word prenant en charge les macros |
| `.xlsm` | Classeur Excel prenant en charge les macros |
| `.pptm` | Présentation PowerPoint prenant en charge les macros |
| `.pdf` | Peut contenir des liens, pièces jointes, formulaires et contenus actifs |

N'activez pas les macros et ne suivez pas les liens d'un document simplement parce qu'il vous le demande. Gardez votre lecteur de documents à jour.

#### 7.4 Extension et format réel

Renommer `malware.exe` en `movie.mkv` n'en fait pas une vidéo. Les octets du fichier restent les mêmes.

Un outil d'identification de format peut comparer la structure interne du fichier avec son extension. Si le type annoncé et le type détecté ne correspondent pas, ne l'ouvrez pas tant que l'écart n'est pas expliqué.

<a id="s8"></a>

### 8. Archives et fichiers compressés

**Pourquoi c'est important :** une archive peut contenir de nombreux fichiers, dont des scripts et des installateurs que son nom ne laisse pas deviner.

Les formats d'archives ou d'images courants sont notamment `.zip`, `.rar`, `.7z`, `.tar`, `.gz` et `.iso`.

#### 8.1 Examinez le contenu avant d'ouvrir quoi que ce soit

1. Vérifiez la source et le nom de l'archive.
2. Vérifiez que sa taille est plausible.
3. Utilisez un logiciel d'archivage à jour, ou la visionneuse du système, pour consulter la liste des fichiers.
4. Cherchez les exécutables, scripts, raccourcis ou installateurs inattendus.
5. Ne lancez aucun programme simplement parce qu'il figure dans l'archive.

Exemple :

```text
Movie.Collection.zip
├── Movie.mkv
├── Readme.txt
├── Movie_Player_Update.exe
└── Verification_Tool.bat
```

Dans une archive censée contenir un film, l'exécutable et le script batch inattendus sont des signaux d'alerte. Une vidéo ne devrait pas exiger une mise à jour de lecteur fournie dans l'archive.

#### 8.2 Les archives protégées par mot de passe

Une protection par mot de passe ne prouve pas la malveillance. Elle peut toutefois empêcher certains analyseurs automatiques d'examiner le contenu faute de mot de passe. Certains distributeurs malveillants s'en servent pour cette raison.

Posez-vous ces questions :

- Le mot de passe a-t-il une raison claire ?
- Provient-il de la source d'origine que vous avez vérifiée de façon indépendante ?
- Le contenu attendu est-il décrit ?
- Y a-t-il des exécutables ou scripts inattendus ?
- Le site vous demande-t-il de désactiver l'antivirus ?

Ne désactivez jamais Microsoft Defender ni un autre produit de sécurité simplement pour extraire une archive. Gardez votre logiciel d'archivage à jour, examinez le contenu avant de le lancer et évitez d'extraire une archive suspecte sur une machine contenant des fichiers importants. Une taille anormalement grande après décompression peut aussi signaler une « bombe de décompression ».

<a id="s9"></a>

### 9. VirusTotal : guide d'analyse complet

**Pourquoi c'est important :** VirusTotal soumet un élément à de nombreux moteurs de sécurité et fournit des informations supplémentaires sur les fichiers, les URL et leurs relations. FMHY recommande d'analyser les logiciels téléchargés avec VirusTotal avant de les installer.

**Outil principal :** [VirusTotal](https://www.virustotal.com/)

VirusTotal peut fournir :

- Les détections d'un fichier par plusieurs moteurs.
- La réputation d'une URL ou d'un domaine.
- Les empreintes, le type et les métadonnées des fichiers.
- Les noms de détection de chaque moteur.
- Des informations sur les fichiers et infrastructures liés.
- Des rapports de comportement, le cas échéant.
- Les commentaires et votes de la communauté.

> **Info**\
> Il est vivement conseillé de consulter ce [guide VirusTotal](https://clarasguide.valeena.workers.dev/Guides/vtguide/) (en anglais) pour comprendre les bases de son fonctionnement et distinguer un faux positif d'une vraie menace.

#### 9.1 Vérifier une URL

Utilisez le rapport d'une URL comme un indice de réputation parmi d'autres avant de visiter un site ou d'y télécharger.

1. Ouvrez VirusTotal.
2. Sélectionnez la zone de recherche ou d'envoi d'URL.
3. Saisissez l'URL exacte à examiner.
4. Consultez le nom d'hôte et les résultats disponibles.
5. Vérifiez les éventuels classements « hameçonnage », « malveillant » ou « suspect ».
6. Consultez les redirections et les informations associées, si disponibles.

**Résultats plutôt rassurants :** aucune détection malveillante connue, nom d'hôte attendu et aucun antécédent inquiétant.

**Résultats inquiétants :** classement comme hameçonnage ou logiciel malveillant, redirections suspectes, infrastructure malveillante connue ou plusieurs alertes concordantes.

Un résultat d'URL sans alerte ne garantit pas que le site est sûr. Une page récente ou ciblée peut ne pas avoir de rapport, et un site peut changer après son analyse.

> **Avertissement sur la vie privée**\
> N'envoyez pas de liens privés contenant des jetons de connexion, des jetons de réinitialisation de mot de passe, des identifiants personnels, des codes d'invitation ou d'autres secrets. Une URL envoyée peut être partagée avec la communauté de sécurité et les partenaires de VirusTotal.

#### 9.2 Vérifier un fichier téléchargé

Faites-le avant d'ouvrir ou d'installer un exécutable que vous ne connaissez pas.

1. Calculez l'empreinte SHA-256 du fichier avec la méthode de la [section 10](#s10).
2. Recherchez d'abord cette empreinte sur VirusTotal.
3. Vérifiez qu'un rapport existant porte exactement sur la même empreinte.
4. Vérifiez la date du rapport et les détails du fichier.
5. Lisez les noms de détection, pas seulement le score affiché.
6. Ouvrez les onglets Relations, Behavior (comportement) et Community lorsqu'ils sont disponibles.
7. Décidez en tenant compte de la source, de l'identité du fichier et de l'ensemble des éléments.

S'il n'existe aucun rapport, vous pouvez choisir d'envoyer le fichier. **N'envoyez pas de documents personnels, de fichiers privés, d'identifiants, de code confidentiel ni de contenu protégé par le droit d'auteur que vous n'avez pas le droit de partager.** Les envois standard à VirusTotal ne sont pas confidentiels : les échantillons et les renseignements associés peuvent être partagés avec ses partenaires de sécurité ; le contenu des échantillons peut aussi être mis à disposition de clients premium habilités, et les rapports sont partagés avec sa communauté publique. Le produit distinct « Private Scanning » a des conditions différentes et n'inclut pas les verdicts antivirus multiples des partenaires ; ne supposez pas qu'un envoi normal est privé.

#### 9.3 Comprendre le score de détection

Un rapport peut afficher `0 / 70`, `3 / 70` ou un autre rapport. C'est le nombre de moteurs ayant détecté quelque chose parmi ceux qui ont analysé le fichier. Ce n'est **pas** un pourcentage de sécurité, et les moteurs n'utilisent ni les mêmes méthodes ni les mêmes libellés.

N'appliquez pas de règle fixe du type « une détection, ça va » ou « quatre détections, c'est un virus ». Aucun seuil universel ne sépare de façon fiable les faux positifs des vrais logiciels malveillants.

Examinez plutôt :

- Quels moteurs ont détecté le fichier.
- Si les libellés décrivent la même famille ou le même comportement.
- Si les détections sont génériques, heuristiques, de type logiciel potentiellement indésirable ou un classement malveillant précis.
- Si les moteurs sont réputés et indépendants.
- S'il est normal que le fichier se comporte ainsi.
- Si la source, la signature, l'empreinte et les métadonnées sont cohérentes.

![Exemple de résultats de détection VirusTotal](https://files.catbox.moe/z0iio2.jpeg)

Une détection générique isolée peut être un faux positif, mais mérite tout de même un examen. Plusieurs détections précises et concordantes sont une bonne raison de rejeter le fichier. N'écartez pas une détection uniquement parce que la page de téléchargement affirme qu'il s'agit d'un faux positif.

Pour en savoir plus sur l'utilisation de VirusTotal, consultez aussi ce [guide VirusTotal](https://clarasguide.valeena.workers.dev/Guides/vtguide/) (en anglais).

#### 9.4 L'onglet Details

L'onglet Details peut afficher :

- Le SHA-256 et d'autres empreintes.
- Le type et la taille du fichier.
- La date du premier envoi ou de la première observation.
- Les noms sous lesquels il a été envoyé.
- Les métadonnées du format.
- Les informations de signature numérique, le cas échéant.

Points d'attention possibles : un historique de noms incompatible avec le produit annoncé, des métadonnées qui ne correspondent pas au fichier présenté, ou une signature invalide sur un fichier censé être signé.

#### 9.5 L'onglet Relations

L'onglet Relations peut montrer des liens entre un fichier et d'autres fichiers ou infrastructures. Selon l'échantillon et le rapport, les sections disponibles peuvent inclure :

- **Parents d'exécution / de ressources :** fichiers associés à l'échantillon.
- **Fichiers groupés ou liés :** fichiers trouvés dans l'élément analysé ou associés à lui.
- **Fichiers déposés :** fichiers créés par l'échantillon lors d'une analyse.
- **Adresses IP contactées :** destinations réseau observées ou associées.
- **URL et domaines contactés :** adresses web associées à l'échantillon.

Exemple : un prétendu lecteur vidéo hors ligne est lié à des exécutables sans rapport et à une infrastructure réseau suspecte. L'incohérence suffit pour s'arrêter et enquêter.

Tous les rapports ne contiennent pas toutes les sections. Une section vide ou absente ne prouve pas qu'aucune activité liée n'existe.

#### 9.6 L'onglet Behavior

Les informations de comportement ne sont disponibles que s'il existe un rapport d'analyse adapté. Il peut décrire :

- La création de processus.
- La création ou la modification de fichiers.
- Les modifications du Registre sous Windows.
- L'activité liée aux services ou aux tâches planifiées.
- Les connexions réseau.
- D'autres changements du système.

Un installateur normal peut créer son propre dossier, des fichiers de configuration et des réglages propres au produit. Ces actions ne sont pas suspectes en elles-mêmes.

Enquêtez sur une persistance inexpliquée, des téléchargements d'exécutables inattendus, des processus sans rapport, des tentatives de désactivation des protections, des accès inattendus à des données sensibles ou des connexions à des infrastructures sans rapport.

Une sandbox ne voit que ce qui se produit pendant sa fenêtre d'analyse et dans sa configuration. Un logiciel malveillant peut différer son activité, détecter la sandbox ou se comporter autrement sur un vrai appareil. Un rapport calme n'est pas une preuve de sécurité.

#### 9.7 L'onglet Community

L'onglet Community peut contenir des commentaires, des votes et des observations d'utilisateurs. Ils peuvent éclairer un possible faux positif ou une menace connue, mais ils peuvent être erronés ou dépassés. Traitez-les comme des informations d'appoint, pas comme des preuves.

#### 9.8 Prendre une décision

**Éléments plutôt rassurants :**

- La source et l'éditeur sont vérifiés de façon indépendante.
- Le produit, la version, le nom et le type réel du fichier concordent.
- L'empreinte correspond à celle publiée et authentifiée par l'éditeur, s'il y en a une.
- La signature est valide et appartient à l'éditeur attendu, le cas échéant.
- Aucune alerte de réputation ou de comportement ne reste inexpliquée.

**Raisons de rejeter le fichier :**

- Plusieurs moteurs crédibles signalent de façon concordante et précise un logiciel malveillant.
- Le comportement du fichier contredit sa fonction annoncée.
- L'échantillon dépose des exécutables suspects sans rapport.
- Il contacte une infrastructure dont la réputation malveillante est crédible.
- La source ou l'éditeur ne peuvent pas être vérifiés et des alertes importantes restent sans réponse.

> **Zéro détection ne veut pas dire zéro risque.**\
> Un logiciel malveillant nouveau, modifié, ciblé ou jamais vu peut n'être détecté par personne. VirusTotal est une source d'indices, pas un certificat de sécurité.

Pour d'autres exemples, consultez le [guide d'analyse VirusTotal référencé par FMHY](https://clarasguide.valeena.workers.dev/Guides/vtguide/) et [l'explication du fonctionnement par VirusTotal](https://docs.virustotal.com/docs/how-it-works) (en anglais).

<a id="s10"></a>

### 10. Vérification de l'empreinte SHA-256

**Pourquoi c'est important :** une empreinte cryptographique permet de comparer les octets exacts que vous avez téléchargés avec une valeur de référence publiée par une source de confiance.

SHA-256 produit une empreinte de 256 bits, généralement affichée sous la forme de 64 caractères hexadécimaux.

#### 10.1 Trouver une empreinte de référence fiable

Cherchez une somme de contrôle SHA-256 :

- Sur la page officielle des versions du développeur.
- Dans le dépôt de code authentifié du projet.
- Dans un manifeste de version signé.
- Dans une annonce publiée par un canal que vous avez vérifié de façon indépendante.

Ne vous fiez pas à une empreinte qui n'apparaît qu'à côté d'un téléchargement suspect. Un attaquant capable de remplacer le fichier peut aussi remplacer l'empreinte.

#### 10.2 Windows

Ouvrez PowerShell et exécutez :

```powershell
Get-FileHash -Path "C:\Users\VotreNom\Downloads\example.exe" -Algorithm SHA256
```

Comparez la valeur `Hash` avec le SHA-256 officiel.

#### 10.3 macOS

Ouvrez le Terminal et exécutez :

```bash
shasum -a 256 ~/Downloads/example.dmg
```

#### 10.4 Linux

Ouvrez un terminal et exécutez :

```bash
sha256sum -- example-file
```

#### 10.5 Interpréter le résultat

| Résultat | Signification |
|---|---|
| Correspondance exacte | Les octets téléchargés sont identiques au fichier de référence |
| Empreinte différente | Les fichiers diffèrent ; n'utilisez pas le téléchargement tant que l'écart n'est pas expliqué |
| Aucune empreinte officielle | Cette comparaison d'intégrité est impossible |

Une empreinte identique ne prouve **pas** que le fichier est inoffensif. Elle prouve qu'il correspond à la référence. Si la référence elle-même est malveillante ou compromise, le téléchargement identique l'est aussi.

<a id="s11"></a>

### 11. Contrôles de sécurité du système d'exploitation

Ce sont des contrôles défensifs supplémentaires ; ils ne remplacent pas la vérification de la source.

#### 11.1 Microsoft Defender et SmartScreen (Windows)

**Pourquoi c'est important :** Microsoft Defender peut détecter les logiciels malveillants connus, et SmartScreen peut avertir face à des téléchargements ou applications inhabituels ou potentiellement dangereux.

![Protection Windows : Defender et SmartScreen](https://files.catbox.moe/m3h4sn.jpeg)

Pour un fichier téléchargé :

1. Trouvez-le dans l'Explorateur de fichiers.
2. Faites un clic droit dessus.
3. Choisissez **Analyser avec Microsoft Defender** (le libellé ou l'emplacement peut varier selon la version de Windows).
4. Lisez le résultat.
5. Laissez la protection en temps réel activée.

N'ignorez pas un avertissement SmartScreen simplement parce qu'un site de téléchargement affirme que le fichier est sûr. Vérifiez d'abord l'éditeur et la réputation. Un avertissement ne prouve pas forcément la malveillance, mais c'est une raison de s'arrêter et de vérifier.

##### 11.1.1 Malwarebytes en second avis (facultatif)

**[Malwarebytes](https://www.malwarebytes.com/)** peut servir de second avis en complément de vos vérifications habituelles. Il ne dispense pas de garder Microsoft Defender et les mises à jour de sécurité de Windows activés.

Sous Windows, le comparatif actuel de Malwarebytes indique que l'**analyse rapide** (Quick Scan) et l'**analyse personnalisée** (Custom Scan) font partie de l'offre gratuite ; la **protection en temps réel** et certaines autres analyses nécessitent un abonnement payant. Les fonctions disponibles peuvent changer : consultez la [liste officielle gratuit / payant](https://help.malwarebytes.com/hc/en-us/articles/49849786059035-Free-vs-Paid-Malwarebytes-Security-features) avant de compter sur l'une d'elles.

Une façon prudente de l'utiliser : téléchargez Malwarebytes depuis son site officiel, mettez-le à jour et lancez une analyse manuelle du fichier ou du dossier sur lequel vous voulez un second avis. Voir [les instructions de Malwarebytes pour analyser un fichier ou un dossier](https://help.malwarebytes.com/hc/en-us/articles/34572984219035-Scan-a-file-or-folder-with-Malwarebytes). Examinez chaque détection sans supposer que toute alerte est concluante. Un résultat sans alerte ne garantit pas que le fichier est sûr.

> **Important**\
> Dans ce guide, Malwarebytes est un **second avis manuel et facultatif**. Gardez la protection de Microsoft Defender activée ; ne la désactivez pas pour installer un autre analyseur et n'essayez pas de faire tourner deux antivirus en temps réel en même temps. Microsoft le déconseille, car cela peut nuire aux performances ou aux mises à jour. Si vous choisissez un produit payant avec protection en temps réel, suivez les instructions actuelles des deux éditeurs et vérifiez quel produit Sécurité Windows indique comme actif.

#### 11.2 Gatekeeper (macOS)

Gatekeeper contrôle les applications, modules et paquets d'installation téléchargés : identité du développeur, signature, notarisation et absence de modification. La notarisation signifie qu'Apple a recherché des contenus malveillants connus au moment de l'opération ; elle ne garantit pas que le logiciel est inoffensif ou fiable à tous égards.

Ne contournez pas à la légère un avertissement de Gatekeeper. Vérifiez d'abord le développeur et la source. Voir [les instructions d'Apple pour ouvrir des apps en toute sécurité sur Mac](https://support.apple.com/en-us/102445).

#### 11.3 Linux

Évitez d'exécuter des binaires inconnus en tant qu'administrateur, de lancer des scripts shell non vérifiés, d'installer des paquets depuis des dépôts inconnus ou de modifier des permissions parce qu'une page de téléchargement anonyme vous le demande. Le droit d'exécution n'est pas un gage de confiance.

<a id="s12"></a>

### 12. Signatures numériques et certificats

**Pourquoi c'est important :** une signature numérique valide peut aider à identifier l'éditeur et indiquer si le fichier signé a changé depuis sa signature.

#### 12.1 Vérifier une signature Windows

1. Faites un clic droit sur le fichier téléchargé.
2. Sélectionnez **Propriétés**.
3. Ouvrez l'onglet **Signatures numériques**, s'il existe.
4. Sélectionnez la signature et ouvrez **Détails**.
5. Vérifiez que Windows la déclare valide.
6. Vérifiez que le signataire est bien l'éditeur attendu.

![Onglet des signatures numériques sous Windows](https://files.catbox.moe/dxxi6a.jpeg)

| Plutôt rassurant | Signal d'alerte |
|---|---|
| Nom de l'éditeur attendu | Éditeur sans rapport ou inattendu |
| La signature est valide | Signature invalide ou fichier modifié |
| La chaîne de certificats est approuvée | Certificat non approuvé ou révoqué |
| Identité du produit cohérente | Le signataire ne correspond pas au produit annoncé |

Un fichier non signé n'est pas forcément malveillant, mais un installateur non signé d'origine inconnue offre moins de garanties qu'un installateur officiel attendu et correctement signé. L'absence d'onglet **Signatures numériques** signifie généralement que le fichier n'a pas de signature Authenticode intégrée à examiner.

Avec PowerShell :

```powershell
Get-AuthenticodeSignature -FilePath "C:\Downloads\example.exe" | Format-List Status,StatusMessage,SignerCertificate
```

Un état `Valid` est un indice utile, mais vérifiez tout de même l'identité du signataire. Un programme signé peut être malveillant, et un certificat valide ne prouve pas que les intentions de l'éditeur sont bonnes.

#### 12.2 Signatures sous macOS

Sous macOS, Gatekeeper vérifie la signature Developer ID et la notarisation des applications et paquets téléchargés. La réussite de ces contrôles ne garantit pas qu'un logiciel n'aura jamais de comportement malveillant.

---

<a id="niveau-3"></a>

## Niveau 3 — vérification avancée

Ces vérifications s'adressent aux lecteurs qui comprennent les formats exécutables, les rapports de réputation et les limites de l'isolation. Elles ne sont pas nécessaires pour chaque document ou fichier multimédia ordinaire.

<a id="s13"></a>

### 13. Analyse statique et métadonnées

**Pourquoi c'est important :** l'analyse statique examine un fichier sans l'exécuter. Elle peut identifier son format réel et révéler une structure inhabituelle ou des indices de packer.

**Outil principal :** [Detect It Easy (projet officiel)](https://github.com/horsicq/Detect-It-Easy)

![Interface de Detect It Easy](https://files.catbox.moe/3kdo7n.jpeg)

Detect It Easy (DiE) est un outil d'identification et d'inspection de fichiers pour Windows, Linux et macOS. Il prend notamment en charge les formats PE, ELF, Mach-O, APK, JAR, ZIP et ISO9660. Ses capacités dépendent du type de fichier et de la version de l'outil.

#### 13.1 Ce qu'il faut examiner

Pour les formats exécutables pris en charge, DiE peut aider à identifier :

- Le format réel du fichier et son architecture.
- Des indices sur le compilateur ou l'éditeur de liens, lorsqu'ils sont détectables.
- La structure et les sections de l'exécutable.
- Les signatures de packers ou de protecteurs reconnus.
- D'autres indices d'identification du format.

#### 13.2 Fichiers compactés et obfusqués

Un packer transforme ou compresse un contenu exécutable et peut rendre le code plus difficile à examiner. UPX, ASPack, Themida et Enigma Protector sont des noms courants de packers ou de protecteurs.

Le packing n'est **pas automatiquement malveillant**. Des logiciels commerciaux légitimes peuvent utiliser une protection. Un installateur inconnu avec un packing inattendu, des métadonnées incohérentes et une source de mauvaise réputation mérite plus de méfiance, mais aucun résultat de packer ne constitue à lui seul un verdict.

| Constat | Interprétation |
|---|---|
| Type et architecture attendus | Cohérent avec le programme annoncé |
| Éditeur et informations de version reconnaissables | Élément rassurant utile |
| Format inconnu | Examinez avant d'ouvrir |
| Packer ou protecteur inattendu | À examiner ; pas une preuve à lui seul |
| Plusieurs anomalies sans lien entre elles | Inquiétude accrue |

Detect It Easy n'est ni un antivirus complet, ni un moteur de verdict, ni la garantie que toutes les techniques d'obfuscation seront identifiées. Téléchargez-le uniquement depuis le dépôt officiel du projet et les versions qui y sont liées.

<a id="s14"></a>

### 14. Analyse dynamique et rapports de sandbox en ligne

**Pourquoi c'est important :** l'examen statique ne montre pas tout ce qu'un programme fait une fois lancé. Un rapport de sandbox (environnement isolé) peut consigner les processus, l'activité sur les fichiers, les modifications du Registre et les connexions réseau observés.

**Service principal :** [Triage](https://tria.ge/) — cité par FMHY comme exemple de sandbox pour les logiciels suspects.

Pour un utilisateur ordinaire, le plus sûr est de consulter un rapport existant plutôt que d'exécuter soi-même un fichier suspect. Une sandbox en ligne n'est pas une garantie : l'analyse peut être incomplète, limitée dans le temps ou contournée par le logiciel malveillant.

#### 14.1 Ce qu'un rapport peut montrer

- Les processus lancés pendant l'analyse.
- Les fichiers créés ou modifiés.
- Les modifications du Registre sous Windows.
- Les services ou mécanismes de persistance.
- Les connexions réseau et domaines contactés.
- Les fichiers déposés par l'échantillon.
- Les autres activités observées sur le système.

![Exemple de rapport de sandbox](https://files.catbox.moe/qbzq3l.jpeg)

#### 14.2 Interpréter le comportement dans son contexte

**Potentiellement normal :** un installateur crée son dossier, écrit des fichiers de configuration, installe les dépendances attendues ou contacte le service de mise à jour de l'éditeur.

**À examiner :** une application crée des exécutables sans rapport, lance des processus étrangers à sa fonction, met en place une persistance inexpliquée, tente d'affaiblir les protections, accède à des données sensibles de façon inattendue ou contacte une infrastructure sans rapport.

Aucun événement isolé ne prouve à coup sûr la malveillance. Considérez ensemble la fonction annoncée, l'éditeur, la source et toutes les observations.

#### 14.3 Triage : confidentialité et conditions d'utilisation

La version publique gratuite de Triage n'est **pas privée** :

- Les envois publics sont visibles par d'autres personnes.
- Ils ne peuvent pas être supprimés.
- L'analyse privée est une offre entreprise distincte.
- Ses conditions d'utilisation interdisent notamment la violation du droit d'auteur.

N'envoyez pas de documents personnels, d'identifiants, de fichiers privés ni d'éléments confidentiels.

Lisez la [FAQ actuelle de Triage](https://sandbox.recordedfuture.com/docs/faq/) avant d'utiliser le service. VirusTotal a ses propres règles de partage ; un envoi standard à VirusTotal n'est pas confidentiel non plus.

#### 14.4 Que faire d'un fichier suspect quand on est un utilisateur ordinaire ?

Ne l'exécutez pas « pour voir ». Appuyez-vous d'abord sur les rapports de réputation et les éléments statiques. Si l'échantillon doit vraiment être exécuté ou analysé en profondeur, laissez ce travail à un analyste qualifié disposant d'un environnement correctement configuré.

#### 14.5 Analyse d'APK Android : Triage et Hybrid Analysis

Analyser un APK avec VirusTotal est une première étape utile, mais cela peut donner des faux positifs, surtout pour les applications modifiées. Triage et Hybrid Analysis apportent de bons compléments d'information. Un soupçon de faux positif ne suffit pas à écarter une détection.

**Triage**

[Triage](https://tria.ge/) prend en charge les fichiers APK et DEX. Il peut analyser les applications Android compatibles dans un environnement virtuel.

Selon l'analyse, ses rapports peuvent montrer l'activité réseau, les fichiers consultés par l'APK et d'autres comportements potentiellement suspects.

**Hybrid Analysis**

[Hybrid Analysis](https://www.hybrid-analysis.com/) est un autre endroit où chercher des rapports d'analyse. Certains rapports d'APK reposent sur une analyse statique Android, qui renseigne sur l'APK sans tester entièrement son comportement.

C'est une source d'information et de vérification supplémentaire, après Triage.

**Quelques points à vérifier**

1. Vérifiez le développeur de l'APK et la source d'origine du téléchargement.
2. Contrôlez l'empreinte SHA-256 de l'APK et cherchez des rapports portant sur ce fichier exact.
3. Utilisez VirusTotal comme contrôle de réputation supplémentaire.
4. Cherchez un rapport Triage pour cet APK.
5. Consultez Hybrid Analysis pour compléter.
6. Examinez les autorisations demandées par l'APK et gardez Google Play Protect activé.

> **À retenir :** aucune de ces vérifications ne garantit qu'un APK est sûr. Les envois publics à Triage sont visibles par d'autres et ne peuvent pas être supprimés. Voir la section 14.3 avant d'envoyer un fichier.

<a id="s15"></a>

### 15. Isolation locale et bac à sable Windows

**Pourquoi c'est important :** exécuter un programme inconnu sur votre ordinateur de tous les jours peut exposer vos fichiers personnels, vos comptes et d'autres appareils. L'isolation peut réduire les risques, mais aucune sandbox ni machine virtuelle ordinaire n'est une barrière parfaite.

#### 15.1 Bac à sable Windows (Windows Sandbox)

Le Bac à sable Windows est un environnement Windows jetable, disponible sur les éditions et le matériel compatibles. Il démarre vierge et efface ses modifications à la fermeture.

Documentation officielle : [Microsoft — configuration de Windows Sandbox](https://learn.microsoft.com/en-us/windows/security/application-security/application-isolation/windows-sandbox/windows-sandbox-configure-using-wsb-file)

**Réglages par défaut importants :** selon Microsoft, le réseau et le partage du presse-papiers sont activés dans la configuration standard. Le réseau peut exposer votre réseau interne à un logiciel non fiable, et le partage du presse-papiers permet de copier du texte et des fichiers entre l'ordinateur hôte et le bac à sable.

Pour une isolation défensive, un utilisateur qualifié doit comprendre et configurer l'environnement afin de désactiver tout ce qui est inutile : réseau, presse-papiers partagé, dossiers hôtes mappés, périphériques et accès aux comptes ou données personnels. Les dossiers mappés peuvent exposer les fichiers de l'hôte au bac à sable. Ne partagez aucun dossier contenant des données personnelles ou sensibles.

Le Bac à sable Windows n'est pas disponible sur toutes les éditions ni tous les appareils. Vérifiez les prérequis actuels de Microsoft. Ne supposez pas que la configuration par défaut est isolée du réseau.

#### 15.2 Les limites des machines virtuelles

Une machine virtuelle fait tourner un système invité, mais ce n'est pas une barrière de sécurité absolue. Les failles de l'hyperviseur, les dossiers partagés, l'intégration du presse-papiers, le transfert USB et la configuration réseau peuvent exposer l'hôte ou d'autres systèmes. Un logiciel malveillant peut aussi détecter la virtualisation et changer de comportement.

Pour un utilisateur ordinaire, la recommandation est simple : **n'exécutez pas un fichier suspect en local, même dans une machine virtuelle, juste pour le tester.** Utilisez les rapports disponibles ou demandez à un professionnel qualifié. Une sandbox est une couche de défense, pas une permission de faire confiance à un téléchargement inconnu.

<a id="s16"></a>

### 16. Indicateurs comportementaux

En lisant un rapport de sandbox, comparez ce que fait le programme avec ce qu'il prétend faire.

| Comportement observé | Première interprétation |
|---|---|
| Écrit sa propre configuration | Souvent normal |
| Crée son propre dossier de programme | Souvent normal |
| Contacte le serveur de mise à jour vérifié de l'éditeur | Peut être normal |
| Crée des fichiers exécutables inattendus | À examiner |
| Tente de désactiver Defender ou d'autres protections | Très inquiétant |
| Accède de façon inattendue à des données sensibles | Très inquiétant |
| Contacte une infrastructure externe sans rapport | À examiner |
| Met en place une persistance inexpliquée | À examiner |
| Lance des processus d'arrière-plan sans rapport | À examiner |

Exemple : un programme présenté comme une calculatrice hors ligne se lance au démarrage sans explication, contacte une infrastructure sans rapport et tente de modifier les réglages de sécurité. Ce comportement ne correspond pas à sa fonction. Ne l'exécutez pas sur votre appareil habituel.

Un événement isolé n'est pas toujours concluant. Le contexte et la multiplication d'indices indépendants comptent.

<a id="s17"></a>

### 17. Vérification des torrents et téléchargements en plusieurs parties

**Pourquoi c'est important :** la popularité et la disponibilité d'un torrent ne prouvent pas que les fichiers sont sûrs ou authentiques.

#### 17.1 Vérifiez l'origine de la publication

Recherchez une identité d'éditeur ou de publication vérifiable de façon indépendante, des informations cohérentes et des retours crédibles de la communauté. Un grand nombre de « seeders » n'est pas une note de sécurité. La réputation de l'uploadeur est un indice, pas une preuve.

#### 17.2 Examinez la liste des fichiers

Avant d'ouvrir quoi que ce soit, comparez les fichiers du torrent avec ce que la publication prétend contenir. Une vidéo ne devrait pas exiger à l'improviste un lecteur exécutable, un script batch, un fichier de commandes, une extension de navigateur ou un installateur sans rapport.

#### 17.3 Comprendre l'infohash

L'infohash d'un torrent identifie ses métadonnées. Le comparer à une référence fiable peut confirmer que vous avez les bonnes métadonnées. Cela ne certifie **pas** que le contenu est exempt de logiciel malveillant ni que l'uploadeur est digne de confiance.

#### 17.4 Vérifiez les archives en plusieurs parties

Une archive en plusieurs parties peut contenir des fichiers tels que :

```text
part1.rar
part2.rar
part3.rar
```

Vérifiez la cohérence de la numérotation, des noms, des tailles et de l'identité de la publication. Examinez le contenu avant de lancer quoi que ce soit. Méfiez-vous des exécutables et scripts inattendus.

---

<a id="liste-complete"></a>

## Liste de vérification complète

Utilisez-la comme liste de référence. **Sautez les contrôles qui ne s'appliquent vraiment pas au type de fichier ou à votre situation**, mais n'ignorez jamais une alerte non résolue.

### Avant le téléchargement

- [ ] Utiliser uBlock Origin (version complète lorsqu'elle est prise en charge).
- [ ] Vérifier l'éditeur ou la source d'origine.
- [ ] Contrôler le site avec FMHY SafeGuard.
- [ ] Examiner le nom d'hôte et le domaine enregistré.
- [ ] Rechercher le typosquattage et les caractères Unicode ou Punycode trompeurs.
- [ ] Prévisualiser la destination du lien de téléchargement.
- [ ] Surveiller les onglets, pop-ups et redirections inattendus.
- [ ] Traiter les fausses pages d'hébergeur et les noms de fichiers copiés comme des alertes.
- [ ] Comparer le nom de fichier, la version et la taille approximative attendus.

### Après le téléchargement, avant l'ouverture

- [ ] Afficher les extensions complètes des fichiers.
- [ ] Vérifier le nom complet et l'extension finale.
- [ ] Confirmer que le type de fichier correspond à l'annonce.
- [ ] Examiner le contenu des archives sans rien lancer.
- [ ] Garder les protections du système activées.
- [ ] Rechercher l'empreinte SHA-256 sur VirusTotal avant tout envoi.
- [ ] Lire les détections VirusTotal et les onglets Details, Relations, Behavior et Community disponibles.
- [ ] Comparer le SHA-256 avec une empreinte officielle fiable, s'il en existe une.
- [ ] Vérifier la signature numérique, le cas échéant.

### Contrôles avancés, lorsqu'ils sont justifiés

- [ ] Utiliser Detect It Easy pour identifier les formats exécutables et les indices de packer.
- [ ] Examiner les métadonnées incohérentes ou les structures inattendues.
- [ ] Consulter un rapport de sandbox autorisé, s'il en existe un.
- [ ] Interpréter en contexte les processus, fichiers, modifications du Registre et connexions réseau observés.
- [ ] Ne pas envoyer de contenu privé ou protégé par le droit d'auteur à des services d'analyse publics.
- [ ] Ne pas exécuter un fichier suspect sur son appareil habituel.

> **Il n'est pas nécessaire d'effectuer tous les contrôles avancés sur chaque fichier ordinaire. En revanche, il faut résoudre les incohérences importantes avant de faire confiance à un logiciel capable d'exécuter du code.**

---

<a id="arret-immediat"></a>

## Liste des motifs d'arrêt immédiat

Ces signaux signifient que vous devez interrompre le téléchargement ou l'installation. Si le fichier n'a pas été ouvert, ne l'ouvrez pas et ne l'extrayez pas ; supprimez-le avec votre gestionnaire de fichiers habituel. S'il a déjà été exécuté, le supprimer ne suffit pas : suivez les conseils de réaction ci-dessous.

### Alertes liées au site

- [ ] FMHY classe le domaine comme dangereux.
- [ ] Le site usurpe l'identité d'un éditeur de confiance.
- [ ] Le domaine enregistré comporte une orthographe ou une marque trompeuse.
- [ ] Le téléchargement redirige vers un domaine suspect ou sans rapport.
- [ ] Un onglet ou un pop-up publicitaire inattendu s'ouvre.
- [ ] Une fausse page imite l'hébergeur ou copie le nom de fichier attendu.
- [ ] La page exige une extension sans rapport ou l'autorisation d'envoyer des notifications.
- [ ] La page vous demande d'exécuter une commande pour vérifier votre identité.
- [ ] La page vous demande de désactiver une protection.

### Alertes liées au fichier

- [ ] Un exécutable apparaît là où vous attendiez un média ou un document.
- [ ] Le nom utilise une double extension trompeuse.
- [ ] Le type détecté ne correspond pas au type annoncé.
- [ ] Le SHA-256 diffère de l'empreinte officielle authentifiée.
- [ ] La taille n'a aucune explication crédible.
- [ ] Une archive contient des exécutables ou scripts sans rapport.

### Alertes de réputation et de comportement

- [ ] Plusieurs moteurs crédibles signalent de façon concordante un logiciel malveillant précis.
- [ ] Un rapport de sandbox montre un comportement sans rapport avec la fonction annoncée.
- [ ] Des exécutables inattendus sont déposés.
- [ ] Des destinations réseau malveillantes de façon crédible sont contactées.
- [ ] Des avertissements de sécurité importants restent inexpliqués.

### Alertes liées à l'installation

- [ ] L'installateur vous demande de désactiver l'antivirus.
- [ ] On vous dit d'ignorer plusieurs avertissements de sécurité indépendants.
- [ ] On vous demande d'exécuter des commandes PowerShell ou des lignes de commande inexpliquées.
- [ ] L'installateur exige des privilèges sans rapport avec sa fonction.
- [ ] On vous demande d'installer une application inconnue et sans rapport pour continuer.

> **Règle finale :** ne désactivez jamais l'antivirus, ne contournez pas les avertissements du système et n'exécutez aucune commande inexpliquée simplement parce qu'une page de téléchargement vous le demande.

#### Et si vous l'avez déjà téléchargé ?

Ne l'ouvrez pas. Si vous ne l'avez pas exécuté, supprimez-le sans l'extraire. Si vous avez déjà exécuté un fichier suspect, cessez d'utiliser l'appareil pour des activités sensibles, déconnectez-le des réseaux si vous soupçonnez une compromission et demandez l'aide d'un adulte de confiance ou d'un professionnel qualifié. Depuis un appareil sain, changez vos mots de passe importants si vous soupçonnez une compromission de comptes. Ne considérez pas que la suppression de l'installateur d'origine prouve que le système est propre.

---

<a id="tableaux"></a>

## Tableaux de référence : sûr ou risqué

Ce sont des exemples de comparaison, pas un système de notation. Un élément rassurant n'annule jamais une alerte grave.

### Vérification du site

| Plutôt rassurant | Signal d'alerte |
|---|---|
| Domaine de l'éditeur vérifié de façon indépendante | Domaine imité ou usurpé |
| Classement FMHY Starred / Safe | Classement FMHY Unsafe |
| Identité et informations de version cohérentes | Fausse marque ou identité contradictoire |
| Hébergeur attendu | Redirection sans rapport |
| Parcours de téléchargement normal | Publicités trompeuses ou téléchargements forcés |
| Réputation établie et explicable | Antécédents documentés de logiciels malveillants ou d'hameçonnage |

### Vérification du fichier

| Plutôt rassurant | Signal d'alerte |
|---|---|
| Extension et format réel attendus | Exécutable déguisé ou type incohérent |
| Taille plausible pour le contenu annoncé | Écart de taille inexpliqué |
| Empreinte identique à la référence officielle authentifiée | Empreinte différente |
| Éditeur attendu et signature valide | Signature inattendue ou invalide |
| Métadonnées cohérentes | Métadonnées contradictoires ou packer inexpliqué |
| Aucune détection non résolue | Détections précises et concordantes |

### Vérification du comportement

| Plutôt rassurant | Signal d'alerte |
|---|---|
| Écrit les fichiers attendus de l'application | Dépose des exécutables sans rapport |
| Crée des réglages propres à l'application | Persistance inexpliquée |
| Contacte les services attendus de l'éditeur | Contacte une infrastructure suspecte |
| Remplit les fonctions annoncées | Activité d'arrière-plan sans rapport |
| Demande les autorisations attendues | Tente de désactiver les protections ou d'accéder à des données sans rapport |

---

<a id="faq"></a>

## Questions fréquentes

### 1. Zéro détection sur VirusTotal signifie-t-il qu'un fichier est sûr ?

Non. Cela signifie que les moteurs participants n'ont pas identifié de menace à ce moment-là. Un logiciel malveillant nouveau, modifié, ciblé ou jamais vu peut n'être détecté par aucun.

### 2. Un fichier signé numériquement est-il forcément sûr ?

Non. Une signature aide à établir l'identité de l'éditeur et l'intégrité du fichier, mais un logiciel signé peut être malveillant. Vérifiez que le signataire est l'éditeur attendu.

### 3. Un site « Starred » par FMHY est-il garanti sans danger ?

Non. C'est une recommandation positive de la communauté, pas une garantie pour chaque envoi, publicité, compte utilisateur ou fichier qui s'y trouve.

### 4. Un résultat « Unknown » de SafeGuard est-il dangereux ?

Pas forcément. « Unknown » signifie qu'aucun classement correspondant n'a été trouvé. Ce n'est pas une approbation ; vérifiez la source vous-même.

### 5. Pourquoi des logiciels légitimes sont-ils parfois détectés par des antivirus ?

Parmi les raisons possibles : faux positifs, empaquetage inhabituel, comportement de l'installateur ou fonctions d'apparence suspecte qui demandent du contexte.

### 6. Les archives protégées par mot de passe sont-elles malveillantes ?

Pas nécessairement. Le mot de passe a des usages légitimes, mais il peut empêcher certains analyseurs d'examiner le contenu. Vérifiez la source et consultez le contenu sans le lancer.

### 7. Le HTTPS suffit-il à établir la confiance ?

Non. Le HTTPS protège la connexion ; il ne prouve pas que l'exploitant du site ou le fichier téléchargé sont fiables.

### 8. Une image ISO peut-elle contenir un logiciel malveillant ?

Oui. L'ISO est un format d'image disque, pas une garantie de sécurité. Elle peut contenir des exécutables et des installateurs.

### 9. Un PDF peut-il avoir un contenu malveillant ?

Les PDF peuvent contenir des liens, des pièces jointes, des formulaires et du contenu actif. Gardez votre lecteur à jour, n'ouvrez pas les pièces jointes inattendues et ne suivez pas les liens suspects.

### 10. Puis-je faire confiance à un fichier parce qu'il vient d'un hébergeur réputé ?

Non. Un hébergeur peut contenir les envois de très nombreux utilisateurs. Vérifiez l'uploadeur, l'identité du fichier et son contenu réel.

### 11. Une machine virtuelle est-elle totalement sûre ?

Non. L'isolation réduit certains risques sans être parfaite. Les failles, les dossiers partagés, le presse-papiers et la configuration réseau peuvent exposer l'hôte.

### 12. Quelles vérifications comptent le plus pour un utilisateur ordinaire ?

En priorité : la source d'origine, FMHY SafeGuard et la page des sites dangereux, uBlock Origin, l'examen de l'URL et du nom de fichier, la réputation sur VirusTotal, l'empreinte SHA-256 officielle lorsqu'elle existe, les signatures numériques le cas échéant, et le refus d'exécuter un fichier tant que des alertes importantes subsistent.

### 13. Une fausse page de téléchargement peut-elle afficher le bon nom de fichier ?

Oui. Une page de redirection malveillante peut copier le nom attendu et imiter l'hébergeur d'origine. Vérifiez le domaine, le type, l'extension et la source ; un nom ou un logo identiques ne prouvent pas l'authenticité.

---

<a id="vocabulaire"></a>

## Vocabulaire de la cybersécurité

| Terme | Définition |
|---|---|
| **Antivirus** | Logiciel conçu pour détecter et traiter les programmes malveillants. |
| **Faux positif** | Fichier légitime identifié à tort comme malveillant. |
| **Logiciel malveillant** (malware) | Logiciel conçu pour endommager, compromettre ou détourner un système. |
| **Hameçonnage** (phishing) | Tromperie visant à voler des informations ou des accès. |
| **Typosquattage** | Création d'un domaine trompeur ressemblant à un domaine légitime. |
| **Punycode** | Représentation ASCII des libellés de domaines internationalisés. |
| **Redirection** | Envoi d'un navigateur d'une adresse à une autre. |
| **Usurpation de nom de fichier** | Nom trompeur ou copié faisant passer un fichier pour autre chose. |
| **Pay-Per-Install (PPI)** | Modèle publicitaire ou d'affiliation rémunérant les installations ; peut servir à diffuser des logiciels indésirables ou malveillants. |
| **Charge utile** (payload) | Code ou contenu livré pour accomplir une action. |
| **Dropper** | Programme qui installe ou libère d'autres composants. |
| **Stealer** | Logiciel malveillant conçu pour collecter des informations sensibles. |
| **Porte dérobée** (backdoor) | Mécanisme permettant un accès non autorisé. |
| **RAT** | Cheval de Troie d'accès à distance (Remote Access Trojan). |
| **Hash** (empreinte) | Valeur calculée représentant le contenu d'un fichier. |
| **SHA-256** | Algorithme de hachage cryptographique produisant une empreinte de 256 bits. |
| **Somme de contrôle** (checksum) | Valeur servant à comparer l'intégrité de données. |
| **Signature numérique** | Preuve cryptographique permettant de vérifier le signataire et l'intégrité d'un fichier. |
| **Certificat** | Justificatif électronique associant une clé publique à une identité. |
| **PE** | Portable Executable, format exécutable courant sous Windows. |
| **ELF** | Executable and Linkable Format, courant sous Linux. |
| **Mach-O** | Format exécutable de macOS. |
| **Packer** | Outil ou technique qui compresse ou transforme un code exécutable. |
| **Obfuscation** | Fait de rendre un code ou son but plus difficile à comprendre. |
| **Analyse statique** | Examen d'un fichier sans l'exécuter. |
| **Analyse dynamique** | Observation d'un logiciel pendant son exécution dans un environnement d'analyse. |
| **Sandbox** (bac à sable) | Environnement isolé servant à analyser ou tester des logiciels. |
| **Machine virtuelle** | Ordinateur logiciel faisant tourner un système invité. |
| **Persistance** | Mécanisme permettant à un logiciel de rester actif après un redémarrage ou une nouvelle session. |
| **C2** | Infrastructure de commande et de contrôle utilisée par certains logiciels malveillants. |
| **Registre** | Base de données de configuration de Windows. |
| **UAC** | Contrôle de compte d'utilisateur de Windows. |
| **Infohash** | Identifiant dérivé des métadonnées d'un torrent. |

---

<a id="outils"></a>

## Outils et ressources recommandés

### Protection du navigateur

**[uBlock Origin](https://github.com/gorhill/uBlock)**\
Usage : filtrage des publicités, du pistage et des contenus indésirables. Utilisez la version complète dans un navigateur compatible ; consultez les notes de compatibilité officielles.

### Navigation dans les liens raccourcis (facultatif)

**[Bypass All Shortlinks Debloated](https://codeberg.org/gongchandang49/bypass-all-shortlinks-debloated)**\
Usage : userscript qui contourne automatiquement certains raccourcisseurs et leurs étapes de compte à rebours ou de redirection. La prise en charge varie ; c'est un outil de confort, ni un analyseur antimalware ni une garantie sur la destination. Le projet recommande Firefox ou Brave, Violentmonkey et uBlock Origin. Certains contournements utilisent des services externes : lisez la documentation actuelle et mesurez les conséquences pour votre vie privée avant installation. Les userscripts peuvent exécuter du code sur les pages web ; installez-les uniquement depuis la page officielle du projet.

### Réputation selon la communauté FMHY

**[FMHY SafeGuard](https://fmhy.github.io/FMHY-SafeGuard/)**\
Usage : classement des sites et informations de réputation issus de FMHY.

**[FMHY — Sites dangereux](https://fmhy.net/unsafe)**\
Usage : références communautaires sur les sites dangereux ou nuisibles.

### Réputation des sites et fichiers

**[VirusTotal](https://www.virustotal.com/)**\
Usage : analyse de réputation des URL et fichiers par plusieurs moteurs. Les envois standard ne sont pas confidentiels.

### Rapports de sandbox automatisés

**[Triage](https://tria.ge/)**\
Usage : analyse automatisée de fichiers et liens suspects. Les envois publics gratuits sont visibles par d'autres et ne peuvent pas être supprimés ; respectez les conditions d'utilisation.

**[Hybrid Analysis](https://www.hybrid-analysis.com/)**\
Usage : rapports d'analyse et de sandbox complémentaires, y compris pour les APK. Certains rapports d'APK reposent sur une analyse statique Android ; ce n'est pas un test complet sur un appareil réel. Vérifiez les options de partage avant tout envoi.

### Identification statique des fichiers

**[Detect It Easy](https://github.com/horsicq/Detect-It-Easy)**\
Usage : identification du format, de la structure des exécutables et des packers. Ce n'est pas un antivirus.

### Sécurité du système d'exploitation

**[Microsoft Defender](https://www.microsoft.com/en-ca/windows/comprehensive-security)**\
Usage : protection antimalware et analyse de fichiers intégrées à Windows.

**[Malwarebytes](https://www.malwarebytes.com/)**\
Usage : second avis manuel facultatif. Sous Windows, l'offre gratuite actuelle comprend l'analyse rapide et l'analyse personnalisée ; la protection en temps réel est payante. Gardez Defender activé et consultez la liste actuelle des fonctions.

**[Documentation de Windows Sandbox](https://learn.microsoft.com/en-us/windows/security/application-security/application-isolation/windows-sandbox/)**\
Usage : environnement Windows jetable sur les éditions et matériels compatibles. Vérifiez les réglages réseau et presse-papiers par défaut avant de compter sur l'isolation.

## Principe final

> **Dans le doute, n'exécutez pas**\
> Fiez-vous aux preuves, pas aux apparences. Aucune analyse, étiquette de site, empreinte ou signature ne garantit à elle seule qu'un fichier est inoffensif.

Une vérification responsable ne repose pas sur un seul score antivirus, un seul site de confiance, une seule extension de navigateur ou une seule signature numérique. Elle combine la réputation de la source, l'examen de l'URL, l'identification du fichier, la vérification cryptographique, les résultats antivirus et les indices comportementaux.

Lorsque les éléments sont incohérents ou suspects, le bon choix est de ne pas ouvrir le fichier, de le supprimer et de lancer une analyse de sécurité. S'il a déjà été exécuté, le supprimer ne suffit pas : suivez les [conseils de réaction](#arret-immediat).

---

<a id="sources"></a>

## Sources et lectures complémentaires

Les recommandations ci-dessous ont été vérifiées sur les pages en ligne disponibles au 20 novembre 2026. Les listes FMHY, la compatibilité des navigateurs et les règles des services en ligne peuvent changer ; consultez la source avant de vous appuyer sur un détail.

**Références principales** (en anglais)

- **[FMHY](https://fmhy.net/)** — recommandations communautaires, ressources sur la sécurité des téléchargements et références de sites de confiance.
- **[Ask Leo!](https://askleo.com/)** — explications pratiques sur la sécurité en ligne et les téléchargements.
- **[Malwarebytes Labs](https://www.malwarebytes.com/blog)** — recherche en cybersécurité et explications sur les menaces.
- **[VirusTotal](https://www.virustotal.com/)** — outils d'analyse de fichiers et d'URL, et documentation.
- **[Microsoft Learn](https://learn.microsoft.com/)** — documentation technique et de sécurité officielle de Windows.
- **[Google Safe Browsing](https://safebrowsing.google.com/)** — informations sur la sécurité des sites et la protection contre les menaces.
- **[CS.RIN.RU](https://cs.rin.ru)** — Steam Underground Community
- **Et plus encore !**

### Documentation officielle des outils et plateformes

- [uBlock Origin — projet officiel et notes d'installation](https://github.com/gorhill/uBlock)
- [Bypass All Shortlinks Debloated — projet officiel](https://codeberg.org/gongchandang49/bypass-all-shortlinks-debloated) — raccourcisseurs pris en charge, prérequis et notes sur les services tiers.
- [Violentmonkey — gestionnaire de userscripts officiel](https://violentmonkey.github.io/)
- [uBlock Origin — compatibilité Manifest V2 sous Chrome](https://github.com/gorhill/uBlock/wiki/About-Google-Chrome's-%22This-extension-may-soon-no-longer-be-supported%22)
- [VirusTotal — fonctionnement](https://docs.virustotal.com/docs/how-it-works)
- [VirusTotal — Private Scanning et différences avec les envois standard](https://docs.virustotal.com/docs/private-scanning)
- [Triage — FAQ, envois publics et conditions d'utilisation](https://sandbox.recordedfuture.com/docs/faq/)
- [Detect It Easy — projet GitHub officiel](https://github.com/horsicq/Detect-It-Easy)
- [Microsoft — Get-FileHash](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-filehash)
- [Microsoft — configuration de Windows Sandbox](https://learn.microsoft.com/en-us/windows/security/application-security/application-isolation/windows-sandbox/windows-sandbox-configure-using-wsb-file)
- [Blog Microsoft Security — ClickFix et fausses pages CAPTCHA](https://www.microsoft.com/en-us/security/blog/2025/08/21/think-before-you-clickfix-analyzing-the-clickfix-social-engineering-technique/)
- [Blog Microsoft Security — TerminalFix et fausses vérifications Cloudflare](https://www.microsoft.com/en-us/security/blog/2026/08/28/terminalfix-campaign-deploys-reverse-tunnel-through-multistage-intrusion/)
- [Support Microsoft — FAQ sur les antivirus et antimalwares](https://support.microsoft.com/en-us/defender/antivirus-and-antimalware-software-faq)
- [Malwarebytes — fonctions gratuites et payantes](https://help.malwarebytes.com/hc/en-us/articles/49849786059035-Free-vs-Paid-Malwarebytes-Security-features)
- [Malwarebytes — analyser un fichier ou un dossier](https://help.malwarebytes.com/hc/en-us/articles/34572984219035-Scan-a-file-or-folder-with-Malwarebytes)
- [Hybrid Analysis — service d'analyse officiel](https://www.hybrid-analysis.com/)
- [CrowdStrike — documentation sur l'envoi d'échantillons (formats pris en charge, dont APK)](https://developer.crowdstrike.com/api-reference/collections/sample-uploads/)
- [Intégration CrowdStrike Falcon Sandbox — environnement d'analyse statique Android](https://xsoar.pan.dev/docs/reference/integrations/crowd-strike-falcon-sandbox-v2)
- [Google — Play Protect pour Android](https://support.google.com/android/answer/2812853?hl=fr)
- [Android Developers — signature des applications](https://developer.android.com/studio/publish/app-signing)
- [Apple — ouvrir des apps en toute sécurité sur Mac](https://support.apple.com/en-us/102445)
- [Le guide VirusTotal de Clara](https://clarasguide.valeena.workers.dev/Guides/vtguide/)

Le mérite revient aux sources d'origine, aux chercheurs et aux contributeurs. Ce document est une compilation éducative **indépendante**, sans affiliation officielle avec les ressources citées.

---

*Ce guide fournit des informations éducatives et ne garantit pas qu'un site, un téléchargement ou une application est sûr. Revérifiez les références et la documentation des outils au moment de les utiliser.*

---

[Retour en haut](#haut)
