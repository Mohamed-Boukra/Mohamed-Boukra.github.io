import type { Locale } from './data';

export interface SimpleProjectDetail {
  oneSentence: string;
  paragraph: string;
}

export const PROJECT_DETAILS: Record<Locale, Record<string, SimpleProjectDetail>> = {
  en: {
    'bea-kyc': {
      oneSentence: 'Zero-trust mobile KYC and biometric onboarding against the Algerian national ID card.',
      paragraph:
        'Built in a team of four at TechnoCraft 2026 (2nd place). I developed the Flutter & Google ML Kit Android capture assistant, ICAO 9303 MRZ scanner with check-digit validation, live-selfie state machine, and integration with the 7-stage CUDA FastAPI biometric pipeline.',
    },
    'exam-scheduler': {
      oneSentence: 'University exam timetable generator and four-solver AI benchmark for ENSIA.',
      paragraph:
        'Course project in a team of six using real records for 780 ENSIA students across 29 Semester 1 and 26 Semester 2 exams. I built the CSP (MRV, forward checking) and Genetic Algorithm solvers, collected the dataset, and implemented the FastAPI SSE backend.',
    },
    notibac: {
      oneSentence: 'Android flashcard overlay app for memorizing Algerian Baccalaureate history dates.',
      paragraph:
        'Solo open-source Flutter and native Kotlin project (MIT license, APK on GitHub Releases). I built the 7-step onboarding and custom deck editor, plus a Kotlin WindowManager overlay and foreground scheduler that reads Flutter SharedPreferences directly even when the Flutter engine is stopped.',
    },
    afrah: {
      oneSentence: 'Cross-platform wedding venue and service provider marketplace for Algeria.',
      paragraph:
        'ENSIA Mobile Development course project in a team of four. Built with Flutter, Provider, easy_localization (Arabic RTL, French, English), and Firebase Auth, Firestore, and Storage—supporting guest-first browsing by wilaya and capacity alongside an authenticated business portal.',
    },
    'jibli-m3ak': {
      oneSentence: 'Platform connecting buyers in Algeria with international travelers to transport items.',
      paragraph:
        'Developed within a front-end team of four using HTML, CSS, Tailwind CSS, and JavaScript. I built the searchable and filterable dashboard, the trip-announcement page, and the item-request page with responsive layouts and dark mode support.',
    },
  },
  fr: {
    'bea-kyc': {
      oneSentence: 'Solution mobile KYC « zero-trust » et vérification biométrique sur carte nationale.',
      paragraph:
        'Réalisé en équipe de quatre à TechnoCraft 2026 (2e place). J’ai développé le client Android Flutter & Google ML Kit, le lecteur MRZ ICAO 9303 avec validation des chiffres de contrôle, la machine à états du selfie en direct et l’intégration au backend FastAPI CUDA.',
    },
    'exam-scheduler': {
      oneSentence: 'Générateur d’emploi du temps d’examens et banc d’essai de quatre solveurs IA pour l’ENSIA.',
      paragraph:
        'Projet en équipe de six sur les données de 780 étudiants de l’ENSIA (29 examens S1, 26 S2). J’ai implémenté les solveurs CSP (MRV, forward checking) et Algorithme Génétique, collecté le jeu de données et développé le backend FastAPI SSE.',
    },
    notibac: {
      oneSentence: 'Application Android affichant des cartes mémoire par-dessus tout écran pour le baccalauréat.',
      paragraph:
        'Projet solo open-source en Flutter et Kotlin natif (licence MIT, APK sur GitHub Releases). J’ai conçu l’accueil en 7 étapes, la gestion des listes et une superposition système Kotlin WindowManager lisant directement les SharedPreferences de Flutter.',
    },
    afrah: {
      oneSentence: 'Place de marché mobile dédiée aux salles et prestataires de mariage en Algérie.',
      paragraph:
        'Projet du module Développement Mobile à l’ENSIA en équipe de quatre avec Flutter, Provider, easy_localization (arabe RTL, français, anglais) et Firebase (Auth, Firestore, Storage), offrant navigation libre sans compte par wilaya et portail professionnel.',
    },
    'jibli-m3ak': {
      oneSentence: 'Plateforme reliant acheteurs en Algérie et voyageurs internationaux pour transporter des articles.',
      paragraph:
        'Réalisé au sein d’une équipe front-end de quatre personnes en HTML, CSS, Tailwind CSS et JavaScript. J’ai développé le tableau de bord filtrable ainsi que les pages d’annonce de trajet et de demande d’article avec mode sombre.',
    },
  },
};
