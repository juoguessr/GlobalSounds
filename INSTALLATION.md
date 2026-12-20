# GlobalSound — GitHub Pages + Lovable

Cette archive est différente des ZIP Netlify : le dossier `site` contient **les pages déjà compilées**, prêtes à publier, sans installation, sans terminal, sans Netlify et sans clé Hugging Face.

## Ce qui reste où

GitHub Pages sert la page, le globe et le lecteur YouTube. Cette page appelle la partie serveur de **ce projet Lovable**, qui lit le dataset privé, contrôle les doublons, lit les albums/playlists YouTube Music, cherche les vidéos et écrit les titres communautaires dans `global_sounds/community/added.jsonl` sur `Juoguessr/Global_Sounds`. Les chansons trouvées par recherche restent dans `community/found.jsonl`. Le catalogue original n'est pas remplacé.

La clé `HF_TOKEN` reste uniquement dans les secrets du projet Lovable. Le dataset peut rester privé. Le site Lovable doit rester publié et disponible pour que le site GitHub fonctionne. Aucun Netlify n'est nécessaire.

Les playlists personnelles et les likes restent dans le navigateur, avec export/import. Ils ne sont pas écrits dans Hugging Face. Les listes enregistrées sur l'ancien site ne passent pas automatiquement au nouveau : les exporter depuis l'ancien site puis les importer sur le nouveau. « Ajouter un album ou une playlist » est une autre fonction : elle ajoute les chansons de YouTube Music au catalogue partagé.

## 1. Décompresser le ZIP

Téléchargez puis décompressez cette archive. Ouvrez le dossier `site`. Il contient `index.html`, un dossier `assets`, `languages.geojson`, deux icônes et un fichier vide `.nojekyll`.

Ne déposez pas le ZIP lui-même dans GitHub. Ne déposez pas le dossier `site` tout entier comme un sous-dossier : **son contenu doit être à la racine du dépôt**. Cette archive ne contient pas les sources de développement : vous n'avez pas besoin de les compiler.

## 2. Créer un dépôt GitHub pour ces pages

Sur GitHub, cliquez sur **+ → New repository**. Choisissez par exemple `globalsound-site`, cochez **Public**, puis **Create repository**. Un dépôt public convient à l'offre gratuite de GitHub Pages : les fichiers ne contiennent aucune clé.

Utilisez un nouveau dépôt pour ne pas mélanger les anciennes sources Netlify et ces pages compilées. Vous pouvez conserver votre ancien dépôt.

Dans le dépôt, choisissez **uploading an existing file** ou **Add file → Upload files**. Sélectionnez **le contenu du dossier `site`**, avec le dossier `assets`. Cliquez sur **Commit changes**, sur la branche `main`.

Contrôle : sur la page du dépôt, vous devez voir `index.html` directement, à côté de `assets` et `languages.geojson`, pas seulement un dossier `site`.

Si `.nojekyll` est invisible ou n'a pas été envoyé, cliquez sur **Add file → Create new file**, nommez le fichier `.nojekyll`, mettez une ligne vide (ou un simple commentaire) et cliquez sur **Commit changes**. Son contenu n'a pas d'importance, sa présence oui.

## 3. Activer GitHub Pages

Dans le dépôt, ouvrez **Settings → Pages** (les réglages du dépôt, pas ceux de votre compte).

Dans **Build and deployment** :
- **Source** : `Deploy from a branch`.
- **Branch** : `main`.
- **Folder** : `/ (root)`.
- Cliquez sur **Save**.

GitHub prépare le site. La page **Settings → Pages** indiquera son adresse avec **Visit site**. En cas d'échec, l'onglet **Actions** montre le déploiement et son erreur.

L'adresse sera généralement `https://VOTRE-PSEUDO.github.io/globalsound-site/`. Le nom de dépôt est libre : les pages utilisent des adresses relatives et s'adaptent au dossier de votre dépôt.

Le catalogue ne se chargera pas encore si la partie Lovable n'est pas publiée ou si votre adresse GitHub n'est pas autorisée : c'est l'étape suivante.

## 4. Autoriser votre site dans Lovable et garder la clé ici

Retournez dans **ce projet Lovable**. Ouvrez **Project Settings → Secrets**.

- `HF_TOKEN` : votre jeton Hugging Face complet, autorisé à lire et écrire dans `Juoguessr/Global_Sounds`. Il est déjà utilisé ici si le catalogue fonctionne dans l'aperçu ; ne le remplacez pas sans raison. Ne le mettez jamais dans GitHub, le ZIP, le chat ou une variable `VITE_...`.
- Ajoutez `GS_ALLOWED_ORIGINS`. Sa valeur est **le début de l'adresse de votre site, sans le nom du dépôt ni barre finale**. Par exemple, pour `https://juoguessr.github.io/globalsound-site/`, mettre `https://juoguessr.github.io`. Il s'agit d'une adresse publique, pas d'un mot de passe.

Si vous utilisez ensuite un domaine personnalisé, ajoutez aussi son adresse complète avec `https://`, sans chemin, en séparant les adresses par une virgule. Exemple : `https://juoguessr.github.io,https://globalsounds.juogeo.com`.

La liste limite les sites autorisés par le navigateur. Les ajouts restent communautaires et sans compte, comme avant : ce n'est pas une authentification des visiteurs. Les entrées sont contrôlées côté Lovable et la clé en écriture n'est jamais transmise aux visiteurs.

