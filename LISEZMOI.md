# Mes abonnements : installation et mises à jour

Tout est gratuit. Il vous faut un compte GitHub (gratuit) et, pour le widget iPhone, l'app Scriptable (gratuite).

## Comment ça marche

```
          GitHub Pages  ──►  l'app (index.html…) que l'iPhone et le Mac installent
          Gist secret   ◄──► vos données (abonnements.json)
                          ▲            ▲
          app iPhone / app Mac     widgets (Scriptable sur iPhone, Übersicht ou widgets iPhone sur Mac)
```

- **GitHub Pages** héberge gratuitement l'application à une adresse du type `https://VOTRE-PSEUDO.github.io/abonnements/`.
- **Un Gist secret** (un petit fichier sur votre compte GitHub) contient vos abonnements. L'app le lit et l'écrit. Les widgets le lisent. C'est ce qui garde l'iPhone et le Mac synchronisés.
- Un Gist « secret » n'apparaît nulle part publiquement, mais toute personne qui connaît son identifiant peut le lire. Ne partagez pas cet identifiant.

## Contenu du dossier

| Fichier | Rôle |
|---|---|
| `index.html` | L'application |
| `manifest.webmanifest`, `sw.js`, `icons/` | Ce qui la rend installable et utilisable hors ligne |
| `widgets/iphone-scriptable/Abonnements.js` | Le widget iPhone (à coller dans Scriptable) |
| `widgets/mac-ubersicht/abonnements.widget/` | Le widget de bureau Mac (pour Übersicht) |

---

## Étape 1 : mettre l'app en ligne (le « push »)

### Ce qu'est le push

Le code est dans un dossier sur votre Mac. GitHub en garde une copie dans un **dépôt** (repository) en ligne. **Pousser (push)** consiste à envoyer vos dernières modifications du Mac vers ce dépôt. Avant de pousser, on fait un **commit** : un instantané nommé de vos modifications (« Ajout du thème sombre », par exemple). Le cycle est toujours le même : **modifier → commit → push**. Dès que le push est fait, GitHub Pages republie le site tout seul, en 1 à 2 minutes.

### Première mise en ligne avec GitHub Desktop (sans terminal)

1. Créez un compte sur https://github.com et retenez votre pseudo.
2. Installez **GitHub Desktop** (gratuit) : https://desktop.github.com, puis connectez-vous avec votre compte.
3. Dans GitHub Desktop : **File → Add Local Repository…**, choisissez le dossier `abonnements-app`. Il propose « create a repository » : cliquez dessus.
   - Name : `abonnements`
   - Laissez le reste par défaut, puis **Create Repository**.
4. Cliquez sur **Publish repository**. **Décochez « Keep this code private »** : GitHub Pages gratuit exige un dépôt public. Seul le code devient public, vos données restent dans le Gist secret. Validez.
5. Sur github.com, ouvrez le dépôt `abonnements` → **Settings → Pages**.
   - Source : **Deploy from a branch**
   - Branch : **main**, dossier **/ (root)**, puis **Save**.
6. Patientez 1 à 2 minutes. L'adresse s'affiche en haut de la page Pages : `https://VOTRE-PSEUDO.github.io/abonnements/`. Ouvrez-la pour vérifier.

### Variante en terminal (si vous préférez)

Créez d'abord sur github.com un dépôt public vide nommé `abonnements`, puis :

```bash
cd ~/Claude/abonnements-app
git init -b main
git add .
git commit -m "Première version"
git remote add origin https://github.com/VOTRE-PSEUDO/abonnements.git
git push -u origin main
```

Au moment du push, GitHub demande un identifiant et un mot de passe. Le mot de passe du compte ne fonctionne pas : utilisez un jeton (Settings → Developer settings → Personal access tokens, droit `repo`). GitHub Desktop évite cette étape.

---

## Étape 2 : créer le jeton de synchronisation

Ce jeton permet à l'app d'écrire dans votre Gist. Il ne donne aucun autre droit.

1. Sur github.com : photo de profil → **Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token (classic)**.
2. Note : `App abonnements`. Expiration : **No expiration**, ou 1 an si vous préférez le renouveler.
3. Cochez **uniquement `gist`**.
4. **Generate token**, puis copiez le jeton (`ghp_…`). Il ne sera plus jamais affiché : gardez-le dans Notes ou dans votre gestionnaire de mots de passe le temps de l'installation.

---

## Étape 3 : installer l'app sur l'iPhone

1. Ouvrez **Safari** à l'adresse `https://VOTRE-PSEUDO.github.io/abonnements/`.
2. Touchez **Partager** (le carré avec la flèche), puis **Sur l'écran d'accueil**, puis **Ajouter**.
3. Ouvrez l'app depuis sa nouvelle icône.
4. Touchez **Réglages**, collez le jeton, laissez l'identifiant du Gist vide, puis **Connecter**.
   L'app crée le Gist et affiche son **identifiant**, sous « À copier dans les widgets ». Copiez-le, il servira pour les widgets.

## Étape 4 : installer l'app sur le MacBook

1. Ouvrez **Safari** à la même adresse.
2. Menu **Fichier → Ajouter au Dock…**, puis **Ajouter**. L'app apparaît dans le Dock et le Launchpad comme une vraie app, dans sa propre fenêtre.
   (Avec Chrome : icône d'installation à droite de la barre d'adresse.)
3. Ouvrez-la, puis **Réglages** : collez le **même jeton** et cliquez sur **Connecter**. L'app retrouve seule le Gist créé sur l'iPhone et charge vos abonnements.

Les deux appareils partagent désormais la même liste. Une modification est envoyée tout de suite. L'autre appareil la récupère quand on rouvre l'app.

---

## Étape 5 : le widget iPhone

1. Installez **Scriptable** depuis l'App Store (gratuit).
2. Dans Scriptable, touchez **+**, collez tout le contenu de `widgets/iphone-scriptable/Abonnements.js`, puis nommez le script `Abonnements` (touchez le titre en haut).
   Pour faire passer le fichier du Mac à l'iPhone : AirDrop, ou copiez le texte sur le Mac et collez-le sur l'iPhone (presse-papiers universel).
3. En haut du script, remplacez :
   - `COLLEZ_ICI_L_IDENTIFIANT_DU_GIST` par l'identifiant copié à l'étape 3 ;
   - `VOTRE-PSEUDO` dans `APP_URL` par votre pseudo GitHub.
4. Touchez ▶ : un aperçu du widget s'affiche.
5. Sur l'écran d'accueil : appui long → **Modifier → Ajouter un widget** → **Scriptable** → choisissez la taille (petit, moyen ou grand) → **Ajouter**. Appui long sur le widget → **Modifier le widget** → Script : **Abonnements**.
6. Écran verrouillé (facultatif) : appui long sur l'écran verrouillé → **Personnaliser** → zone des widgets → **Scriptable** (rectangulaire ou en ligne) → même réglage du script.

Toucher le widget ouvre l'app. iOS le rafraîchit de lui-même, en général plusieurs fois par heure.

## Étape 6 : les widgets sur le MacBook

Deux options gratuites. Choisissez l'une ou l'autre, ou les deux.

### Option A : afficher les widgets de l'iPhone sur le Mac (aucune installation)

macOS affiche les widgets de l'iPhone sur le bureau du Mac, à condition d'utiliser le même compte Apple et que l'iPhone soit à proximité ou sur le même Wi-Fi.

1. **Réglages Système → Bureau et Dock → Widgets** : activez **Utiliser les widgets de l'iPhone**.
2. Clic droit sur le bureau → **Modifier les widgets…** → cherchez **Scriptable** (section « Depuis l'iPhone ») → glissez-le sur le bureau → clic droit dessus → **Modifier « Scriptable »** → choisissez le script **Abonnements**.

### Option B : Übersicht (widget propre au Mac, fonctionne sans l'iPhone)

1. Installez **Übersicht** : https://tracesof.net/uebersicht/ (gratuit), puis lancez-le.
2. Menu Übersicht (icône dans la barre des menus) → **Open Widgets Folder**.
3. Copiez-y le dossier `widgets/mac-ubersicht/abonnements.widget`.
4. Ouvrez `index.jsx` dans ce dossier copié et remplacez `COLLEZ_ICI_L_IDENTIFIANT_DU_GIST` par votre identifiant. Enregistrez : le widget apparaît en haut à droite du bureau.
   Pour le déplacer, modifiez `top` et `right` au début du fichier.
5. Pour qu'il démarre avec le Mac : menu Übersicht → **Preferences** → **Launch Übersicht when I login**.

---

## Les futures mises à jour

### Mettre à jour l'app

1. Modifiez les fichiers du dossier `abonnements-app` (vous-même, ou demandez-moi).
2. Dans `sw.js`, augmentez le numéro de version : `const VERSION = "v1";` devient `"v2"`, puis `"v3"` à la mise à jour suivante, etc.
3. **GitHub Desktop** : les fichiers modifiés apparaissent à gauche. En bas à gauche, écrivez un résumé (par exemple « Ajout des catégories »), cliquez sur **Commit to main**, puis sur **Push origin** en haut.
   En terminal :
   ```bash
   cd ~/Claude/abonnements-app && git add . && git commit -m "Ajout des catégories" && git push
   ```
4. Attendez 1 à 2 minutes : GitHub Pages republie le site.
5. Sur l'iPhone et le Mac, fermez l'app puis rouvrez-la : elle charge la nouvelle version. Si l'ancienne s'affiche encore, fermez-la et rouvrez-la une seconde fois.
   **Vos données ne bougent pas** : elles sont dans le Gist, pas dans le code.

Vous pouvez suivre l'avancement de la publication dans l'onglet **Actions** du dépôt sur github.com.

### Mettre à jour un widget

- **iPhone** : ouvrez le script dans Scriptable, remplacez son contenu par la nouvelle version, puis remettez votre `GIST_ID` et votre `APP_URL`.
- **Mac (Übersicht)** : remplacez `index.jsx` dans le dossier des widgets, puis remettez votre `GIST_ID`.

### Revenir en arrière

Dans GitHub Desktop, onglet **History** : clic droit sur un commit → **Revert changes in commit**, puis **Push origin**.

---

## Sauvegarde et dépannage

- **Sauvegarde** : Réglages → **Afficher mes données**, puis copiez le texte en lieu sûr. **Importer le texte collé** le restaure. L'historique de toutes les versions du Gist est aussi visible sur https://gist.github.com.
- **« Jeton refusé »** : le jeton a expiré ou a été mal copié. Créez-en un nouveau (étape 2), puis recollez-le dans les Réglages de chaque appareil.
- **Le widget affiche « hors ligne »** : il montre la dernière copie connue et se remet à jour dès que la connexion revient.
- **Deux appareils modifiés en même temps hors ligne** : c'est la dernière modification envoyée qui l'emporte.
