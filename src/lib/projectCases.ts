import type { Locale } from './data';

export type PlateGlyph =
  | 'face-frame'
  | 'checks'
  | 'liveness'
  | 'arcface'
  | 'dataset'
  | 'solvers'
  | 'sse'
  | 'timetable'
  | 'flashcard'
  | 'prefs'
  | 'service'
  | 'overlay'
  | 'browse'
  | 'filter'
  | 'firebase'
  | 'portal'
  | 'dashboard'
  | 'trip-route'
  | 'request'
  | 'chat';

export interface ExplodedPlate {
  label: string;
  sentence: string;
  builtByMe: boolean;
  glyph: PlateGlyph;
}

export interface CaseMetric {
  value: string;
  label: string;
}

export interface ProjectCaseContent {
  problemLine: string;
  plates: ExplodedPlate[];
  metrics: CaseMetric[];
}

export const PROJECT_CASES: Record<Locale, Record<string, ProjectCaseContent>> = {
  en: {
    'bea-kyc': {
      problemLine: 'Verify Algerian biometric IDs remotely without trusting the client device.',
      plates: [
        {
          label: 'Guided Capture & MRZ',
          sentence: 'Android Flutter client scans the ID card, validates ICAO 9303 MRZ check digits, and runs a live-selfie state machine.',
          builtByMe: true,
          glyph: 'face-frame',
        },
        {
          label: 'Challenge & Quality Gate',
          sentence: 'Backend issues a single-use challenge token and rejects blurry or poorly lit frames before inference.',
          builtByMe: false,
          glyph: 'checks',
        },
        {
          label: 'Liveness & Anti-Spoof',
          sentence: 'Randomized active liveness, screen-flash reflection check, and passive anti-spoofing block photo and replay attacks.',
          builtByMe: false,
          glyph: 'liveness',
        },
        {
          label: 'ArcFace 1:1 & 1:N',
          sentence: 'Selfies stay in RAM only; AES-256-GCM encrypted templates run 1:1 matching and 1:N duplicate detection.',
          builtByMe: false,
          glyph: 'arcface',
        },
      ],
      metrics: [
        { value: '2nd', label: 'Place at TechnoCraft 2026' },
        { value: '99.83%', label: 'LFW 10-fold accuracy (team brief)' },
        { value: '11.8 ms', label: 'Mean GPU latency per image' },
      ],
    },
    'exam-scheduler': {
      problemLine: 'Schedule 29 S1 and 26 S2 ENSIA exams across 3 rooms and 10 slots for 780 students with zero conflicts.',
      plates: [
        {
          label: 'ENSIA Dataset',
          sentence: 'Collected local records for 780 students (~22% conflict density) alongside 20 external Toronto and Melbourne benchmarks.',
          builtByMe: true,
          glyph: 'dataset',
        },
        {
          label: 'CSP & GA Solvers',
          sentence: 'Built Constraint Satisfaction (MRV, forward checking) and Genetic Algorithm (PMX, elitism) solvers alongside Greedy and A*.',
          builtByMe: true,
          glyph: 'solvers',
        },
        {
          label: 'FastAPI SSE Backend',
          sentence: 'Implemented the FastAPI backend streaming live solver progress via Server-Sent Events.',
          builtByMe: true,
          glyph: 'sse',
        },
        {
          label: 'Master Schedule',
          sentence: 'Vanilla-JS SPA renders the conflict-free timetable grid and three student-conflict heatmaps.',
          builtByMe: false,
          glyph: 'timetable',
        },
      ],
      metrics: [
        { value: '100%', label: 'Hard-constraint coverage' },
        { value: '780', label: 'ENSIA students modeled' },
        { value: '4', label: 'Solvers benchmarked' },
      ],
    },
    notibac: {
      problemLine: 'Help baccalaureate students memorize history dates through overlays without opening an app.',
      plates: [
        {
          label: 'Flutter Onboarding & Lists',
          sentence: '7-step interactive onboarding with customizable lists, popup position, frequency (5 min–2 h), and Do-Not-Disturb hours.',
          builtByMe: true,
          glyph: 'flashcard',
        },
        {
          label: 'SharedPreferences Bridge',
          sentence: 'Stores decks and schedules in Flutter SharedPreferences so native Android reads them directly.',
          builtByMe: true,
          glyph: 'prefs',
        },
        {
          label: 'Kotlin Foreground Service',
          sentence: 'Native scheduler and foreground service trigger timed cards even when the Flutter engine is closed.',
          builtByMe: true,
          glyph: 'service',
        },
        {
          label: 'WindowManager Overlay',
          sentence: 'Draws interactive flip-card flashcards directly over any running Android app.',
          builtByMe: true,
          glyph: 'overlay',
        },
      ],
      metrics: [
        { value: '7-step', label: 'Interactive onboarding' },
        { value: '3', label: 'Baccalaureate history units' },
        { value: 'MIT', label: 'Open-source APK release' },
      ],
    },
    afrah: {
      problemLine: 'Connect Algerian couples with wedding venues and providers without forcing sign-up first.',
      plates: [
        {
          label: 'Guest-First Browse',
          sentence: 'Immediate venue and provider discovery in Arabic (RTL), English, and French without requiring an account.',
          builtByMe: false,
          glyph: 'browse',
        },
        {
          label: 'Wilaya & Date Filters',
          sentence: 'Filter listings by wilaya, commune, guest capacity, price range, and calendar availability.',
          builtByMe: false,
          glyph: 'filter',
        },
        {
          label: 'Firebase Cloud Stack',
          sentence: 'Backed by Firebase Auth, Cloud Firestore, Firebase Storage galleries, and Provider state management.',
          builtByMe: false,
          glyph: 'firebase',
        },
        {
          label: 'Business Portal',
          sentence: 'Authenticated portal for multi-step listings, map previews, favorites, and one-tap WhatsApp or phone contact.',
          builtByMe: false,
          glyph: 'portal',
        },
      ],
      metrics: [
        { value: '3', label: 'Languages (AR RTL, EN, FR)' },
        { value: '2', label: 'Flows: Guest & Provider' },
        { value: '1-tap', label: 'Phone & WhatsApp contact' },
      ],
    },
    'jibli-m3ak': {
      problemLine: 'Connect buyers in Algeria with international travelers to transport items transparently.',
      plates: [
        {
          label: 'Searchable Dashboard',
          sentence: 'Filterable main dashboard surfacing active traveler routes and buyer item requests.',
          builtByMe: true,
          glyph: 'dashboard',
        },
        {
          label: 'Trip Announcement',
          sentence: 'Structured announcement page for travelers to publish routes, dates, and available space.',
          builtByMe: true,
          glyph: 'trip-route',
        },
        {
          label: 'Item Request Flow',
          sentence: 'Dedicated item-request page paired with validated sign-up and profile completion.',
          builtByMe: true,
          glyph: 'request',
        },
        {
          label: 'Messaging & Dark Mode',
          sentence: 'Direct buyer-traveler messaging, transaction history, and dark mode support.',
          builtByMe: false,
          glyph: 'chat',
        },
      ],
      metrics: [
        { value: '3', label: 'Core pages built by me' },
        { value: '4', label: 'Front-end team size' },
        { value: 'Dark', label: 'Theme & filterable UI' },
      ],
    },
  },
  fr: {
    'bea-kyc': {
      problemLine: 'Vérifier la carte nationale biométrique à distance sans faire confiance au téléphone client.',
      plates: [
        {
          label: 'Capture guidée & MRZ',
          sentence: 'Client Android Flutter avec lecteur MRZ ICAO 9303 et machine à états pour le selfie en direct.',
          builtByMe: true,
          glyph: 'face-frame',
        },
        {
          label: 'Défi & Qualité',
          sentence: 'Jeton à usage unique et contrôle qualité rejetant les images floues ou mal éclairées.',
          builtByMe: false,
          glyph: 'checks',
        },
        {
          label: 'Vivacité & Anti-Spoof',
          sentence: 'Vivacité active aléatoire, réflexion d’écran et ensemble anti-usurpation contre photos et replays.',
          builtByMe: false,
          glyph: 'liveness',
        },
        {
          label: 'ArcFace 1:1 & 1:N',
          sentence: 'Selfies traités en RAM uniquement ; gabarits AES-256-GCM pour appariement 1:1 et doublons 1:N.',
          builtByMe: false,
          glyph: 'arcface',
        },
      ],
      metrics: [
        { value: '2e', label: 'Place à TechnoCraft 2026' },
        { value: '99,83 %', label: 'Précision LFW (dossier équipe)' },
        { value: '11,8 ms', label: 'Latence GPU moyenne / image' },
      ],
    },
    'exam-scheduler': {
      problemLine: 'Planifier 29 examens S1 et 26 S2 à l’ENSIA sur 3 salles et 10 créneaux pour 780 étudiants sans conflit.',
      plates: [
        {
          label: 'Jeu de données ENSIA',
          sentence: 'Collecte des données locales (780 étudiants, ~22 % de conflits) et 20 benchmarks externes.',
          builtByMe: true,
          glyph: 'dataset',
        },
        {
          label: 'Solveurs CSP & AG',
          sentence: 'Implémentation CSP (MRV, forward checking) et Algorithme Génétique (PMX, élitisme) avec Glouton et A*.',
          builtByMe: true,
          glyph: 'solvers',
        },
        {
          label: 'Backend FastAPI SSE',
          sentence: 'Backend FastAPI diffusant l’avancement des solveurs en temps réel via Server-Sent Events.',
          builtByMe: true,
          glyph: 'sse',
        },
        {
          label: 'Emploi du temps',
          sentence: 'Application JS affichant la grille sans conflit et trois cartes de chaleur des conflits.',
          builtByMe: false,
          glyph: 'timetable',
        },
      ],
      metrics: [
        { value: '100 %', label: 'Couverture sans conflit strict' },
        { value: '780', label: 'Étudiants ENSIA modélisés' },
        { value: '4', label: 'Solveurs comparés' },
      ],
    },
    notibac: {
      problemLine: 'Aider les lycéens à mémoriser les dates d’histoire par superposition sans ouvrir l’application.',
      plates: [
        {
          label: 'Accueil Flutter & Listes',
          sentence: 'Accueil en 7 étapes avec listes personnalisables, fréquence (5 min–2 h) et plage Ne pas déranger.',
          builtByMe: true,
          glyph: 'flashcard',
        },
        {
          label: 'Pont SharedPreferences',
          sentence: 'Stocke cartes et réglages dans SharedPreferences pour une lecture directe côté Android.',
          builtByMe: true,
          glyph: 'prefs',
        },
        {
          label: 'Service Kotlin natif',
          sentence: 'Planificateur au premier plan déclenchant les cartes même quand le moteur Flutter est fermé.',
          builtByMe: true,
          glyph: 'service',
        },
        {
          label: 'Superposition système',
          sentence: 'Affiche des cartes mémoire recto-verso interactives par-dessus toute application Android.',
          builtByMe: true,
          glyph: 'overlay',
        },
      ],
      metrics: [
        { value: '7 étapes', label: 'Accueil interactif' },
        { value: '3', label: 'Unités d’histoire incluses' },
        { value: 'MIT', label: 'APK open-source sur GitHub' },
      ],
    },
    afrah: {
      problemLine: 'Mettre en relation couples et prestataires de mariage en Algérie sans inscription préalable.',
      plates: [
        {
          label: 'Navigation libre',
          sentence: 'Découverte immédiate des salles et prestataires en arabe (RTL), anglais et français.',
          builtByMe: false,
          glyph: 'browse',
        },
        {
          label: 'Filtres wilaya & date',
          sentence: 'Filtrage par wilaya, commune, capacité, budget et calendrier de disponibilité.',
          builtByMe: false,
          glyph: 'filter',
        },
        {
          label: 'Stack Firebase',
          sentence: 'Propulsé par Firebase Auth, Cloud Firestore, Firebase Storage et Provider.',
          builtByMe: false,
          glyph: 'firebase',
        },
        {
          label: 'Portail professionnel',
          sentence: 'Portail authentifié pour annonces multi-étapes, cartes et contact WhatsApp/téléphone.',
          builtByMe: false,
          glyph: 'portal',
        },
      ],
      metrics: [
        { value: '3', label: 'Langues (AR RTL, EN, FR)' },
        { value: '2', label: 'Parcours : Invité & Pro' },
        { value: '1 clic', label: 'Contact téléphone & WhatsApp' },
      ],
    },
    'jibli-m3ak': {
      problemLine: 'Relier acheteurs en Algérie et voyageurs internationaux pour transporter des articles.',
      plates: [
        {
          label: 'Tableau de bord',
          sentence: 'Tableau de bord filtrable et interrogeable des trajets et demandes d’articles.',
          builtByMe: true,
          glyph: 'dashboard',
        },
        {
          label: 'Annonce de trajet',
          sentence: 'Page dédiée permettant aux voyageurs de publier itinéraires, dates et capacité.',
          builtByMe: true,
          glyph: 'trip-route',
        },
        {
          label: 'Demande d’article',
          sentence: 'Parcours de demande d’article relié à l’inscription validée et au profil.',
          builtByMe: true,
          glyph: 'request',
        },
        {
          label: 'Messagerie & Sombre',
          sentence: 'Messagerie directe, historique des transactions et mode sombre.',
          builtByMe: false,
          glyph: 'chat',
        },
      ],
      metrics: [
        { value: '3', label: 'Pages clés réalisées' },
        { value: '4', label: 'Équipe front-end' },
        { value: 'Sombre', label: 'Mode sombre & filtres' },
      ],
    },
  },
};