## 5. Publier la partie Lovable

Dans Lovable, cliquez sur **Publish**, en haut à droite (sur téléphone, en bas à droite en mode Preview), puis confirmez la publication. Pour une nouvelle version, cliquez sur **Publish changes**. Choisissez un site public si le dialogue demande une visibilité.

Cette publication est nécessaire même si vous utilisez seulement GitHub pour montrer le site : elle met en ligne les opérations que GitHub Pages appelle. L'aperçu Lovable seul ne suffit pas. Vous n'avez pas besoin d'utiliser l'adresse Lovable comme adresse principale pour vos visiteurs.

Les pages de cette archive utilisent l'adresse stable de ce projet :

`https://project--b9492ffa-333d-4e26-8150-25c62d4b555f.lovable.app`

Ne renommez pas ce lien dans les fichiers. Gardez ce projet ; une copie dans un autre projet aurait une autre adresse et demanderait une nouvelle compilation des pages.

Si vous changez un secret après la publication, republiez : l'aperçu voit le nouveau secret immédiatement, le site publié le voit à la publication suivante.

## 6. Premier contrôle : le catalogue

Après la publication Lovable, ouvrez :

`https://project--b9492ffa-333d-4e26-8150-25c62d4b555f.lovable.app/api/public/gs/status`

La bonne réponse est `{"status":"ok"}`.

- `no-key` : `HF_TOKEN` absent ou vide sur la version publiée. Vérifiez le nom, ajoutez le jeton dans Lovable et republiez.
- `key-refused` : jeton refusé, incomplet, expiré ou révoqué. Remplacez-le par un jeton valide dans Lovable puis republiez.
- `no-access` : la clé n'accède pas au dataset. Vérifiez le droit de lecture et d'écriture sur `Juoguessr/Global_Sounds` puis republiez.
- `unreachable` : Hugging Face ne répond pas, ou une erreur réseau se produit. Réessayez.
- Page introuvable, connexion Lovable demandée ou autre réponse : vérifiez la publication de ce projet et son accès public.

Ensuite, ouvrez le site depuis **GitHub → Settings → Pages → Visit site**. Le globe et le compteur d'environ 12,4 millions de chansons doivent apparaître. Si le lien de contrôle répond `ok` mais que le site GitHub ne charge pas, vérifiez que `GS_ALLOWED_ORIGINS` correspond exactement au début de l'adresse du site et que vous avez republié Lovable après sa modification.

## 7. Essayer les fonctions

1. Sélectionnez un pays puis lancez une chanson. Essayez aussi les langues et les genres. YouTube peut refuser une vidéo, demander une connexion ou bloquer la lecture automatique : cliquez sur le lecteur si nécessaire ; cela ne signifie pas que le catalogue est inaccessible.
2. Créez une playlist personnelle dans « Mes listes », puis exportez/importez-la : elle reste dans votre navigateur.
3. Dans « Ajouter », collez un lien YouTube Music d'album ou de playlist. Cliquez sur « Vérifier ». Les titres doivent apparaître ; les doublons sont signalés.
4. Choisissez le pays et l'année, cochez au moins un titre absent du catalogue, puis « Ajouter les titres cochés ».
5. Le titre doit être marqué « ajouté ». Vérifiez dans Hugging Face, dataset `Juoguessr/Global_Sounds`, fichier `global_sounds/community/added.jsonl`, que la ligne existe. Recoller le même album doit retrouver les doublons.

La lecture et l'ajout sont deux droits différents. `status: ok` confirme la lecture, pas à lui seul le droit d'écriture. Si les titres apparaissent mais leur ajout échoue, vérifiez que `HF_TOKEN` est autorisé **en écriture**, pas seulement en lecture, puis republiez Lovable.

## Mises à jour

- Modification des opérations protégées ou d'un secret : publier les changements sur Lovable.
- Modification visible de la page : demander un nouveau ZIP GitHub Pages, remplacer les fichiers du dépôt (en gardant `index.html` et `assets` au bon niveau) et faire **Commit changes**. GitHub Pages publie la nouvelle version automatiquement.
- Ajout de chansons : aucune nouvelle publication nécessaire. Les chansons sont écrites dans Hugging Face, pas dans GitHub.

## Vérifications et limites de cette livraison

Les pages statiques ont été testées localement dans un sous-dossier comme celui d'un dépôt GitHub : catalogue privé chargé par Lovable, proposition d'une chanson, fichiers de langues locaux. Le ZIP définitif a aussi été essayé sur téléphone et ordinateur en reliant son adresse Lovable à l’aperçu des mêmes opérations : catalogue affiché, chanson existante reconnue et nouvel ajout du même titre refusé comme doublon. Aucun nouveau titre factice n’a été écrit. Les opérations externes utilisent les mêmes validations et la même logique que le site Lovable. Les tests du projet passent. L'archive ne contient ni clé ni partie serveur à installer sur GitHub.

La publication Lovable, la publication de votre dépôt GitHub et l'essai d'ajout depuis votre adresse GitHub restent à faire. Il n'est donc pas encore possible d'affirmer que votre installation réelle fonctionne de bout en bout. YouTube ne garantit pas l'écoute en arrière-plan ou écran éteint. La partie Lovable continue de consommer ses ressources de fonctionnement ; cet hébergement n'est pas remplacé par GitHub Pages.

Documentation :
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository
