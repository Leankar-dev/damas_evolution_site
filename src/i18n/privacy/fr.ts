import type { PrivacyPolicy } from './types';

export const privacyFr: PrivacyPolicy = {
  title: 'Politique de Confidentialité — Damas Evolution',
  updatedLabel: 'Dernière mise à jour :',
  updatedDate: '5 décembre 2026',
  intro: [
    "Cette Politique de Confidentialité décrit comment l'application **Damas Evolution** (« app », « nous »), développée par **Leankar.dev** (« Développeur »), traite les informations des utilisateurs. Elle s'applique à l'app sur Android et Windows et au site web de Damas Evolution. En utilisant l'app ou le site web, vous acceptez cette politique.",
  ],
  sections: [
    {
      title: '1. Résumé',
      blocks: [
        {
          type: 'paragraph',
          text: "Damas Evolution fonctionne sans inscription et peut se jouer hors ligne. Le Développeur **n'exploite pas de serveurs et ne collecte ni ne reçoit vos données personnelles**. Tout ce que le jeu enregistre lui-même (historique des parties et préférences) reste exclusivement sur votre appareil.",
        },
        {
          type: 'paragraph',
          text: "La version **Android** affiche des publicités (bannière et interstitielle) fournies par **Unity LevelPlay** et par des réseaux publicitaires partenaires, **uniquement si vous acceptez** sur l'écran de consentement. Lorsque des publicités sont affichées, ces fournisseurs peuvent collecter et traiter des données de votre appareil selon leurs propres politiques de confidentialité (section 4). Si vous refusez, le jeu fonctionne normalement, simplement sans publicités.",
        },
        {
          type: 'paragraph',
          text: 'Le site web de Damas Evolution ne collecte pas non plus de données personnelles (voir la section 7).',
        },
      ],
    },
    {
      title: '2. Données que le Développeur NE collecte PAS',
      blocks: [
        {
          type: 'list',
          items: [
            "Nous n'exigeons ni inscription, ni connexion, ni compte utilisateur.",
            'Nous ne collectons ni nom, ni e-mail, ni numéro de téléphone, ni localisation, ni contacts, ni photos, ni fichiers, ni aucune autre donnée personnelle.',
            "Nous n'utilisons aucun service propre d'analyse (analytics) ni de rapport de plantage.",
            "Le Développeur ne reçoit ni ne conserve d'identifiant publicitaire ni d'identifiant de l'appareil. Les fournisseurs de publicités décrits à la section 4 peuvent y accéder, uniquement si vous y consentez.",
            "Nous ne vendons, ne louons ni ne partageons d'informations personnelles avec des tiers.",
          ],
        },
      ],
    },
    {
      title: "3. Données stockées localement sur l'appareil",
      blocks: [
        {
          type: 'paragraph',
          text: "Pour le fonctionnement du jeu, l'app conserve uniquement dans le stockage local de votre appareil :",
        },
        {
          type: 'list',
          items: [
            "**Historique des parties :** mode de jeu (contre l'IA ou multijoueur local), gagnant, nombre total de coups, niveau de difficulté de l'IA et date/heure de la partie. Ces données alimentent l'écran des statistiques.",
            "**Préférences :** niveau de difficulté de l'IA, son activé/désactivé, utilisation du plateau 3D et langue.",
            '**Choix concernant les publicités (Android) :** si vous avez accepté ou refusé les publicités et la version du texte de consentement affiché.',
          ],
        },
        {
          type: 'paragraph',
          text: "Ces données **ne quittent jamais votre appareil** à l'initiative du Développeur et ne lui sont pas accessibles. Sur Android, le système peut inclure ces données dans la sauvegarde automatique de l'appareil vers votre compte Google, selon vos paramètres de sauvegarde ; cette copie est gérée par Google et le Développeur n'y a pas accès.",
        },
      ],
    },
    {
      title: '4. Publicités et services tiers (Android)',
      blocks: [
        {
          type: 'list',
          items: [
            'Les publicités sont intermédiées par **Unity LevelPlay** (Unity Technologies) et affichées par des réseaux publicitaires partenaires, dont **Unity Ads**. Le Développeur ne contrôle pas la collecte effectuée par ces tiers.',
            "Lorsque les publicités sont actives, l'app se connecte à Internet et ces fournisseurs peuvent collecter et traiter des données telles que l'identifiant publicitaire Android et d'autres identifiants de l'appareil et de l'app (par exemple, l'ID d'ensemble d'applications), l'adresse IP et la localisation approximative estimée à partir de celle-ci, des informations sur l'appareil et le système (y compris les boutiques d'applications installées), des données de diagnostic technique du service publicitaire, ainsi que des données sur l'affichage et l'interaction avec les publicités (impressions et clics). Ils utilisent ces données pour diffuser et mesurer les publicités, à des fins d'analyse, pour les protéger contre la fraude et en garantir la sécurité et, si vous y avez consenti, les personnaliser.",
            "Le traitement effectué par ces fournisseurs suit leurs propres politiques. Politique de confidentialité d'Unity (LevelPlay) : https://unity.com/legal/privacy-policy",
            "Les publicités peuvent ouvrir des pages d'annonceurs ou des boutiques d'applications en dehors de l'app.",
          ],
        },
      ],
    },
    {
      title: '5. Consentement et vos choix',
      blocks: [
        {
          type: 'list',
          items: [
            "La première fois que vous ouvrez l'app sur Android, nous affichons un écran demandant votre consentement aux publicités et à l'utilisation des données publicitaires. Nous le demandons à tous les utilisateurs.",
            "**Si vous refusez**, les publicités ne sont pas chargées, le service publicitaire n'est même pas démarré et le jeu fonctionne normalement.",
            "**Si vous acceptez**, les publicités commencent à s'afficher.",
            "Vous pouvez modifier ce choix à tout moment dans **Paramètres > Publicités**. Lorsque vous le désactivez, les publicités cessent immédiatement de s'afficher et le service publicitaire n'est pas démarré aux ouvertures suivantes ; le service déjà démarré dans la session en cours est informé du retrait du consentement et n'est plus utilisé pour afficher des publicités. Le retrait du consentement n'affecte pas le traitement effectué avant celui-ci.",
            'Si le texte de consentement change de manière significative, nous vous le demanderons de nouveau.',
            "Sur Android, vous pouvez aussi réinitialiser ou supprimer l'identifiant publicitaire et limiter la personnalisation des publicités dans les paramètres de l'appareil (généralement dans Paramètres > Confidentialité > Annonces, ou Google > Annonces ; le chemin varie selon le fabricant).",
          ],
        },
      ],
    },
    {
      title: '6. Autorisations et Internet',
      blocks: [
        {
          type: 'paragraph',
          text: "L'app ne demande aucune autorisation sensible d'Android (comme l'appareil photo, le microphone, la localisation, les contacts ou le stockage externe). Sur Android, elle ne déclare que des autorisations courantes, la plupart ajoutées par le SDK publicitaire : l'accès à Internet et à l'état du réseau (INTERNET et ACCESS_NETWORK_STATE), pour afficher les publicités ; l'autorisation d'identifiant publicitaire (AD_ID), qui permet aux fournisseurs de publicités d'accéder à cet identifiant si vous y avez consenti ; les autorisations des services publicitaires d'Android (ACCESS_ADSERVICES_ATTRIBUTION et ACCESS_ADSERVICES_TOPICS), qui permettent à ces fournisseurs d'utiliser les API d'attribution et de sujets de Privacy Sandbox lorsque le système les propose ; et les autorisations d'exécution en arrière-plan (WAKE_LOCK, FOREGROUND_SERVICE et RECEIVE_BOOT_COMPLETED), utilisées par des composants de planification de tâches des bibliothèques incluses dans l'app. Le jeu **ne nécessite pas d'accès à Internet** pour être joué ; Internet n'est utilisé que pour les publicités.",
        },
      ],
    },
    {
      title: '7. Site web',
      blocks: [
        {
          type: 'paragraph',
          text: "Le site web de Damas Evolution est statique. Il n'utilise ni cookies, ni analytics, ni publicité, ni scripts tiers, n'a ni formulaires ni comptes et ne vous demande aucune donnée. Si vous choisissez un thème clair ou sombre, cette préférence est enregistrée uniquement dans le stockage local de votre navigateur et ne nous est jamais envoyée. Si vous nous écrivez par e-mail, nous utilisons votre adresse uniquement pour vous répondre.",
        },
        {
          type: 'paragraph',
          text: "Le site web est servi par un hébergeur tiers, qui peut enregistrer des données techniques d'accès (comme l'adresse IP, la date et l'heure et la page demandée) dans ses journaux de serveur, pour la sécurité et le fonctionnement. Nous n'utilisons pas ces journaux pour identifier les visiteurs ; consultez la politique de l'hébergeur pour en savoir plus.",
        },
      ],
    },
    {
      title: '8. Liens externes',
      blocks: [
        {
          type: 'paragraph',
          text: "L'app et le site web peuvent proposer des liens vers des sites tiers, comme le site web du Développeur ({developerUrl}) et les pages de l'app dans les boutiques d'applications, ouverts dans le navigateur de votre appareil. En y accédant, vous êtes soumis aux politiques de confidentialité de ces sites, sur lesquels nous n'avons aucun contrôle.",
        },
      ],
    },
    {
      title: '9. Enfants',
      blocks: [
        {
          type: 'paragraph',
          text: "L'app est destinée aux personnes de **13 ans ou plus** et ne s'adresse pas aux enfants de moins de 13 ans. Le Développeur ne collecte pas sciemment de données d'enfants de moins de 13 ans et le jeu lui-même ne collecte de données personnelles d'aucun utilisateur. Dans certains pays, l'âge minimum pour consentir est supérieur à 13 ans : si vous n'avez pas encore l'âge de consentir dans votre pays, demandez l'accord d'un parent ou tuteur ou refusez les publicités. Si vous êtes le responsable d'un enfant de moins de 13 ans ayant utilisé l'app, contactez-nous (section 13) ou effacez les données de l'app.",
        },
      ],
    },
    {
      title: '10. Sécurité',
      blocks: [
        {
          type: 'paragraph',
          text: "Les données du jeu restant sur l'appareil, leur sécurité dépend des protections de l'appareil lui-même (verrouillage de l'écran, chiffrement du système, etc.). L'app n'enregistre pas de mots de passe, de jetons ou d'informations sensibles dans les journaux.",
        },
      ],
    },
    {
      title: '11. Vos droits et suppression des données',
      blocks: [
        {
          type: 'paragraph',
          text: "Vous pouvez supprimer toutes les données de l'app à tout moment. Comme le Développeur ne conserve aucune donnée sur des serveurs, il n'y a rien à supprimer de son côté.",
        },
        {
          type: 'list',
          items: [
            "**Android :** effacez le stockage de l'app (Paramètres > Applications > Damas Evolution > Stockage > Effacer les données) ou désinstallez l'application. Si la sauvegarde Google est activée, la copie de sauvegarde des données de l'app peut être gérée ou supprimée dans les paramètres de sauvegarde de votre compte Google.",
            "**Publicités :** retirez votre consentement dans Paramètres > Publicités. Les données collectées par les fournisseurs de publicités (section 4) ne sont pas conservées par le Développeur ; pour demander **l'accès, l'effacement ou l'opposition** concernant ces données, utilisez les canaux de confidentialité d'Unity décrits sur https://unity.com/legal/privacy-policy (et, pour les résidents des États-Unis, aussi sur https://unity.com/legal/do-not-sell-my-personal-information). Si vous avez besoin d'aide pour trouver le bon canal, écrivez à **{email}**. Vous pouvez aussi réinitialiser ou supprimer l'identifiant publicitaire de votre appareil (section 5).",
          ],
        },
      ],
    },
    {
      title: '12. Modifications de cette politique',
      blocks: [
        {
          type: 'paragraph',
          text: 'Nous pouvons mettre à jour cette politique périodiquement. La date de la dernière mise à jour figurera toujours en haut de ce document. Les changements importants seront publiés sur cette même page.',
        },
      ],
    },
    {
      title: '13. Contact',
      blocks: [
        {
          type: 'paragraph',
          text: 'Questions sur cette politique : **{email}** · {developerUrl}',
        },
      ],
    },
  ],
};
