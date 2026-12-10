# GlobalSound — Hugging Face

## Hébergement
Déposez le contenu de ce dossier sur Netlify. Aucune compilation n'est nécessaire.

## Dataset partagé
Les morceaux sont lus directement dans `Juoguessr/Global_Sounds`, fichier `tracks.jsonl`. Le relais de publication existant confirme ce même dataset dans sa réponse de lecture. Aucune chanson n'est stockée dans une base Cloud ou dans le navigateur. Les préférences de langue et de globe restent locales.

Le relais est hébergé séparément et garde le token Hugging Face privé. Le ZIP ne remplace pas cet hébergement. Ne mettez jamais de token privé dans `config.js`. Le navigateur contacte encore ce relais pour publier et récupérer certaines métadonnées ; aucune table Cloud n'est utilisée par cette édition.

## Morceaux à supprimer
Deux morceaux étaient présents lors du contrôle. Ils n'ont pas été supprimés : le relais annonce uniquement GET et POST, et aucun accès privé Hugging Face n'est disponible ici. Le propriétaire peut vider `tracks.jsonl` dans Hugging Face pour retirer les deux morceaux. Ne supprimez pas le dataset ni sa configuration. Aucun nouveau morceau de test n'a été publié, pour éviter d'en ajouter sans pouvoir le supprimer ensuite.

## Lecture et cartes
- YouTube Music / YouTube : lecteur officiel intégré, soumis aux restrictions des vidéos et du navigateur. Aucun MP3 n'est extrait.
- ytify : formats conservés de l'édition précédente ; un vrai lien court n'a pas été testé, son intégration n'est pas garantie.
- Autres plateformes : lecteurs et liens existants conservés.
- Fichiers audio : publication via le relais, pour des fichiers dont le contributeur possède les droits ; non retestée ici.
- FR / EN ; ajout sans sélection sur le globe avec choix du pays dans la fiche.
- Natural Earth pour les États ; GeoEPR 2021 pour 798 territoires de peuples minoritaires.

## Vérifications
Lecture des deux morceaux depuis Hugging Face, formulaire anglais, choix du pays sans clic sur le globe, et affichage de 798 polygones GeoEPR vérifiés dans l'application. Les tests vérifient le dataset exact, les erreurs de lecture et le rejet d'une réponse de publication mentionnant un autre dataset.
