import type { Locale } from './data';

export interface PipelineStep {
  label: string;
  detail: string;
}

export interface CaseMetric {
  value: string;
  label: string;
}

export interface ProjectCaseContent {
  role: string;
  problem: string[];
  myPart: string[];
  pipeline: PipelineStep[];
  metrics: CaseMetric[];
  results: string[];
}

export const PROJECT_CASES: Record<Locale, Record<string, ProjectCaseContent>> = {
  en: {
    'bea-kyc': {
      role: 'Team of 4 · Android & AI Biometric Pipeline',
      problem: [
        'Remote banking onboarding against the Algerian biometric ID card without trusting the client device.',
        'Preventing presentation attacks (photos, screens, replays) and duplicate accounts.',
        'Keeping sensitive selfie frames out of persistent storage.',
      ],
      myPart: [
        'Zero-trust Android client in Flutter & Google ML Kit with guided capture and live AI X-Ray view.',
        'ID-card scanner with ICAO 9303 MRZ check-digit validation and anti-tampering checks.',
        'Backend integration with the 7-stage CUDA FastAPI biometric pipeline.',
      ],
      pipeline: [
        { label: 'Flutter + ML Kit', detail: 'Guided capture assistant, ICAO 9303 MRZ check-digit parser, and live-selfie state machine.' },
        { label: 'Quality & Challenge', detail: 'Single-use challenge token, blur/lighting quality gate, and randomized active liveness.' },
        { label: 'Liveness & Anti-Spoof', detail: 'Screen-flash reflection test, passive anti-spoofing ensemble, and same-session consistency.' },
        { label: 'ArcFace 1:1 / 1:N', detail: 'RAM-only selfie processing, AES-256-GCM face templates, 1:1 match + 1:N duplicate check.' },
      ],
      metrics: [
        { value: '2nd', label: 'Place at TechnoCraft 2026' },
        { value: '99.83%', label: 'LFW 10-fold accuracy (team brief)' },
        { value: '11.8 ms', label: 'Mean GPU latency per image' },
      ],
      results: [
        '0.30% EER and 0.00% false acceptance at 0.45 cosine threshold (team brief metrics).',
        'Supports Arabic (RTL), French, and English interfaces.',
      ],
    },
    'exam-scheduler': {
      role: 'Team of 6 · CSP & GA Solvers, Dataset, FastAPI Backend',
      problem: [
        'Scheduling 29 Semester 1 and 26 Semester 2 ENSIA exams across 3 rooms and 10 timeslots for 780 students.',
        'Avoiding hard student conflicts (~22% conflict density) while balancing daily exam load.',
        'Comparing four distinct AI search paradigms under one fair benchmark.',
      ],
      myPart: [
        'Implemented the CSP (MRV & forward checking) and Genetic Algorithm (PMX, elitism, tournament) solvers.',
        'Collected and structured the local ENSIA dataset (780 students) plus 20 external benchmarks.',
        'Built the FastAPI backend streaming live progress over Server-Sent Events (SSE).',
      ],
      pipeline: [
        { label: 'ENSIA Dataset (780)', detail: '780 students, 29 S1 & 26 S2 exams, 3 rooms, 10 slots + 20 external benchmarks.' },
        { label: '4 AI Solvers', detail: 'Greedy constructive, CSP (MRV + forward checking), A* search, and Genetic Algorithm.' },
        { label: 'FastAPI SSE', detail: 'Real-time progress streaming to the vanilla-JS single-page web app.' },
        { label: 'Master Schedule', detail: 'Interactive timetable grid with three student-conflict heatmaps.' },
      ],
      metrics: [
        { value: '100%', label: 'Hard-constraint coverage' },
        { value: '780', label: 'ENSIA students modeled' },
        { value: '4', label: 'Solvers benchmarked' },
      ],
      results: [
        'Zero hard-constraint violations across both semesters for all four solvers.',
        'Greedy was fastest; CSP and GA converged to near-identical fitness.',
      ],
    },
    notibac: {
      role: 'Solo · Flutter & Native Kotlin Android',
      problem: [
        'Baccalaureate students struggle to memorize dense history dates alongside daily phone use.',
        'Standard flashcard apps require opening the app manually every time.',
        'Popups must still fire reliably even when the Flutter engine is closed.',
      ],
      myPart: [
        'Designed and built the complete Flutter app with 7-step onboarding and customizable lists.',
        'Wrote the native Kotlin WindowManager system overlay and foreground scheduler service.',
        'Read Flutter SharedPreferences directly from Kotlin so background overlays work independently.',
      ],
      pipeline: [
        { label: 'Flutter UI', detail: '7-step interactive onboarding, custom decks, frequency (5 min–2 h), and DND hours.' },
        { label: 'SharedPreferences', detail: 'Stores user decks, screen position, and schedule read directly by Android.' },
        { label: 'Kotlin Service', detail: 'Foreground scheduler running independently of the Flutter engine.' },
        { label: 'System Overlay', detail: 'WindowManager interactive flip-card flashcard drawn over any Android app.' },
      ],
      metrics: [
        { value: '7-step', label: 'Interactive onboarding' },
        { value: '3', label: 'Baccalaureate history units' },
        { value: 'MIT', label: 'Open-source APK release' },
      ],
      results: [
        'Interactive flip-card overlays appear over any Android app at configurable intervals.',
        'Published open-source under MIT license with downloadable APK on GitHub Releases.',
      ],
    },
    afrah: {
      role: 'Team of 4 · Flutter, Provider & Firebase',
      problem: [
        'Couples in Algeria lack a unified way to browse wedding venues and providers by wilaya and capacity.',
        'Forcing sign-up before browsing drops user engagement early.',
        'Providers need a structured way to manage galleries and date availability.',
      ],
      myPart: [
        'Built modular Flutter shell navigation and Provider state management.',
        'Implemented multi-filter search (wilaya, commune, capacity, price, date) and guest-first browsing.',
        'Connected Firebase Auth, Cloud Firestore, Storage, and easy_localization (AR/EN/FR).',
      ],
      pipeline: [
        { label: 'Guest Browse', detail: 'Immediate discovery in Arabic (RTL), English, or French without mandatory login.' },
        { label: 'Wilaya & Date Filter', detail: 'Filter by wilaya, commune, guest capacity, price range, and calendar availability.' },
        { label: 'Firebase Auth & DB', detail: 'Cloud Firestore listings, Firebase Storage galleries, and role-based provider auth.' },
        { label: 'Provider Portal', detail: 'Multi-step listing management with map previews, favorites, and WhatsApp/phone contact.' },
      ],
      metrics: [
        { value: '3', label: 'Languages (AR RTL, EN, FR)' },
        { value: '2', label: 'Flows: Guest & Provider' },
        { value: '1-tap', label: 'Phone & WhatsApp contact' },
      ],
      results: [
        'Delivered full guest marketplace plus authenticated business portal for ENSIA Mobile Dev.',
        'Supports seamless RTL Arabic layout alongside French and English.',
      ],
    },
    'jibli-m3ak': {
      role: 'Front-end Team of 4 · Dashboard & Core Pages',
      problem: [
        'Connecting buyers in Algeria with international travelers to transport items transparently.',
        'Users need fast filtering across trip announcements and item requests.',
        'Consistent responsive UX with messaging and transaction visibility.',
      ],
      myPart: [
        'Built the searchable and filterable main dashboard.',
        'Implemented the trip-announcement and item-request pages.',
        'Integrated responsive styling and dark mode across core user flows.',
      ],
      pipeline: [
        { label: 'Dashboard', detail: 'Searchable and filterable overview of active trips and item requests.' },
        { label: 'Announce Trip', detail: 'Structured form for travelers to publish routes, dates, and luggage capacity.' },
        { label: 'Request Item', detail: 'Buyer item-request flow paired with validated sign-up and profile completion.' },
        { label: 'Messaging', detail: 'Direct coordination, transaction history, and dark mode support.' },
      ],
      metrics: [
        { value: '3', label: 'Core pages built' },
        { value: '4', label: 'Front-end team size' },
        { value: 'Dark', label: 'Theme & filterable UI' },
      ],
      results: [
        'Delivered validated auth, profile completion, dashboard, announcements, and messaging UI.',
        'Unified traveler-buyer matching flow with clean filtering and dark mode.',
      ],
    },
  },
  fr: {
    'bea-kyc': {
      role: 'Équipe de 4 · Client Android & Pipeline Biométrique IA',
      problem: [
        'Entrée en relation bancaire à distance avec la carte nationale biométrique sans faire confiance au client.',
        'Bloquer les attaques par présentation (photos, écrans, replays) et les comptes en double.',
        'Ne jamais persister les selfies bruts sur le disque.',
      ],
      myPart: [
        'Client Android « zero-trust » en Flutter & Google ML Kit avec guidage et vue AI X-Ray.',
        'Lecteur de carte d’identité avec validation MRZ ICAO 9303 et détection de falsification.',
        'Intégration du backend FastAPI CUDA en 7 étapes à court-circuit.',
      ],
      pipeline: [
        { label: 'Flutter + ML Kit', detail: 'Capture guidée, analyseur MRZ ICAO 9303 et machine à états pour le selfie.' },
        { label: 'Qualité & Défi', detail: 'Jeton à usage unique, contrôle qualité et vivacité active aléatoire.' },
        { label: 'Vivacité & Anti-Spoof', detail: 'Réflexion d’écran, ensemble anti-usurpation passif et cohérence de session.' },
        { label: 'ArcFace 1:1 / 1:N', detail: 'Traitement RAM uniquement, gabarits AES-256-GCM, appariement 1:1 et doublons 1:N.' },
      ],
      metrics: [
        { value: '2e', label: 'Place à TechnoCraft 2026' },
        { value: '99,83 %', label: 'Précision LFW (dossier équipe)' },
        { value: '11,8 ms', label: 'Latence GPU moyenne / image' },
      ],
      results: [
        'EER 0,30 % et 0,00 % de fausse acceptation au seuil cosinus 0,45 (métriques équipe).',
        'Interface complète en arabe (RTL), français et anglais.',
      ],
    },
    'exam-scheduler': {
      role: 'Équipe de 6 · Solveurs CSP & AG, Jeu de données, FastAPI',
      problem: [
        'Planifier 29 examens (S1) et 26 (S2) à l’ENSIA sur 3 salles et 10 créneaux pour 780 étudiants.',
        'Éviter tout conflit étudiant (~22 % de densité de conflits) en équilibrant la charge journalière.',
        'Comparer quatre paradigmes de recherche IA dans un même banc d’essai.',
      ],
      myPart: [
        'Développement des solveurs CSP (MRV & forward checking) et Algorithme Génétique (PMX, élitisme).',
        'Collecte du jeu de données ENSIA (780 étudiants) et intégration de 20 benchmarks externes.',
        'Backend FastAPI diffusant l’avancement en temps réel via Server-Sent Events (SSE).',
      ],
      pipeline: [
        { label: 'Jeu de données (780)', detail: '780 étudiants, 29 examens S1 & 26 S2, 3 salles, 10 créneaux + 20 benchmarks.' },
        { label: '4 solveurs IA', detail: 'Glouton constructif, CSP (MRV + forward checking), A* et Algorithme Génétique.' },
        { label: 'FastAPI SSE', detail: 'Diffusion temps réel vers l’application web en JavaScript natif.' },
        { label: 'Emploi du temps', detail: 'Grille maîtresse interactive et trois cartes de chaleur des conflits.' },
      ],
      metrics: [
        { value: '100 %', label: 'Couverture sans conflit strict' },
        { value: '780', label: 'Étudiants ENSIA modélisés' },
        { value: '4', label: 'Solveurs comparés' },
      ],
      results: [
        'Zéro violation de contrainte stricte sur les deux semestres pour les quatre solveurs.',
        'Glouton le plus rapide ; CSP et AG ont convergé vers une qualité quasi identique.',
      ],
    },
    notibac: {
      role: 'Solo · Flutter & Kotlin Android natif',
      problem: [
        'Mémoriser les dates d’histoire du baccalauréat au fil de l’utilisation quotidienne du téléphone.',
        'Les applications classiques imposent d’ouvrir l’application manuellement.',
        'Afficher les rappels même lorsque le moteur Flutter est arrêté.',
      ],
      myPart: [
        'Conception complète de l’app Flutter avec accueil en 7 étapes et listes personnalisables.',
        'Couche native Kotlin avec WindowManager en superposition système et service au premier plan.',
        'Lecture directe des SharedPreferences Flutter depuis Kotlin.',
      ],
      pipeline: [
        { label: 'Interface Flutter', detail: 'Accueil en 7 étapes, listes personnalisées, fréquence (5 min–2 h) et Ne pas déranger.' },
        { label: 'SharedPreferences', detail: 'Stockage des cartes, position et planning lu directement par Android.' },
        { label: 'Service Kotlin', detail: 'Planificateur au premier plan indépendant du moteur Flutter.' },
        { label: 'Superposition système', detail: 'Carte mémoire recto-verso affichée par-dessus toute application Android.' },
      ],
      metrics: [
        { value: '7 étapes', label: 'Accueil interactif' },
        { value: '3', label: 'Unités d’histoire incluses' },
        { value: 'MIT', label: 'APK open-source sur GitHub' },
      ],
      results: [
        'Cartes mémoire interactives affichées par-dessus n’importe quelle application Android.',
        'Publié sous licence MIT avec APK téléchargeable sur GitHub Releases.',
      ],
    },
    afrah: {
      role: 'Équipe de 4 · Flutter, Provider & Firebase',
      problem: [
        'Absence d’annuaire unifié en Algérie pour filtrer salles et prestataires de mariage par wilaya.',
        'L’inscription obligatoire avant navigation freine la découverte.',
        'Les prestataires ont besoin d’un portail pour gérer galeries et disponibilités.',
      ],
      myPart: [
        'Navigation modulaire par shell Flutter et gestion d’état avec Provider.',
        'Filtrage multicritère (wilaya, commune, capacité, budget, date) et accès libre sans compte.',
        'Intégration Firebase Auth, Cloud Firestore, Storage et easy_localization (AR/EN/FR).',
      ],
      pipeline: [
        { label: 'Navigation libre', detail: 'Découverte immédiate sans compte en arabe (RTL), anglais et français.' },
        { label: 'Filtres wilaya/date', detail: 'Filtrage par wilaya, commune, capacité, budget et calendrier.' },
        { label: 'Firebase Auth & DB', detail: 'Annonces Cloud Firestore, galeries Firebase Storage et authentification.' },
        { label: 'Portail pro', detail: 'Gestion multi-étapes des annonces, cartes, favoris et contact WhatsApp/téléphone.' },
      ],
      metrics: [
        { value: '3', label: 'Langues (AR RTL, EN, FR)' },
        { value: '2', label: 'Parcours : Invité & Pro' },
        { value: '1 clic', label: 'Contact téléphone & WhatsApp' },
      ],
      results: [
        'Place de marché complète livrée pour le module Développement Mobile à l’ENSIA.',
        'Prise en charge native de l’arabe RTL avec français et anglais.',
      ],
    },
    'jibli-m3ak': {
      role: 'Équipe Front-end de 4 · Tableau de bord & Pages clés',
      problem: [
        'Mettre en relation acheteurs en Algérie et voyageurs à l’international de façon transparente.',
        'Permettre une recherche rapide entre trajets disponibles et demandes d’articles.',
        'Offrir une interface réactive avec messagerie et suivi des transactions.',
      ],
      myPart: [
        'Développement du tableau de bord principal avec recherche et filtres.',
        'Réalisation des pages d’annonce de trajet et de demande d’article.',
        'Intégration du design responsive et du mode sombre sur les parcours clés.',
      ],
      pipeline: [
        { label: 'Tableau de bord', detail: 'Vue filtrable et interrogeable des trajets et demandes d’articles.' },
        { label: 'Annoncer un trajet', detail: 'Formulaire structuré pour publier itinéraire, dates et capacité.' },
        { label: 'Demander un article', detail: 'Parcours acheteur relié à l’inscription validée et au profil.' },
        { label: 'Messagerie', detail: 'Coordination directe, historique des transactions et mode sombre.' },
      ],
      metrics: [
        { value: '3', label: 'Pages principales livrées' },
        { value: '4', label: 'Équipe front-end' },
        { value: 'Sombre', label: 'Mode sombre & filtres' },
      ],
      results: [
        'Livraison de l’interface complète : authentification, tableau de bord, annonces et messagerie.',
        'Parcours unifié voyageur-acheteur avec filtrage rapide et mode sombre.',
      ],
    },
  },
};
