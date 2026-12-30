=== astro.config.mjs ===
import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://mohamedboukra.cv',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  build: {
    inlineStylesheets: 'auto',
  },
});


=== cv\cv.en.tex ===
\documentclass[10pt,a4paper]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage[english]{babel}
\usepackage[a4paper,margin=1.5cm]{geometry}
\usepackage{enumitem}
\usepackage{hyperref}
\usepackage{parskip}

\hypersetup{
  colorlinks=true,
  urlcolor=black,
  linkcolor=black
}

\pagestyle{empty}
\setlist[itemize]{noitemsep, topsep=2pt, leftmargin=1.4em}

\newcommand{\cvsection}[1]{%
  \vspace{6pt}
  {\noindent\ttfamily\bfseries\MakeUppercase{#1}}
  \vspace{2pt}\hrule\vspace{4pt}
}

\begin{document}

\begin{center}
  {\LARGE\bfseries Mohamed Boukra}\\[3pt]
  {\small\ttfamily Algiers (Bordj El Bahri), Algeria \quad|\quad \href{mailto:mohamed.boukra@ensia.edu.dz}{mohamed.boukra@ensia.edu.dz} \quad|\quad [phone removed]}\\[2pt]
  {\small\ttfamily \href{https://github.com/Mohamed-Boukra}{GitHub} \quad|\quad \href{https://www.linkedin.com/in/mohamed-boukra-03946a361/}{LinkedIn} \quad|\quad \href{https://mohamedboukra.cv}{https://mohamedboukra.cv}}
\end{center}

\vspace{4pt}
\noindent Third-year AI engineering student at ENSIA, Algiers, with a competition-mathematics background: inequalities, number theory, combinatorics and Euclidean geometry. Active in the Algerian olympiad community since 2023: first on the math and informatics olympiad teams, now as a coach, organizer and member of problem selection committees, and Head of External Relations at the Algerian Mathematical Olympiad.

\cvsection{EDUCATION}
\noindent\textbf{Engineer's Degree in Artificial Intelligence} \hfill {\small\ttfamily Sep 2024 – Jun 2029}\\
{\small\itshape ENSIA · Algiers, Algeria}\\
École Nationale Supérieure en Intelligence Artificielle (ENSIA), Algiers. Third-year student (expected June 2029).
\begin{itemize}
  \item Coursework: Data Structures \& Algorithms (DSA1/DSA2), Object-Oriented Programming, Linux Systems Administration, Discrete Structures, Advanced Mathematics (Algebra, Analysis, Statistics \& Probability), Databases, Mathematical Logic, Web Development.
\end{itemize}
\vspace{4pt}
\noindent\textbf{Algerian Baccalaureate in Mathematics} \hfill {\small\ttfamily 2024}\\
{\small\itshape Algerian Ministry of National Education · Algeria}\\
Graduated with honors — 18.53/20.
\vspace{4pt}

\cvsection{EXPERIENCE}
\noindent\textbf{Head of External Relations Department} \hfill {\small\ttfamily Sep 2026 – present}\\
{\small\itshape Algerian Mathematical Olympiad · Algeria}\\
Algerian Mathematical Olympiad.
\vspace{4pt}
\noindent\textbf{Informatics Olympiad Team Member \& Coach} \hfill {\small\ttfamily Sep 2023 – present}\\
{\small\itshape Algerian Olympiad in Informatics · Algeria}\\
Team Member (Sep 2023 – present) and Coach (Oct 2024 – present), Algerian Olympiad in Informatics.
\begin{itemize}
  \item Mentored and coached 50+ students in algorithms, data structures and problem-solving techniques.$^\dagger$
  \item Coordinated on-site selection tests and training camps.$^\dagger$
\end{itemize}
\vspace{4pt}
\noindent\textbf{Math Olympiad Coach \& Staff (earlier Team Member)} \hfill {\small\ttfamily Feb 2023 – present}\\
{\small\itshape Algerian Mathematical Olympiad · Algeria}\\
Math Olympiad Coach and Staff (Jun 2024 – present); earlier Math Olympiad Team Member (Feb 2023 – Jun 2024).
\begin{itemize}
  \item Coached 100+ high school students for national and international mathematics competitions.$^\dagger$
\end{itemize}
\vspace{4pt}
\noindent\textbf{Computer Science Trainee (part-time)} \hfill {\small\ttfamily Jan 2026 – Aug 2026}\\
{\small\itshape A2SV (Africa to Silicon Valley) · Remote}\\
A2SV (Africa to Silicon Valley) — non-profit providing free software-engineering training to African students, focused on algorithms, data structures and competitive problem solving. Stack: C++, Data Structures.
\begin{itemize}
  \item Consistently ranked 2nd in my group in the weekly contests.$^\dagger$
\end{itemize}
\vspace{4pt}
\noindent\textbf{Algerian Mathematical Olympiad — 2nd Edition} \hfill {\small\ttfamily Jun 2025 – Jul 2025}\\
{\small\itshape Algerian Mathematical Olympiad (2nd edition) · Algiers, Algeria}\\
Served as organizer, corrector, problem-selection committee member and coach (21 June – 8 July 2025; four certificates issued by the Ministry of National Education, 6 July 2025).
\begin{itemize}
  \item National finals with 200+ participants.$^\dagger$
\end{itemize}
\vspace{4pt}
\noindent\textbf{Trainer, 2025 Rising Stars Online Training Program} \hfill {\small\ttfamily Mar 2025 – Jul 2025}\\
{\small\itshape African Olympiad Academy · Remote}\\
African Olympiad Academy (March – July 2025, remote).
\begin{itemize}
  \item Students from 10+ African countries.$^\dagger$
\end{itemize}
\vspace{4pt}
\noindent\textbf{1st North African Olympiad in Informatics} \hfill {\small\ttfamily Apr 2025}\\
{\small\itshape 1st North African Olympiad in Informatics · Algiers, Algeria}\\
Problem-selection committee member and invigilator (19 April 2025; two certificates).
\vspace{4pt}

\cvsection{COMPETITIONS}
\begin{itemize}
  \item \textbf{7th Olympiade Francophone de Mathématiques (Senior)} {\small\ttfamily [observer]} (Mar 2026)
  \item \textbf{Algerian Mathematical Olympiad — 2nd Edition} {\small\ttfamily [committee]} (Jun 2025 – Jul 2025)
  \item \textbf{Algerian Mathematical Olympiad — 2nd Edition} {\small\ttfamily [coach]} (Jun 2025 – Jul 2025)
  \item \textbf{Algerian Mathematical Olympiad — 2nd Edition} {\small\ttfamily [organizer]} (Jun 2025 – Jul 2025)
  \item \textbf{Algerian Mathematical Olympiad — 2nd Edition} {\small\ttfamily [corrector]} (Jun 2025 – Jul 2025)
  \item \textbf{1st North African Olympiad in Informatics} {\small\ttfamily [committee]} (Apr 2025)
  \item \textbf{1st North African Olympiad in Informatics} {\small\ttfamily [invigilator]} (Apr 2025)
  \item \textbf{5th Olympiade Francophone de Mathématiques (Senior)} {\small\ttfamily [contestant]} (Mar 2024)
  \item \textbf{Balkan Mathematical Olympiad 2024} {\small\ttfamily [contestant]}$^\dagger$ (2024)
  \item \textbf{12th European Mathematical Cup (Senior)} {\small\ttfamily [contestant]} (Dec 2023)
  \item \textbf{10th Iranian Geometry Olympiad} {\small\ttfamily [contestant]} (Oct 2023)
  \item \textbf{Algerian Mathematical Olympiad} {\small\ttfamily [contestant]}$^\dagger$ (—)
\end{itemize}

\cvsection{PROJECTS}
\noindent\textbf{BEA Digital KYC — Zero-Trust AI Biometric Onboarding} \hfill {\small\ttfamily Nov 2026}\\
{\small\itshape TechnoCraft 2026 (GDG On Campus ENSIA) · ENSIA, Algiers}\\
End-to-end mobile KYC and biometric authentication built by a team of four at TechnoCraft 2026 (2nd edition, GDG On Campus ENSIA \& Banque Extérieure d'Algérie, 26–28 Nov 2026) for remote onboarding against the Algerian biometric ID card.
\begin{itemize}
  \item Zero-trust split: Android client (Flutter \& Google ML Kit) acts purely as a guided capture assistant; a CUDA-accelerated FastAPI backend runs a 7-stage short-circuiting pipeline (single-use challenge, quality gate, randomized active liveness, screen-flash reflection check, passive anti-spoofing ensemble, same-session consistency, 1:1 ArcFace match + 1:N duplicate detection).
  \item On-device: ID-card scanner with anti-tampering checks, ICAO 9303 MRZ parser with check-digit validation, and a live-selfie state machine.
  \item Privacy \& fraud controls: selfies processed in RAM only and purged; face templates encrypted with AES-256-GCM bound to the user; tiered escalation with cooldowns and human review; live AI X-Ray telemetry view; Arabic (RTL), French and English UI.
  \item Team brief metrics: LFW 10-fold accuracy 99.83\% $\pm$ 0.20\%, EER 0.30\%, 0.00\% false acceptance at 0.45 cosine threshold, 11.8 ms mean GPU latency per image.$^\dagger$
\end{itemize}
\vspace{4pt}
\noindent\textbf{Intelligent University Exam Scheduling System} \hfill {\small\ttfamily Mar 2026 – Jun 2026}\\
{\small\itshape ENSIA · Algiers}\\
ENSIA Introduction to AI course project (Spring 2026, team of 6). Built the CSP and Genetic Algorithm solvers, collected the ENSIA dataset, and implemented the website backend.
\begin{itemize}
  \item Evaluated four solvers under one framework: Greedy (degree-ordered constructive), CSP (MRV \& forward checking), A*, and Genetic Algorithm (PMX crossover, elitism, tournament selection).
  \item Locally built ENSIA dataset: 780 students, 29 exams (Semester 1) and 26 (Semester 2), 3 rooms, 10 timeslots (\textasciitilde{}22\% conflict density), plus 20 external benchmarks (11 Toronto, 2 Melbourne, 7 synthetic).
  \item FastAPI backend streaming progress via Server-Sent Events to a vanilla-JS SPA with a Master Schedule grid and three student-conflict heatmaps.
  \item All four solvers achieved 100\% coverage with zero hard-constraint violations on both semesters; Greedy was fastest and gentlest on student day-load, CSP and GA converged to near-identical fitness, and A* packed exams into early days.
\end{itemize}
\vspace{4pt}
\noindent\textbf{NotiBac} \hfill {\small\ttfamily }\\
{\small\itshape Personal}\\
Flutter app that pops interactive flip-card flashcards over any Android app to help baccalaureate students memorize history dates (MIT license, APK on GitHub Releases).
\begin{itemize}
  \item Customizable lists, popup position, frequency (5 min to 2 h), Do-Not-Disturb hours, 7-step interactive onboarding, and three default Baccalaureate history units.
  \item Native Kotlin layer using WindowManager system overlay, a foreground service and scheduler reading Flutter's shared-preferences file directly so popups work even when the Flutter engine is not running.
\end{itemize}
\vspace{4pt}
\noindent\textbf{Afrah} \hfill {\small\ttfamily }\\
{\small\itshape ENSIA}\\
Cross-platform mobile marketplace for weddings in Algeria (ENSIA Mobile Development course project), connecting couples with venues and service providers.
\begin{itemize}
  \item Guest-first browsing without an account; filter by wilaya, commune, guest capacity, price range and date availability; availability calendars, map previews, favorites, and one-tap phone or WhatsApp contact.
  \item Authenticated business portal for publishing and managing multi-step listings, photo galleries and availability.
  \item Built with Flutter modular shell navigation, Provider state management, easy\_localization (Arabic RTL, English, French), Firebase Auth, Cloud Firestore, Firebase Storage, and url\_launcher.
\end{itemize}
\vspace{4pt}

\cvsection{SKILLS}
\noindent\textbf{Languages:} C++, Python, Dart, JavaScript, HTML, CSS, Kotlin (Android native, via NotiBac)\\
\textbf{Mobile \& Backend:} Flutter, Firebase, FastAPI\\
\textbf{Tools:} Git, Linux (CLI), LaTeX, Qt, Tailwind CSS\\
\textbf{Systems:} RISC-V\\
\textbf{Familiar (learning):} Docker

\cvsection{Languages}
\noindent Arabic (Native) · English (Proficient) · French (Proficient)

\vfill
\noindent\rule{\linewidth}{0.4pt}\\[2pt]
{\footnotesize\ttfamily $\dagger$ stated by the author \hfill Generated from https://mohamedboukra.cv on 2026-12-01}

\end{document}


=== cv\cv.fr.tex ===
\documentclass[10pt,a4paper]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage[french]{babel}
\usepackage[a4paper,margin=1.5cm]{geometry}
\usepackage{enumitem}
\usepackage{hyperref}
\usepackage{parskip}

\hypersetup{
  colorlinks=true,
  urlcolor=black,
  linkcolor=black
}

\pagestyle{empty}
\setlist[itemize]{noitemsep, topsep=2pt, leftmargin=1.4em}

\newcommand{\cvsection}[1]{%
  \vspace{6pt}
  {\noindent\ttfamily\bfseries\MakeUppercase{#1}}
  \vspace{2pt}\hrule\vspace{4pt}
}

\begin{document}

\begin{center}
  {\LARGE\bfseries Mohamed Boukra}\\[3pt]
  {\small\ttfamily Alger (Bordj El Bahri), Algérie \quad|\quad \href{mailto:mohamed.boukra@ensia.edu.dz}{mohamed.boukra@ensia.edu.dz} \quad|\quad [phone removed]}\\[2pt]
  {\small\ttfamily \href{https://github.com/Mohamed-Boukra}{GitHub} \quad|\quad \href{https://www.linkedin.com/in/mohamed-boukra-03946a361/}{LinkedIn} \quad|\quad \href{https://mohamedboukra.cv}{https://mohamedboukra.cv}}
\end{center}

\vspace{4pt}
\noindent Étudiant en 3e année d'ingénierie en Intelligence Artificielle à l'ENSIA (Alger), avec un parcours en mathématiques de compétition : inégalités, théorie des nombres, combinatoire et géométrie euclidienne. Actif dans la communauté olympique algérienne depuis 2023 : d'abord membre des équipes nationales de mathématiques et d'informatique, aujourd'hui entraîneur, organisateur, membre de comités de sélection des problèmes et responsable des relations extérieures à l'Algerian Mathematical Olympiad.

\cvsection{FORMATION}
\noindent\textbf{Diplôme d'ingénieur en Intelligence Artificielle} \hfill {\small\ttfamily sept. 2024 – juin 2029}\\
{\small\itshape ENSIA · Algiers, Algeria}\\
École Nationale Supérieure en Intelligence Artificielle (ENSIA), Alger. Étudiant en 3e année (diplôme prévu en juin 2029).
\begin{itemize}
  \item Enseignements : Structures de données et algorithmes (DSA1/DSA2), Programmation orientée objet, Administration systèmes Linux, Structures discrètes, Mathématiques avancées (algèbre, analyse, probabilités et statistiques), Bases de données, Logique mathématique, Développement web.
\end{itemize}
\vspace{4pt}
\noindent\textbf{Baccalauréat algérien — Série Mathématiques} \hfill {\small\ttfamily 2024}\\
{\small\itshape Algerian Ministry of National Education · Algeria}\\
Obtenu avec mention — 18,53/20.
\vspace{4pt}

\cvsection{EXPÉRIENCE}
\noindent\textbf{Responsable du département des relations extérieures} \hfill {\small\ttfamily sept. 2026 – présent}\\
{\small\itshape Algerian Mathematical Olympiad · Algeria}\\
Algerian Mathematical Olympiad.
\vspace{4pt}
\noindent\textbf{Membre de l'équipe et entraîneur — Olympiade Algérienne d'Informatique} \hfill {\small\ttfamily sept. 2023 – présent}\\
{\small\itshape Algerian Olympiad in Informatics · Algeria}\\
Membre de l'équipe (sept. 2023 – présent) et entraîneur (oct. 2024 – présent), Algerian Olympiad in Informatics.
\begin{itemize}
  \item Encadrement et entraînement de plus de 50 élèves en algorithmique, structures de données et résolution de problèmes.$^\dagger$
  \item Coordination des tests de sélection sur site et des stages d'entraînement.$^\dagger$
\end{itemize}
\vspace{4pt}
\noindent\textbf{Entraîneur et membre du staff (auparavant membre de l'équipe)} \hfill {\small\ttfamily févr. 2023 – présent}\\
{\small\itshape Algerian Mathematical Olympiad · Algeria}\\
Entraîneur et membre du staff à l'Algerian Mathematical Olympiad (juin 2024 – présent) ; auparavant membre de l'équipe nationale (fév. 2023 – juin 2024).
\begin{itemize}
  \item Entraînement de plus de 100 lycéens pour les compétitions nationales et internationales de mathématiques.$^\dagger$
\end{itemize}
\vspace{4pt}
\noindent\textbf{Stagiaire en informatique (temps partiel)} \hfill {\small\ttfamily janv. 2026 – août 2026}\\
{\small\itshape A2SV (Africa to Silicon Valley) · Remote}\\
A2SV (Africa to Silicon Valley) — organisation à but non lucratif offrant une formation gratuite en génie logiciel aux étudiants africains, axée sur l'algorithmique, les structures de données et la résolution de problèmes. Technologies : C++, Structures de données.
\begin{itemize}
  \item Classé régulièrement 2e de mon groupe lors des concours hebdomadaires.$^\dagger$
\end{itemize}
\vspace{4pt}
\noindent\textbf{Algerian Mathematical Olympiad — 2e édition} \hfill {\small\ttfamily juin 2025 – juil. 2025}\\
{\small\itshape Algerian Mathematical Olympiad (2nd edition) · Algiers, Algeria}\\
Organisateur, correcteur, membre du comité de sélection des problèmes et entraîneur (21 juin – 8 juillet 2025 ; quatre attestations du ministère de l'Éducation nationale, 6 juillet 2025).
\begin{itemize}
  \item Finales nationales réunissant plus de 200 participants.$^\dagger$
\end{itemize}
\vspace{4pt}
\noindent\textbf{Formateur — Programme en ligne Rising Stars 2025} \hfill {\small\ttfamily mars 2025 – juil. 2025}\\
{\small\itshape African Olympiad Academy · Remote}\\
African Olympiad Academy (mars – juillet 2025, à distance).
\begin{itemize}
  \item Élèves issus de plus de 10 pays africains.$^\dagger$
\end{itemize}
\vspace{4pt}
\noindent\textbf{1re North African Olympiad in Informatics} \hfill {\small\ttfamily avr. 2025}\\
{\small\itshape 1st North African Olympiad in Informatics · Algiers, Algeria}\\
Membre du comité de sélection des problèmes et surveillant (19 avril 2025 ; deux attestations).
\vspace{4pt}

\cvsection{COMPÉTITIONS}
\begin{itemize}
  \item \textbf{7e Olympiade Francophone de Mathématiques (Senior)} {\small\ttfamily [observateur]} (mars 2026)
  \item \textbf{Algerian Mathematical Olympiad — 2e édition} {\small\ttfamily [comité]} (juin 2025 – juil. 2025)
  \item \textbf{Algerian Mathematical Olympiad — 2e édition} {\small\ttfamily [entraîneur]} (juin 2025 – juil. 2025)
  \item \textbf{Algerian Mathematical Olympiad — 2e édition} {\small\ttfamily [organisateur]} (juin 2025 – juil. 2025)
  \item \textbf{Algerian Mathematical Olympiad — 2e édition} {\small\ttfamily [correcteur]} (juin 2025 – juil. 2025)
  \item \textbf{1re North African Olympiad in Informatics} {\small\ttfamily [comité]} (avr. 2025)
  \item \textbf{1re North African Olympiad in Informatics} {\small\ttfamily [surveillant]} (avr. 2025)
  \item \textbf{5e Olympiade Francophone de Mathématiques (Senior)} {\small\ttfamily [candidat]} (mars 2024)
  \item \textbf{Balkan Mathematical Olympiad 2024} {\small\ttfamily [candidat]}$^\dagger$ (2024)
  \item \textbf{12e European Mathematical Cup (Senior)} {\small\ttfamily [candidat]} (déc. 2023)
  \item \textbf{10e Iranian Geometry Olympiad} {\small\ttfamily [candidat]} (oct. 2023)
  \item \textbf{Algerian Mathematical Olympiad} {\small\ttfamily [candidat]}$^\dagger$ (—)
\end{itemize}

\cvsection{PROJETS}
\noindent\textbf{BEA Digital KYC — Vérification d'identité biométrique par IA} \hfill {\small\ttfamily nov. 2026}\\
{\small\itshape TechnoCraft 2026 (GDG On Campus ENSIA) · ENSIA, Algiers}\\
Solution mobile complète de KYC et d'authentification biométrique réalisée par une équipe de quatre personnes lors de TechnoCraft 2026 (2e édition, GDG On Campus ENSIA \& Banque Extérieure d'Algérie, 26–28 nov. 2026) pour l'entrée en relation à distance avec la carte nationale biométrique algérienne.
\begin{itemize}
  \item Architecture « zero-trust » : le client Android (Flutter et Google ML Kit) sert uniquement d'assistant de capture guidée ; un backend FastAPI accéléré par CUDA exécute un pipeline en 7 étapes à court-circuit (défi à usage unique, contrôle qualité, détection de vivacité active aléatoire, réflexion d'écran, ensemble anti-usurpation passif, cohérence intra-session, appariement ArcFace 1:1 et détection de doublons 1:N).
  \item Sur l'appareil : lecteur de carte d'identité avec détection de falsification, analyseur MRZ ICAO 9303 avec validation des chiffres de contrôle et machine à états pour le selfie en direct.
  \item Confidentialité et lutte contre la fraude : selfies traités uniquement en mémoire vive puis effacés ; gabarits faciaux chiffrés en AES-256-GCM liés à l'utilisateur ; escalade par paliers avec délais et revue humaine ; vue télémétrique « AI X-Ray » ; interface en arabe (RTL), français et anglais.
  \item Métriques du dossier d'équipe : précision LFW (10 plis) 99,83 \% $\pm$ 0,20 \%, EER 0,30 \%, 0,00 \% de fausse acceptation au seuil cosinus 0,45, latence GPU moyenne de 11,8 ms par image.$^\dagger$
\end{itemize}
\vspace{4pt}
\noindent\textbf{Système intelligent de planification des examens universitaires} \hfill {\small\ttfamily mars 2026 – juin 2026}\\
{\small\itshape ENSIA · Algiers}\\
Projet du module Introduction à l'IA à l'ENSIA (printemps 2026, équipe de 6). Réalisation des solveurs CSP et Algorithme Génétique, collecte du jeu de données de l'ENSIA et développement du backend web.
\begin{itemize}
  \item Évaluation de quatre solveurs dans un cadre unifié : Glouton (constructif par degré), CSP (MRV et forward checking), A* et Algorithme Génétique (croisement PMX, élitisme, sélection par tournoi).
  \item Jeu de données local ENSIA : 780 étudiants, 29 examens (semestre 1) et 26 (semestre 2), 3 salles, 10 créneaux (\textasciitilde{}22 \% de densité de conflits), complété par 20 benchmarks externes (11 Toronto, 2 Melbourne, 7 synthétiques).
  \item Backend FastAPI diffusant l'avancement via Server-Sent Events vers une application web en JavaScript natif dotée d'une grille d'emploi du temps et de trois cartes de chaleur des conflits.
  \item Les quatre solveurs ont atteint 100 \% de couverture sans aucune violation de contrainte stricte sur les deux semestres ; le glouton était le plus rapide et le plus doux sur la charge journalière, CSP et AG ont convergé vers une qualité quasi identique, et A* a concentré les examens sur les premiers jours.
\end{itemize}
\vspace{4pt}
\noindent\textbf{NotiBac} \hfill {\small\ttfamily }\\
{\small\itshape Personal}\\
Application Flutter affichant des cartes mémoire interactives par-dessus n'importe quelle application Android pour aider les lycéens à mémoriser les dates d'histoire du baccalauréat (licence MIT, APK sur GitHub Releases).
\begin{itemize}
  \item Listes personnalisables, position de la fenêtre, fréquence (de 5 min à 2 h), plage « Ne pas déranger », accueil interactif en 7 étapes et trois unités d'histoire du programme du baccalauréat incluses.
  \item Couche native Kotlin utilisant WindowManager en superposition système, un service au premier plan et un planificateur lisant directement le fichier SharedPreferences de Flutter afin que les rappels fonctionnent même lorsque le moteur Flutter est arrêté.
\end{itemize}
\vspace{4pt}
\noindent\textbf{Afrah} \hfill {\small\ttfamily }\\
{\small\itshape ENSIA}\\
Place de marché mobile multiplateforme dédiée aux mariages en Algérie (projet du module Développement Mobile à l'ENSIA), mettant en relation les couples avec des salles et prestataires.
\begin{itemize}
  \item Navigation sans compte dès l'ouverture ; filtrage par wilaya, commune, capacité d'accueil, budget et disponibilité ; calendriers, aperçus cartographiques, favoris et contact direct par téléphone ou WhatsApp.
  \item Portail authentifié pour les professionnels permettant de publier et gérer leurs annonces, galeries photos et disponibilités.
  \item Architecture modulaire Flutter avec navigation par shell, gestion d'état Provider, easy\_localization (arabe RTL, anglais, français), Firebase Auth, Cloud Firestore, Firebase Storage et url\_launcher.
\end{itemize}
\vspace{4pt}

\cvsection{COMPÉTENCES}
\noindent\textbf{Langages:} C++, Python, Dart, JavaScript, HTML, CSS, Kotlin (Android native, via NotiBac)\\
\textbf{Mobile et Backend:} Flutter, Firebase, FastAPI\\
\textbf{Outils:} Git, Linux (CLI), LaTeX, Qt, Tailwind CSS\\
\textbf{Systèmes:} RISC-V\\
\textbf{Notions (en apprentissage):} Docker

\cvsection{Langues}
\noindent Arabe (Langue maternelle) · Anglais (Courant) · Français (Courant)

\vfill
\noindent\rule{\linewidth}{0.4pt}\\[2pt]
{\footnotesize\ttfamily $\dagger$ déclaré par l'auteur \hfill Généré depuis https://mohamedboukra.cv le 2026-12-01}

\end{document}


=== cv\template.tex ===
\documentclass[10pt,a4paper]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
%%BABEL%%
\usepackage[a4paper,margin=1.5cm]{geometry}
\usepackage{enumitem}
\usepackage{hyperref}
\usepackage{parskip}

\hypersetup{
  colorlinks=true,
  urlcolor=black,
  linkcolor=black
}

\pagestyle{empty}
\setlist[itemize]{noitemsep, topsep=2pt, leftmargin=1.4em}

\newcommand{\cvsection}[1]{%
  \vspace{6pt}
  {\noindent\ttfamily\bfseries\MakeUppercase{#1}}
  \vspace{2pt}\hrule\vspace{4pt}
}

\begin{document}

\begin{center}
  {\LARGE\bfseries %%NAME%%}\\[3pt]
  {\small\ttfamily %%LOCATION%% \quad|\quad \href{mailto:%%EMAIL%%}{%%EMAIL%%} \quad|\quad %%PHONE%%}\\[2pt]
  {\small\ttfamily \href{%%GITHUB%%}{GitHub} \quad|\quad \href{%%LINKEDIN%%}{LinkedIn} \quad|\quad \href{%%SITE_URL%%}{%%SITE_URL%%}}
\end{center}

\vspace{4pt}
\noindent %%SUMMARY%%

\cvsection{%%SEC_EDUCATION%%}
%%EDUCATION_ITEMS%%

\cvsection{%%SEC_EXPERIENCE%%}
%%EXPERIENCE_ITEMS%%

\cvsection{%%SEC_COMPETITIONS%%}
%%COMPETITIONS_ITEMS%%

\cvsection{%%SEC_PROJECTS%%}
%%PROJECTS_ITEMS%%

\cvsection{%%SEC_SKILLS%%}
%%SKILLS_ITEMS%%

\cvsection{%%SEC_LANGUAGES%%}
\noindent %%LANGUAGES_LINE%%

\vfill
\noindent\rule{\linewidth}{0.4pt}\\[2pt]
{\footnotesize\ttfamily $\dagger$ %%DAGGER_NOTE%% \hfill %%FOOTER_GENERATED%%}

\end{document}


=== docs\CHANGELOG.md ===
# Changelog

## M0 — Foundation
- Initialized Astro (static output) + TypeScript strict project with EN/FR i18n routing (`/en/` and `/fr/`).
- Installed Fontsource self-hosted fonts (`@fontsource-variable/jetbrains-mono`, `@fontsource-variable/newsreader`), KaTeX, Zod, Vitest, Playwright, axe-core, and `@resvg/resvg-js`.
- Copied and renamed 12 verified certificates into `public/certs/` (identifying the 4 ALMO 2025 PDFs by their Arabic role text; excluded GCPC).
- Created Zod schema (`src/data/schema.ts`), identity & seed data (`src/data/identity.json`, `src/data/entries.json`, `src/data/puzzles.json`), and EN/FR translations (`src/data/i18n/en.json`, `fr.json`, `ui.en.json`, `ui.fr.json`).
- Enforced data integrity rules, evidence file existence checks, forbidden-term checks, and EN/FR key parity via `scripts/validate-data.ts` and Vitest (`src/data/__tests__/data.test.ts`).
- Added CI skeleton in `.github/workflows/ci.yml`.

## M1 — Man page (GUI)
- Implemented "Blueprint meets LaTeX terminal" design system (`src/styles/tokens.css`, `manpage.css`, `print.css`) with Light "paper" and Dark "blueprint ink" themes, 24px grid, logical CSS properties, and Fontsource self-hosted JetBrains Mono & Newsreader.
- Built shared view model (`src/lib/viewModel.ts`) and semantic pre-rendered man page (`src/components/ManPage.astro`) across `/en/` and `/fr/` plus root language redirect (`src/pages/index.astro`).
- Implemented sticky TOC, line-number gutter, status bar, role-filterable competition ledger, `[ copy email ]`, click-to-reveal `[ show phone ]` (base64-decoded client-side), and JSON-LD `Person` (`src/lib/seo.ts`).

## M2 — Shell core
- Built read-only virtual filesystem (`src/shell/vfs.ts`) generated from the shared view model, including grouped `competitions/`, `certs/`, `puzzles/`, and hidden `.secrets/`.
- Implemented tokenizer, flag parser, and Levenshtein command suggestion (`src/shell/parser.ts`).
- Implemented command registry (`src/shell/commands.ts`) with `--help`, Tab completion, `localStorage` history, `Ctrl+L` / `Ctrl+C`, streaming output with skip-on-key, clickable tokens, and mobile bottom-sheet pill row (`src/shell/drawer.ts`, `src/styles/shell.css`).
- Added Vitest unit tests (`src/shell/__tests__/shell.test.ts`).

## M3 — Mode switching and language
- Implemented `Cmd/Ctrl+K` command palette (`src/shell/palette.ts`) reusing the shell command registry and man-page sections with fuzzy search.
- Implemented View Transitions API mode switching (`src/scripts/app.ts`) with `prefers-reduced-motion` fallback, `~`/`/`/`Esc` keyboard shortcuts, lazy-loaded shell runtime (`src/shell/runtime.ts`), and EN/FR language toggle preserving hash, mode, and theme.

## M4 — Live Euclidean geometry
- Implemented pure TypeScript triangle geometry solver (`src/geometry/triangle.ts`) computing circumcircle, nine-point circle, Euler line, centroid, orthocenter, and circumcenter with draggable vertices and arrow-key keyboard control.
- Added stepped compass-and-straightedge load animation and fullscreen `geo` modal.
- Verified `r9 == R / 2` across 50 random triangles in `src/geometry/__tests__/triangle.test.ts`.

## M5 — Delight
- Implemented `neofetch` (with `src/data/ascii/neofetch.txt` and live uptime), `git log --career` ASCII branch graph, 3-hint-ladder classic math puzzles (`solve`, `hint`, `answer`, `reveal`), easter eggs (`sudo`, `rm -rf /`, `vim`, `emacs`, `coffee`, `42`, `man man`), and persistent 8-item discovery counter (`found`).

## M6 — CV pipeline
- Created LaTeX CV template (`cv/template.tex`) and generator (`scripts/generate-cv.ts`, `npm run cv`) producing `cv/cv.en.tex` and `cv/cv.fr.tex` from `entries.json` (`cv: true`) with `†` footnotes for `self-reported` claims.
- Added `/en/cv/` and `/fr/cv/` print fallback routes (`src/components/CvPrintPage.astro`).
- Wired `xu-cheng/latex-action@v3` in `.github/workflows/ci.yml`.

## M7 — Quality, accessibility, SEO, OG image
- Added `public/robots.txt`, `src/pages/sitemap.xml.ts`, and `scripts/generate-og.ts` (1200×630 `og-en.png` and `og-fr.png` via `@resvg/resvg-js`).
- Added performance budget checker (`scripts/check-budgets.ts`) verifying initial HTML+CSS+JS <= 120 KB gz and shell chunk <= 60 KB gz.
- Added Playwright E2E smoke tests, axe-core accessibility audit, and 390px/1440px theme screenshots (`tests/e2e/smoke.spec.ts`).

## M8 — Ship
- Completed `README.md` (single-source editing + GitHub Pages & Vercel/Render/Netlify deploy instructions) and `OPEN_QUESTIONS.md`.


=== MASTER_PROMPT_portfolio.md ===
# MASTER PROMPT — "man mohamed": Mohamed Boukra's portfolio

You are a senior front-end engineer and visual designer. Build the personal portfolio website described below, end to end, in this repository. Read this whole file before you write any code. Everything here is a decision already made: do not ask for confirmation on anything specified. For anything marked **[CONFIRM]**, use the stated default, keep going, and list it in `OPEN_QUESTIONS.md` at the end.

Source files from the owner are in `./source-materials/` (certificates, old CVs, LinkedIn export, GitHub repo list, and a friend's saved portfolio pages). The friend's pages are **inspiration only**. Never copy its code, text, layout, game mechanics, or assets.

---

## 1. The product in one paragraph

A personal portfolio for Mohamed Boukra, a 3rd-year AI engineering student at ENSIA (Algiers) who is an olympiad **coach, organizer and problem-selection committee member**, with a competition-math background. The site is a **living Unix manual page** (`man mohamed`). The default view ("GUI mode") is a beautifully typeset man page that anyone can read with zero typing. A **drop-down shell** ("CLI mode") opens with `~` or a button and lets curious visitors query the same content like a database. Both modes render from **one data source**, in **English and French**, and the CV PDFs (English and French) are generated from that same data. Nothing is locked or gated, ever.

## 2. Audience and success test

- Primary: recruiters, internship and research-lab teams, olympiad organizers, and graduate admissions readers.
- Ten-second test: with no typing and no scrolling puzzle, a visitor can learn who he is, what he has done, how to contact him, and download the CV.
- Delight test: a curious visitor who presses `~` finds something genuinely clever within 30 seconds (see section 7).
- Honesty test: every claim on the site is backed by an entry in the data file with a `status`. No invented numbers, ever (section 8).

## 3. Stack and hard constraints

- **Astro (latest stable, static output) + TypeScript strict.** Hand-written CSS with CSS custom properties. No Tailwind, no UI framework. The shell is vanilla TS modules lazy-loaded as one client island.
- **Pre-render the full man page to HTML at build time** from the data, so the site is complete with JavaScript disabled.
- **Bilingual: English and French**, using Astro's built-in i18n routing (`/en/` and `/fr/`, both pre-rendered). Arabic is **not** built now, but keep layout logical-property-friendly (use `margin-inline`, `padding-inline`) so RTL can be added later.
- Math: **KaTeX**, loaded on demand and only where math appears.
- Fonts: self-hosted woff2 subsets via Fontsource (`@fontsource-variable/jetbrains-mono`, `@fontsource-variable/newsreader`), including the `latin` and `latin-ext` subsets so French accents and ligatures (é, è, ç, œ) render correctly. No Google Fonts requests at runtime.
- No analytics, no cookies, no banners, no third-party scripts. (Privacy-friendly analytics only if the owner asks later.)
- Hosting: it is a pure static site. Primary target **GitHub Pages** via GitHub Actions at `https://mohamed-boukra.github.io/` (a user site, so no base path). Keep it **host-agnostic**: only `site` and `base` in `astro.config` may change to move it to Vercel or Render (static site) or Netlify. No host-specific APIs. The README must include deploy steps for GitHub Pages and for Vercel/Render. **[CONFIRM custom domain, optional]**
- Budgets: initial HTML + CSS + JS ≤ 120 KB gzipped (fonts excluded), shell chunk ≤ 60 KB gzipped, LCP < 1.5 s on throttled 4G, Lighthouse ≥ 95 in all four categories on mobile.
- Browser support: last 2 versions of Chrome, Safari, Firefox, Edge. Use the View Transitions API where available, with a plain crossfade fallback.

## 4. Information architecture

One page, hash-routed deep links (`#/competitions`, `#/projects`). Only plain `#name` hashes, no query strings.

Man-page sections, in order:

| Section | Content |
|---|---|
| NAME | `mohamed — AI engineering student, olympiad coach and organizer` plus a one-line tagline |
| SYNOPSIS | `mohamed [--email] [--cv] [--github] [--linkedin]` rendered as real links/buttons |
| DESCRIPTION | About: 3 short paragraphs (section 8 seed) |
| EDUCATION | ENSIA, Baccalaureate |
| EXPERIENCE | Leadership, coaching, organizing, traineeships. Reverse-chronological |
| COMPETITIONS | The **ledger**: every contest with a **role tag** (section 8) and links to certificate PDFs. Filterable by role |
| PROJECTS | Featured software projects (the TechnoCraft 2026 runner-up project first), then a "Community" group (BAC World, Academic Horizon Hub, AMO Discord), then a compact "also on GitHub" list |
| SKILLS | Grouped, no star ratings or percentage bars |
| INTERESTS | Chess, philosophy and logic reading, hiking, math puzzles |
| SEE ALSO | GitHub, LinkedIn, certificates folder |
| AUTHOR | Contact block with `[ copy email ]` |

**Modes**

- **GUI mode (default):** man-page layout. Sticky left table of contents (collapses to a top bar on mobile), line-number gutter, ASCII section dividers, status bar.
- **CLI mode:** a drop-down shell (Quake-style) covering the top 60% of the viewport on desktop, a bottom sheet on mobile. Opens with `~` or `` ` ``, or the persistent `[ >_ CLI ]` button. Closes with `Esc`, the same key, or `[ ⊞ GUI ]`. The page underneath stays visible and scrollable.
- A persistent top-right toggle `[ >_ CLI ] / [ ⊞ GUI ]`, a theme toggle `[ ☾ / ☀ ]` and a language toggle `[ EN | FR ]` on every screen size.
- **Cmd/Ctrl+K command palette** that reuses the shell's command registry (fuzzy search over commands and sections).
- **Shared view models:** CLI output and GUI sections must come from the same functions over the same data, so they can never disagree.

**GUI ↔ CLI transition:** use the View Transitions API so shared elements (a section title, a ledger row) visibly morph between their man-page form and their terminal-output form instead of swapping abruptly. Respect `prefers-reduced-motion` (instant swap).

### Languages (English and French)

- Two fully pre-rendered sites: `/en/` and `/fr/`. The root `/` is a tiny static page that links to both and redirects with a small script (stored choice first, then `navigator.language`, default English). Add `hreflang` alternates, a per-language `<html lang>`, per-language canonical URLs, sitemap entries and Open Graph text.
- The `[ EN | FR ]` toggle is a real link to the same position in the other language: it keeps the hash, the CLI/GUI mode and the theme. The shell command `lang fr|en` does the same.
- **Command names stay in English in both languages** (`ls`, `cat`, `projects`…). Everything the commands print, plus `--help` text, error messages, easter eggs, puzzle statements, hints and solutions, is localized.
- Man-page section headings follow the real French man-page convention in French:

| English | Français |
|---|---|
| NAME | NOM |
| SYNOPSIS | SYNOPSIS |
| DESCRIPTION | DESCRIPTION |
| EDUCATION | FORMATION |
| EXPERIENCE | EXPÉRIENCE |
| COMPETITIONS | COMPÉTITIONS |
| PROJECTS | PROJETS |
| SKILLS | COMPÉTENCES |
| INTERESTS | CENTRES D'INTÉRÊT |
| SEE ALSO | VOIR AUSSI |
| AUTHOR | AUTEUR |

- Role tags in French: contestant → `candidat`, observer → `observateur`, organizer → `organisateur`, committee → `comité`, coach → `entraîneur`, corrector → `correcteur`, trainer → `formateur`, invigilator → `surveillant`, participant → `participant`, founder → `cofondateur`, manager → `co-gestionnaire`, contributor → `contributeur`. The `self-reported` tag becomes `déclaré` in French.
- Dates and numbers use `Intl` formatting for the active language. Official event names are **never translated into invented forms**: keep them as officially written (for example "Olympiade Francophone de Mathématiques", "Iranian Geometry Olympiad", "European Mathematical Cup") with a short localized descriptor if needed.
- The French copy is a first draft written by you in natural, professional French (not word-for-word translation). List every French string in `src/data/i18n/fr.review.json` for the owner to proofread.

### Wireframe (desktop, GUI mode)

```
┌ mohamed(1)                     MOHAMED(1)        [>_ CLI][☾] ┐
│  1 │ NAME                          ┌── live geometry ──┐       │
│  2 │   mohamed — AI engineering…   │   A               │       │
│  3 │                               │  / \   ○ nine-pt  │       │
│    │ TOC                           │ B───C  (draggable)│       │
│ NAME│ SYNOPSIS                     └───────────────────┘       │
│ DESC│ DESCRIPTION …                                            │
│ EDU │                                                          │
├──────────────────────────────────────────────────────────────┤
│ -- GUI --        Ln 42, Col 1 · UTF-8 · EN         3/8 found  │
└──────────────────────────────────────────────────────────────┘
```

## 5. Design system

**Concept:** "Blueprint meets LaTeX terminal." Monospace chrome, a serif for long reading, crisp 1px rules, a faint 24px blueprint grid, one accent per theme. It must feel like a precise instrument, not a hacker-movie prop.

**Tokens (define as CSS variables; both themes required, follow `prefers-color-scheme`, remember the manual choice):**

| Token | Light "paper" | Dark "blueprint ink" |
|---|---|---|
| `--bg` | `#F4F2EC` | `#0B1018` |
| `--surface` | `#ECE9E1` | `#121925` |
| `--ink` | `#16181C` | `#E7EAF0` |
| `--muted` | `#5B606A` | `#8B93A3` |
| `--line` | `#CFCABD` | `#243044` |
| `--accent` | `#0B6E55` (emerald) | `#F2B33D` (amber) |
| `--grid` | ink at 6% | ink at 7% |

Terminal syntax colors derive from these (command = accent, path = ink, ok = a green, warn = amber, error = a muted red). Keep all text at WCAG AA contrast or better.

**Type:** JetBrains Mono for chrome, headings, labels, code and terminal. Newsreader (serif) at 17 to 18px / 1.65 for paragraphs in GUI mode. Fluid type scale. Headings are uppercase mono with letter-spacing like real man pages.

**Shape and motion:** 1px borders, 2px radius at most, no drop shadows (use rules and offsets instead), no gradient blobs, no glassmorphism. Motion is short and purposeful: 120 to 220ms eases, the shell slides down 180ms, output streams at roughly 400 characters per second and **any key skips it**. All motion off under `prefers-reduced-motion`.

**Status bar:** bottom, mono, shows the mode (`-- GUI --` / `-- SHELL --`), `Ln N, Col 1` (N = line number of the section currently in view), `UTF-8 · LF · EN`, and the discovery counter (`3/8 found`).

## 6. Shell specification

**Prompt:** `guest@mohamed:~$`. The virtual filesystem is read-only and generated from the data file.

```
~/
├── about.md
├── education/        (ensia.md, baccalaureate.md)
├── experience/       (one .md per entry)
├── competitions/     (one .md per entry, grouped: contestant/ committee/ coach/ ...)
├── projects/         (one .md per featured project)
├── skills.md
├── interests.md
├── contact.txt
├── certs/            (the real PDFs, openable with `open`)
├── puzzles/          (problem statements, see section 7)
└── .secrets/         (hidden, shows only with `ls -a`)
```

**Commands (all must work, with `--help` text):**
`help`, `ls [-a] [path]`, `cd`, `pwd`, `cat`, `tree`, `clear`, `whoami`, `neofetch`, `man <section>`, `competitions [--role <role>] [--year <yyyy>] [--sort year]`, `experience`, `projects [--tech <name>]`, `skills`, `contact [--copy]`, `cv [--download] [--lang en|fr]`, `open <cert|url>`, `theme <paper|ink|list>`, `lang <en|fr>`, `gui`, `git log --career`, `geo`, `solve [n]`, `hint`, `answer <value>`, `reveal`, `history`, `echo`, `sudo` (joke), `exit` (suggests `gui`), `found` (shows discovery list).

**Behavior:** Tab autocomplete for commands, flags and paths. Up/Down history (persisted in `localStorage`, try/catch-wrapped). `Ctrl+L` clears, `Ctrl+C` cancels. Unknown commands print a helpful suggestion (nearest command). Every output is plain text plus a few clickable tokens (paths and links).

**Zero-friction layer (critical for mobile):** a pill row under the prompt: `[ ls ] [ competitions ] [ projects ] [ cv ] [ contact ] [ gui ]`. Tapping runs the command. On mobile use `autocapitalize="off" autocorrect="off" spellcheck="false" inputmode="text"` and keep the input above the keyboard.

**`neofetch`:** ASCII art of a triangle with its circumscribed circle and nine-point circle (editable in `src/data/ascii/neofetch.txt`), plus computed fields: `Edu: ENSIA, AI Engineering (3rd year)`, `Olympiad team since: Feb 2023` and an uptime computed from that date, `Roles: coach · organizer · committee`, `Langs: ar fr en`, `Stack: C++ Python Dart …`. All fields come from data.

**`git log --career`:** an ASCII branch graph. `main` = education, branch `olympiad` = contests, branch `coaching` = coaching and organizing, with merges where roles overlap. One "commit" per data entry (short hash derived from the entry id, date, message = title). The GUI mode shows the same data as a vertical timeline in the same typographic style.

**Easter-egg rules:** `sudo` replies `mohamed is not in the sudoers file. This incident will be reported to the Problem Selection Committee.` `rm -rf /` replies `read-only filesystem. Also: coaches do not delete things, they give hints.` Add 5 to 6 more of similar spirit. Counter = number of distinct discoveries (list: neofetch, git log, solve a puzzle, drag the geometry, switch theme, `ls -a` secrets, `sudo`, a hidden `man man`). **No content is ever gated behind a discovery.**

## 7. Three signature features (the "award-winning" part)

### 7.1 One data file drives everything
`src/data/entries.json` plus `src/data/i18n/en.json` and `fr.json` (validated with zod at build time) feeds the man page, the shell, the palette, `neofetch`, `git log`, the JSON-LD, the OG image text and the CV. Editing one entry updates all of them. Stats shown on the hero are **computed** (counts by role, years active), never typed in.

### 7.2 Live Euclidean geometry as the visual identity
In the hero (and fullscreen with the `geo` command) render an SVG construction: triangle ABC with draggable vertices (pointer events plus arrow-key control on focused vertices), its circumcircle, the nine-point circle, the Euler line and the centroid, orthocenter and circumcenter, all computed live in TypeScript with no libraries. Show a small live readout: `R = 4.12 · nine-point radius = R/2 = 2.06`. On load, animate the construction step by step (compass-and-straightedge feel) in about 2.5s. Reduced motion: show it complete. Provide an `aria-label` and a text description. This is the signature image of the site; keep it elegant and uncluttered, using only theme tokens.

### 7.3 The coach's hint ladder (not a pass/fail puzzle)
`solve 1` prints a problem. `hint` reveals the next of 3 graded hints (hint 1 = a nudge toward the idea, hint 2 = the key lemma, hint 3 = the near-solution step). `answer <value>` checks the final answer. `reveal` shows the full solution with a short "Coach's note". This shows how he teaches, which is the point. Problems live in `src/data/puzzles.json` (statements, hints and solutions in English and French); math rendered with KaTeX in GUI mode and Unicode in the shell. Seed with these three classics (mark `source: "classic"`; never present them as problems the owner wrote or set; the owner may swap in a different set later):

1. *Find the smallest positive integer n such that n! ends in exactly 10 zeros.* Answer **45**. Hints: (1) a trailing zero needs a factor 2 and a factor 5; (2) factors of 2 are plentiful, so count factors of 5; (3) use Legendre: ⌊n/5⌋ + ⌊n/25⌋ + … and find when the count first reaches 10. Solution check: for n = 45, the count is 9 + 1 = 10; for n = 44 it is 8 + 1 = 9.
2. *How many ordered pairs (a, b) of positive integers satisfy ab = 360?* Answer **24**. Hints: (1) factor 360 = 2³ · 3² · 5; (2) each divisor a fixes b = 360 / a; (3) count divisors: (3+1)(2+1)(1+1) = 24.
3. *In a triangle the nine-point circle has radius 5. What is the circumradius?* Answer **10**. Hints: (1) the nine-point circle passes through the midpoints of the sides; (2) a homothety centered at the centroid with ratio −1/2 sends A, B, C to those midpoints; (3) so it sends the circumcircle to the nine-point circle, and the radius is R/2.

## 8. Content: data model and seed

### Schema (TypeScript / zod)

Structure and text are separate so both languages always share the same facts.

```ts
// src/data/entries.json — language-neutral facts
type Role = 'contestant'|'observer'|'organizer'|'committee'|'coach'
          |'corrector'|'trainer'|'invigilator'|'participant'|'founder'|'manager'|'contributor';
type Status = 'verified'|'self-reported'|'needs-details';

interface Entry {
  id: string;                          // slug, the key used in the i18n files
  kind: 'competition'|'experience'|'education'|'project'|'community'|'repo';
  org: string;
  role?: Role;                         // required when kind === 'competition'
  start?: string;                      // 'YYYY-MM' or 'YYYY'
  end?: string | 'present';
  location?: string;
  tags?: string[];                     // tech tags, used by `projects --tech`
  links?: { label: string; url: string }[];
  evidence?: string[];                 // files that exist under /public/certs
  evidenceSlot?: string;               // planned file path; render a link ONLY once the file exists
  source?: string;                     // where a number or claim came from
  featured?: boolean;
  status: Status;
  cv?: boolean;                        // include in the CV
}

// src/data/i18n/en.json and fr.json — text, keyed by entry id
interface EntryText { title: string; summary: string; bullets?: string[]; highlight?: string; }
```
UI strings, shell messages, help text, easter eggs and section headings live in `src/data/i18n/ui.en.json` and `ui.fr.json`.

**Integrity rules (enforce in the build; these protect the owner):**
1. `verified` = backed by a document (certificate, report, README, LinkedIn export). Render normally.
2. `self-reported` = stated by the owner, no document yet. Render in production with a small muted `self-reported` tag next to the claim. Use the wording in the data **exactly**; never upgrade, round up or embellish it.
3. `needs-details` = never rendered in production (dev shows a `[?]` badge). Nothing here may appear in the CV or JSON-LD.
4. Every number, rank or count needs a `source`. Hero stats are computed from `verified` entries only.
5. Titles appear exactly as in the data. Never use "President", "directed the organization of", "led the national team", "decision-making authority" or any other authority or ownership claim that is not in the data. The owner is **Head of External Relations**, not President.
6. Never claim that the owner set, wrote or authored olympiad problems. The certified committee roles ("Problem Selection Committee member") may be shown exactly as the certificates word them, and nothing more.
7. Role tags are part of the design (`contestant`, `committee`, `coach`, `organizer`, `corrector`, `trainer`, `observer`, `invigilator`). Participation is shown as participation: no medal wording anywhere.
8. Certificate links appear only when the file exists in `/public/certs`. A missing certificate must never produce a broken link or a "coming soon" label.
9. **Language parity:** every entry id and every UI key must exist in both `en` and `fr`, or the build fails. French must carry the same facts, numbers and tags as English, never more or less.

### Identity and contact
- Name: **Mohamed Boukra**. Arabic: **محمد بوكرع** (footer and a quiet detail in the hero). Certificates also spell it "Boukra Mohamed" and "Bokraa"; keep the canonical form above.
- Location: Algiers (Bordj El Bahri), Algeria.
- Public email: `mohamed.boukra@ensia.edu.dz`.
- Public phone, **owner's explicit choice**: `[phone removed]` (local form `[phone removed]`). Render it **click-to-reveal** (a `[ show phone ]` button that injects it client-side, plus `tel:` after reveal), never in the static HTML or JSON-LD, stored in the data file in an encoded form (for example base64) so a public repo does not expose it as plain text, available through `contact` and `contact --copy`, and printed on the CV. The owner confirmed this number; it replaces the old CV's `[phone removed]`.
- Links: GitHub `https://github.com/Mohamed-Boukra`, LinkedIn `https://www.linkedin.com/in/mohamed-boukra-03946a361/` (confirmed by the owner).
- Languages spoken: Arabic (native), English (proficient), French (proficient). The site itself is built in English and French.

### Description copy (seed; improve the wording but add no new facts)
1. Third-year AI engineering student at ENSIA, Algiers, with a competition-mathematics background: inequalities, number theory, combinatorics and Euclidean geometry.
2. Active in the Algerian olympiad community since 2023: first on the math and informatics olympiad teams, now as a coach, organizer and member of problem selection committees, and Head of External Relations at the Algerian Mathematical Olympiad.
3. Builds between the math and the machines: mobile and backend software, applied AI, and a long-running interest in the mathematical foundations of AI.

### Seed entries

**Education**
- `ensia` — École Nationale Supérieure en Intelligence Artificielle (ENSIA), Algiers. Engineer's degree in Artificial Intelligence, Sept 2024 to Jun 2029 (expected). Third year. Coursework: Data Structures & Algorithms (DSA1/DSA2), OOP, Linux Systems Administration, Discrete Structures, Advanced Mathematics (Algebra, Analysis, Statistics & Probability), Databases, Mathematical Logic, Web Development. `verified`
- `bac` — Algerian Baccalaureate in Mathematics, 2024, with honors, 18.53/20. `verified`

**Experience** (reverse-chronological; `self-reported` items carry the tag)
- `amo-external-relations` — Head of External Relations Department, Algerian Mathematical Olympiad, Sept 2026 to present. `verified` (LinkedIn). Render the title and dates only until the owner supplies details.
- `amo-coach` — Math Olympiad Coach and Staff, Algerian Mathematical Olympiad, Jun 2024 to present; earlier Math Olympiad Team Member, Feb 2023 to Jun 2024. `verified` (LinkedIn). Bullet: "Coached 100+ high school students for national and international mathematics competitions." (`self-reported`, source: owner)
- `aoi` — Informatics Olympiad Team Member (Sept 2023 to present) and Coach (Oct 2024 to present), Algerian Olympiad in Informatics. `verified` (LinkedIn). Bullets (`self-reported`, source: owner): "Mentored and coached 50+ students in algorithms, data structures and problem-solving techniques." and "Coordinated on-site selection tests and training camps." Do **not** add anything about problem setting.
- `almo-2025` — Algerian Mathematical Olympiad, 2nd edition, 21 June to 8 July 2025: **organizer, corrector, problem-selection committee member and coach** (four certificates, Ministry of National Education, 6 July 2025). `verified`. Optional bullet (`self-reported`, source: owner, event-level fact): "National finals with 200+ participants."
- `aoa-trainer` — Trainer, 2025 Rising Stars Online Training Program, African Olympiad Academy, March to July 2025, remote. `verified` (certificate). Optional bullet (`self-reported`, source: owner): "Students from 10+ African countries." Do **not** write "Lecturer" or "2025 to present"; the certificate says Trainer, March to July 2025.
- `a2sv` — Computer Science Trainee (part-time), A2SV (Africa to Silicon Valley), Jan 2026 to Aug 2026. `verified` (LinkedIn). A2SV is a non-profit that provides free software-engineering training to top African students, with a focus on algorithms, data structures and competitive problem solving (source: A2SV's website). Skills listed on LinkedIn: C++, Data Structures. Bullet (`self-reported`, source: owner): "Consistently ranked 2nd in my group in the weekly contests." Link the `A2SV_Problems` repo. Do not invent program details beyond these.
- `naoi-2025` — 1st North African Olympiad in Informatics, 19 April 2025: **problem-selection committee member** and **invigilator** (two certificates). `verified`. (The CV also claims "organizer and problem tester": keep that as a separate `needs-details` entry, hidden.)

**Competitions (the ledger; role tag in brackets; participation only, no medals)**
- `ofm-2024` — 5th Olympiade Francophone de Mathématiques, Senior, 23 to 24 March 2024, **[contestant]** for Algeria. Evidence: certificate. `verified`.
- `emc-2023` — 12th European Mathematical Cup, Senior, 9 to 17 December 2023, **[contestant]**. Evidence: certificate of attendance. `verified`. (The old CV says 2024; the certificate says 2023.)
- `igo-2023` — 10th Iranian Geometry Olympiad, held 20 October 2023, **[contestant]**. Evidence: certificate. `verified`. Year confirmed by the official edition numbering.
- `bmo-2024` — Balkan Mathematical Olympiad 2024, **[contestant]**. `self-reported` (his LinkedIn also lists a participation certificate). `evidenceSlot: certs/bmo-2024.pdf`: the owner will add the file later; the link appears automatically once it exists.
- `almo-contestant` — Algerian Mathematical Olympiad, **[contestant]**. `self-reported`. Use exactly: "Ranked among the top participants in the national round." No exact rank, no year until the owner supplies them.
- `ofm-2026-observer` — 7th Olympiade Francophone de Mathématiques, 28 to 29 March 2026, Senior category, **[observer]**. Evidence: certificate (ADAM-Maths). `verified`.
- The NAOI 2025 and ALMO 2025 roles above also appear in this ledger with their role tags.
- **Removed on purpose:** GCPC. Do not include it anywhere, including the CV.

**Projects: Software (featured, in this order)**
1. `bea-kyc` — **BEA Digital KYC: zero-trust AI biometric onboarding and authentication.** Built at **TechnoCraft 2026** (2nd edition), an industry-challenge hackathon organized by GDG On Campus ENSIA in partnership with Banque Extérieure d'Algérie, 26 to 28 November 2026, ENSIA, Algiers. `highlight: "2nd place (runner-up)"`, `status: self-reported`: the owner has only the participation certificate (dated 30 Nov 2026, `certs/technocraft-2026.jpg`) and no placement proof, so the placement always shows the `self-reported` tag. Team project, **team of 4**. Describe the system at team level ("built by a team of four"); do not claim individual authorship of specific parts. No BEA logos or trademarks.
   - Summary: end-to-end mobile KYC and biometric authentication for remote banking onboarding against the Algerian biometric ID card, designed to resist printed-photo, screen-replay, frame-injection and duplicate-account attacks.
   - Architecture: a zero-trust split. The Android client (Flutter and Google ML Kit) is only a guided capture assistant and never makes trust decisions; a CUDA-accelerated FastAPI backend runs a 7-stage short-circuiting pipeline: single-use challenge, image quality gate, randomized active liveness, screen-flash reflection check, passive anti-spoofing ensemble, same-session frame consistency, then 1:1 ArcFace matching with 1:N duplicate detection.
   - On-device: ID-card scanner with anti-tampering checks, ICAO 9303 MRZ parser with check-digit validation, and a live-selfie state machine.
   - Privacy and fraud controls: selfies processed in RAM only and purged; face templates encrypted with AES-256-GCM bound to the user; tiered failure escalation with cooldowns and a human review path; a live "AI X-Ray" telemetry view; Arabic (RTL), French and English UI.
   - Metrics (`self-reported`, source: team brief): LFW benchmark 10-fold accuracy 99.83% ± 0.20%, EER 0.30%, 0.00% false acceptance at the 0.45 cosine threshold, 11.8 ms mean GPU latency per image.
   - Tags: Flutter, Dart, Google ML Kit, FastAPI, ONNX Runtime (CUDA), InsightFace (SCRFD + ArcFace), MediaPipe, MiniFASNet, Supabase (PostgreSQL + pgvector).
2. `exam-scheduler` — **Intelligent University Exam Scheduling System**, ENSIA Introduction to AI course project, Spring 2026, team of 6. `verified` (project report). Owner's part: CSP and Genetic Algorithm solvers, collection of the ENSIA dataset, and the website backend.
   - Four solvers under one evaluation framework: Greedy (degree-ordered constructive), CSP (MRV and forward checking), A*, and a Genetic Algorithm (PMX crossover, elitism, tournament selection).
   - Locally built ENSIA dataset: 780 students, 29 exams (Semester 1) and 26 (Semester 2), 3 rooms, 10 timeslots, about 22% conflict density. Also tested on 20 external benchmark instances (11 Toronto, 2 Melbourne, 7 synthetic).
   - Web app: FastAPI backend streaming progress via Server-Sent Events, and a vanilla-JS single-page app with a Master Schedule grid and three student-conflict heatmaps.
   - Findings: all four solvers reached 100% coverage with zero hard-constraint violations on both semesters; Greedy was fastest and gentlest on student day-load, CSP and GA converged to near-identical fitness, and A* was fast but packed exams into early days. **Do not state any solver time budget** (the report is inconsistent about it).
   - Tags: Python, FastAPI, Pydantic, SSE, JavaScript, Genetic Algorithms, CSP, A*.
3. `notibac` — **NotiBac**: a Flutter app that pops interactive flip-card flashcards over whatever Android app you are using, to help baccalaureate students memorize history dates. `verified` (README). Link: `https://github.com/Mohamed-Boukra/NotiBac` (APK on the Releases tab, MIT license).
   - Customizable lists, popup position, frequency (5 minutes to 2 hours), Do-Not-Disturb hours, 7-step interactive onboarding, three default Baccalaureate history units.
   - Native Kotlin layer: `WindowManager` system overlay, a foreground service and scheduler; settings are read directly from Flutter's shared-preferences file on the native side, so popups keep working even when the Flutter engine is not running.
   - Tags: Flutter, Dart, Kotlin, Android.
4. `afrah` — **Afrah**: a cross-platform mobile marketplace for weddings in Algeria, built for the Mobile Development module at ENSIA. `verified` (owner's project description). It connects couples with wedding venues and service providers (decorators, bridal boutiques, luxury car rental), replacing fragmented social-media searches with one structured platform.
   - Guest-first: browse without an account; filter venues and services by wilaya, commune, guest capacity, price range and date availability; availability calendars and map previews; save favorites; contact owners in one tap by phone or WhatsApp.
   - Business owners get an authenticated portal to publish and manage multi-step listings, photo galleries and availability.
   - Engineering: Flutter with a modular, component-driven architecture and shell-based navigation; a centralized theme (burgundy, dusty rose, ivory); `Provider` for state (auth, search filters, favorites); `easy_localization` with Arabic, English and French and automatic right-to-left layouts; Firebase Authentication, Cloud Firestore and Firebase Storage; `url_launcher` deep links for calls and pre-filled WhatsApp messages.
   - Tags: Flutter, Dart, Firebase, Provider, easy_localization. Team size and the owner's individual part are not stated: describe it as a course project and do not claim individual authorship.
5. `jibli-m3ak` — **JibliM3ak**: a platform connecting buyers in Algeria with travelers worldwide to transport items safely and transparently. `verified` (README). Front-end team project (team of 4). The owner built the **dashboard, trip-announcement and item-request pages**. Do not claim the messaging, login, profile or backend work (teammates built those).
   - Features of the platform: sign-up and login with validation, profile completion, a dashboard with filtering and search, request and trip announcements, messaging, transaction history, dark mode.
   - Tags: HTML, CSS, Tailwind CSS, JavaScript, Leaflet, flatpickr. Link: the `JibliM3ak` repo.
6. `library-management` — **Library Management System** (C++ with a Qt GUI, in development). `needs-details` (candidate; confirm to feature).

**Projects: Community (`kind: community`, all `self-reported`, source: owner; dates as the owner requested)**
- `bac-world` — **Co-founder, BAC World**: an academic community for Algerian baccalaureate students, 2024 to 2026. Optional figure (`self-reported`): "1,000+ members".
- `academic-horizon-hub` — **Co-owner and one of the first co-managers, Academic Horizon Hub**: an academic community sharing opportunities and guidance, 2024 to 2026. Optional figure (`self-reported`): "1,000+ members".
- `amo-discord` — **Contributor, AMO Discord server**: helped with the Algerian Mathematical Olympiad's Discord server, 2026. Do not say "administered" or "developed".

**Projects: also on GitHub (`kind: repo`, `verified` from the owner's repo list; show name, language, link only)**
`LudoLho` (Dart), `dragonpedia` (Dart), `mobile-backend-flask` (Python), `OOP-ENSIA-Labs` (C++), `ensia-math-sols` (TeX), `ensia-linear-algebra-sols` (TeX), `A2SV_Problems` (Python). Leave out: `simple_flutter_to_do_app`, `notifbac`, `notibac-website`, `mm` and the profile repo **[CONFIRM]**.

**Skills (grouped, no bars or percentages)**
- Languages: C++, Python, Dart, JavaScript, HTML, CSS, Kotlin (Android native, via NotiBac).
- Mobile and backend: Flutter, Firebase, FastAPI.
- Tools: Git, Linux (CLI), LaTeX, Qt, Tailwind CSS.
- Systems: RISC-V.
- Familiar (learning): Docker. Show it in its own "Familiar" group, not next to the main stack.
- Possible extras to add only after the owner confirms: Flask, PHP **[CONFIRM]**.

**Interests:** competitive chess; philosophy, especially logic and reasoning; hiking; AI and mathematical puzzles.

**Hero stats (computed, max 4, `verified` entries only):** certificates on record, distinct roles held, years on the olympiad team (from Feb 2023), olympiad editions served in a non-contestant role. Never hand-type a number.

**Certificate files** to place in `public/certs/` (rename from `source-materials`): OFM 2024 (`Diplome_-_ALG_-_Boukra_-_Participation.pdf`), IGO (`Igo_certificat_Mohamed_Boukra.pdf`), NAOI committee (`Mohamed_Boukra_NAOI_participation_certaficate_april_2025.pdf`), NAOI invigilator (`..._NAOI_invigilator_certaficate_april_2025.pdf`), AOA trainer (`Mohamed_BOUKRA.pdf`), EMC (`Mohamed_Bokraa.pdf`), OFM 2026 observer (`ofm.png`), TechnoCraft participation (`Mohamed_Boukra.jpg`), and the four `ALMO_Certifs*.pdf` files. Identify each ALMO file by its Arabic text: `كمصحح` = corrector, `كمنظم` = organizer, `عضو في لجنة انتقاء المسائل` = selection committee, `كمدرّب` = trainer/coach. Do not publish `Boukra_Mohamed.png` (GCPC).

## 9. CV pipeline

- Generate `cv.en.tex` and `cv.fr.tex` from `entries.json` and the matching `i18n` file, using only entries with `cv: true` and `status` of `verified` or `self-reported` (self-reported claims get a small dagger and a footnote line: "† stated by the author"). Template in `cv/template.tex`, script `npm run cv`.
- Layout: A4, **max 2 pages**, serif body, mono small-caps section labels echoing the site. Order: header (name, ENSIA email, phone, GitHub, LinkedIn, site URL + small QR code), 2-line summary, Education, Experience (leadership, coaching, organizing), Competitions (grouped by role, one line each), Projects (4 to 5, including the TechnoCraft 2026 runner-up project), Skills, Languages. Footer: `Generated from <site url> on <date>`.
- CI compiles with `xu-cheng/latex-action` (or `latexmk`) and publishes `/Mohamed_Boukra_CV_en.pdf` and `/Mohamed_Boukra_CV_fr.pdf` (French via `babel`). Commit the last good PDF too so local dev works. Also add a `/cv` print stylesheet fallback.
- `cv --download`, the SYNOPSIS `--cv` link and the header button all serve the PDF in the **current site language**; `cv --download --lang fr|en` forces one.

## 10. Accessibility, SEO, quality

- Real semantic HTML, one `h1`, landmark regions, visible focus rings, skip link, full keyboard access to every control (including the geometry vertices).
- The shell uses `role="log"` with `aria-live="polite"` for output and a labelled input. Provide a text alternative for the geometry.
- 44px minimum touch targets. Works at 320px wide. Prints cleanly.
- Metadata: title, description, canonical URL, Open Graph and Twitter card (generate a 1200×630 image at build time from tokens: name, tagline, the triangle and circles motif), JSON-LD `Person` (verified entries only), `robots.txt`, sitemap.
- Correct `lang` attribute per page, `hreflang` alternates, localized metadata and JSON-LD `inLanguage`. Arabic is out of scope now, but do not hard-code left/right so RTL can be added later.

## 11. Milestones and acceptance

Run build, lint, tests and screenshots (390px and 1440px, both themes) after each milestone, and write a short entry in `docs/CHANGELOG.md`. Do not wait for review between milestones unless blocked.

- **M0 Foundation:** Astro + TS strict, i18n structure (EN/FR), repo structure, zod schema, seed data, integrity rules and EN/FR parity check enforced, CI skeleton.
- **M1 Man page (GUI):** all sections, tokens, both themes, responsive TOC, gutter, status bar, role-filterable ledger, certificate links.
- **M2 Shell core:** virtual FS, parser, history, Tab completion, pills, all non-game commands, mobile bottom sheet.
- **M3 Mode switching and language:** View Transitions morph, `~` handling, command palette, hash routes, EN/FR routing and toggle, first French draft plus `fr.review.json`.
- **M4 Geometry:** the live construction in hero and `geo`.
- **M5 Delight:** `neofetch`, `git log --career`, hint-ladder puzzles, easter eggs, discovery counter.
- **M6 CV:** LaTeX generation (EN and FR), CI build, download wiring.
- **M7 Quality:** accessibility audit (axe, no serious violations), performance budgets, SEO, OG image.
- **M8 Ship:** GitHub Pages deployment, README (how to edit one data file and rebuild), `OPEN_QUESTIONS.md`.

**Tests:** Vitest for the command parser, filesystem, data validators, EN/FR key parity and geometry math (nine-point radius equals R/2 within epsilon for random triangles). Playwright smoke tests: page loads with JS disabled in both languages, the EN/FR toggle keeps the mode and the hash, `~` opens the shell, `ls` runs, Tab completes, `solve 1` → `hint` → `answer 45` succeeds, GUI/CLI toggle works, theme persists, CV link returns a PDF.

## 12. Anti-patterns (do not do these)

No matrix rain, no green-on-black hacker cliché, no fake boot sequence longer than 600ms, no emoji in the UI, no stock gradient cards, no lorem ipsum, no auto-playing audio, no cookie banner, no locked or gated content, no unverified numbers, no plain-text phone number in the HTML (click-to-reveal only), no claim or wording that is not in the data file, no copying anything from the reference site (including its titles, bullets and numbers), no heavy animation libraries, no CMS.

## 13. Final deliverables

A deployed-ready repo, a passing CI pipeline, the generated CV PDFs (English and French), `README.md`, `docs/CHANGELOG.md`, `src/data/i18n/fr.review.json` (every French string for the owner to proofread), and `OPEN_QUESTIONS.md` listing every **[CONFIRM]** default you used, every `self-reported` or `needs-details` entry, and anything you could not verify from the source materials.


=== OPEN_QUESTIONS.md ===
# Open Questions & Confirmations

This file collects every `[CONFIRM]` default used, every `self-reported` or `needs-details` entry, and items requiring owner review.

## 1. `[CONFIRM]` Defaults Applied
- **Custom domain:** Defaulted to `https://mohamed-boukra.github.io/` (no custom domain configured). Update `site` in `astro.config.mjs`, `src/data/identity.json`, `public/robots.txt`, and `src/pages/index.astro` if a custom domain is added.
- **Excluded GitHub repositories:** Left out `simple_flutter_to_do_app`, `notifbac`, `notibac-website`, `mm`, and the GitHub profile repo as requested.
- **Optional skill extras (`Flask`, `PHP`):** Not added to `src/data/identity.json` pending owner confirmation.
- **Candidate project `library-management`:** Kept as `status: "needs-details"` (hidden in production) pending confirmation to feature.

## 2. `needs-details` Entries (Hidden in Production)
- `naoi-2025-organizer-tester`: 1st North African Olympiad in Informatics — Organizer & Problem Tester (from earlier CV; awaiting supporting certificate details).
- `library-management`: Library Management System in C++/Qt (in development).

## 3. `self-reported` Entries & Bullets (Tagged in Production & Marked `†` on CV)
- `amo-coach` bullet: *"Coached 100+ high school students for national and international mathematics competitions."* (source: owner)
- `aoi` bullets: *"Mentored and coached 50+ students in algorithms, data structures and problem-solving techniques."* and *"Coordinated on-site selection tests and training camps."* (source: owner)
- `almo-2025` bullet: *"National finals with 200+ participants."* (source: owner)
- `aoa-trainer` bullet: *"Students from 10+ African countries."* (source: owner)
- `a2sv` bullet: *"Consistently ranked 2nd in my group in the weekly contests."* (source: owner)
- `bmo-2024`: Contestant at Balkan Mathematical Olympiad 2024 (`evidenceSlot: "certs/bmo-2024.pdf"` — add the PDF to `public/certs/bmo-2024.pdf` to activate the link automatically).
- `almo-contestant`: *"Ranked among the top participants in the national round."* (no exact rank or year yet).
- `bea-kyc`: Highlight *"2nd place (runner-up) at TechnoCraft 2026"* and LFW/EER/latency metrics (source: team brief; participation certificate on record).
- `bac-world`: Co-founder, 2024–2026, *"1,000+ members."* (source: owner)
- `academic-horizon-hub`: Co-owner and early co-manager, 2024–2026, *"1,000+ members."* (source: owner)
- `amo-discord`: Contributor, AMO Discord server, 2026 (source: owner).

## 4. Items to Proofread / Verify
- **French copy:** All French strings are collected in `src/data/i18n/fr.review.json` for owner proofreading.
- **Local LaTeX compilation:** `pdflatex`/`xelatex` was not installed in the local Windows environment, so committed fallback PDFs (`public/Mohamed_Boukra_CV_en.pdf` and `public/Mohamed_Boukra_CV_fr.pdf`) were rendered from `/en/cv/` and `/fr/cv/`. GitHub Actions CI compiles `cv/cv.en.tex` and `cv/cv.fr.tex` directly via `xu-cheng/latex-action@v3`.


=== package.json ===
{
  "name": "portfolio",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "type": "module",
  "scripts": {
    "dev": "astro dev",
    "build": "tsx scripts/validate-data.ts && tsx scripts/generate-fr-review.ts && tsx scripts/generate-og.ts && astro build",
    "preview": "astro preview",
    "validate": "tsx scripts/validate-data.ts",
    "fr-review": "tsx scripts/generate-fr-review.ts",
    "cv": "tsx scripts/generate-cv.ts",
    "test": "vitest run",
    "test:e2e": "playwright test",
    "typecheck": "astro check && tsc --noEmit",
    "lint": "tsc --noEmit"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "dependencies": {
    "@fontsource-variable/jetbrains-mono": "^5.3.0",
    "@fontsource-variable/newsreader": "^5.3.0",
    "astro": "^7.3.8",
    "katex": "^0.19.1",
    "zod": "^4.6.7"
  },
  "devDependencies": {
    "@axe-core/playwright": "^4.14.1",
    "@playwright/test": "^1.65.1",
    "@resvg/resvg-js": "^2.6.2",
    "@types/katex": "^0.16.8",
    "@types/node": "^26.6.11",
    "eslint": "^10.16.0",
    "tsx": "^4.23.15",
    "typescript": "^7.0.2",
    "vitest": "^5.1.2"
  }
}


=== playwright.config.ts ===
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 30000,
  use: {
    baseURL: 'http://127.0.0.1:4321',
  },
  webServer: {
    command: 'npx astro preview --host 127.0.0.1 --port 4321',
    port: 4321,
    reuseExistingServer: !process.env.CI,
    timeout: 30000,
  },
});


=== README.md ===
# mohamed(1) — Mohamed Boukra's Portfolio

A bilingual (English / French) personal portfolio styled as a living Unix manual page (`man mohamed`) with an interactive drop-down CLI shell, live Euclidean geometry construction, classic math puzzles, and an automated LaTeX CV pipeline.

## Quick start

```bash
npm install
npm run dev
```

## Single source of truth: editing content

All sections (GUI man page, CLI virtual filesystem, command palette, `neofetch`, `git log --career`, JSON-LD, and LaTeX CVs) are generated from one data layer:

- `src/data/entries.json` — language-neutral facts (`id`, `kind`, `org`, `role`, `start`, `end`, `tags`, `links`, `evidence`, `status`, `cv`).
- `src/data/i18n/en.json` — English titles, summaries, and bullets keyed by entry `id`.
- `src/data/i18n/fr.json` — French titles, summaries, and bullets keyed by entry `id`.
- `src/data/i18n/ui.en.json` & `src/data/i18n/ui.fr.json` — UI strings, shell messages, help text, and section headings.
- `src/data/identity.json` — contact details (phone stored base64-encoded), skills, interests, and languages.
- `src/data/puzzles.json` — classic math puzzles for `solve` / `hint` / `answer`.

After editing any data file, run:

```bash
npm run validate    # Zod schema, EN/FR key parity, evidence file existence, integrity rules
npm run cv          # Regenerates cv/cv.en.tex and cv/cv.fr.tex
npm run build       # Validates data, updates fr.review.json, generates OG images, builds dist/
```

## Scripts

- `npm run dev` — start Astro dev server
- `npm run validate` — validate schema, EN/FR parity, and integrity rules
- `npm run cv` — generate `cv/cv.en.tex` and `cv/cv.fr.tex`
- `npm run lint` — TypeScript strict check (`tsc --noEmit`)
- `npm test` — run Vitest unit tests (data integrity, shell parser/VFS, triangle geometry)
- `npm run test:e2e` — run Playwright smoke, accessibility (axe), and screenshot tests
- `npm run build` — full production static build into `dist/`

## Deployment

The site is pure static HTML/CSS/JS (`output: 'static'`) with no host-specific APIs.

### GitHub Pages (Primary)

1. Push to `main`.
2. `.github/workflows/ci.yml` validates data, compiles `cv/cv.en.tex` and `cv/cv.fr.tex` using `xu-cheng/latex-action@v3`, runs lint + Vitest + Astro build, and deploys `dist/` to GitHub Pages (`https://mohamedboukra.cv/`).
3. In repository **Settings → Pages**, set **Source** to **GitHub Actions**.

### Vercel / Render / Netlify (Static Site)

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node version:** 22
- If deploying under a subpath, set `site` and `base` in `astro.config.mjs`.


=== scripts\check-budgets.ts ===
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const distDir = path.resolve(process.cwd(), 'dist');

function gzipSize(filePath: string): number {
  const buf = fs.readFileSync(filePath);
  return zlib.gzipSync(buf, { level: 9 }).length;
}

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

const files = walk(distDir);
const enHtml = path.join(distDir, 'en/index.html');
const cssFiles = files.filter((f) => f.endsWith('.css') && !f.includes('shell'));
const jsFiles = files.filter((f) => f.endsWith('.js'));

const htmlGz = gzipSize(enHtml);
const cssGz = cssFiles.reduce((acc, f) => acc + gzipSize(f), 0);

// Shell chunk is the largest lazy-loaded runtime chunk (excluding fonts)
const jsEntries = jsFiles.map((f) => ({
  name: path.relative(distDir, f),
  gz: gzipSize(f),
}));

const totalInitialGz = htmlGz + cssGz + jsEntries.filter((j) => !j.name.includes('runtime')).reduce((a, b) => a + b.gz, 0);
const shellChunkGz = jsEntries.filter((j) => j.name.includes('runtime')).reduce((a, b) => a + b.gz, 0);

console.log(`Initial HTML (en): ${(htmlGz / 1024).toFixed(2)} KB gz`);
console.log(`Initial CSS: ${(cssGz / 1024).toFixed(2)} KB gz`);
for (const j of jsEntries) {
  console.log(`JS ${j.name}: ${(j.gz / 1024).toFixed(2)} KB gz`);
}
console.log(`Total initial (HTML + CSS + initial JS): ${(totalInitialGz / 1024).toFixed(2)} KB gz (budget <= 120 KB)`);
console.log(`Shell chunk: ${(shellChunkGz / 1024).toFixed(2)} KB gz (budget <= 60 KB)`);

if (totalInitialGz > 120 * 1024) {
  console.error('BUDGET EXCEEDED: initial bundle > 120 KB gzipped');
  process.exit(1);
}
if (shellChunkGz > 60 * 1024) {
  console.error('BUDGET EXCEEDED: shell chunk > 60 KB gzipped');
  process.exit(1);
}
console.log('Performance budgets OK.');


=== scripts\generate-cv.ts ===
import fs from 'node:fs';
import path from 'node:path';
import { getIdentity, getResolvedEntries, getUi, type Locale, type ResolvedEntry } from '../src/lib/data';
import { formatDateRange } from '../src/lib/format';
import { sortReverseChrono } from '../src/lib/career';

function texEscape(str: string): string {
  return str
    .replace(/\\/g, '\\textbackslash{}')
    .replace(/&/g, '\\&')
    .replace(/%/g, '\\%')
    .replace(/\$/g, '\\$')
    .replace(/#/g, '\\#')
    .replace(/_/g, '\\_')
    .replace(/\{/g, '\\{')
    .replace(/\}/g, '\\}')
    .replace(/~/g, '\\textasciitilde{}')
    .replace(/\^/g, '\\textasciicircum{}')
    .replace(/±/g, '$\\pm$');
}

function decodeB64(b64: string): string {
  return Buffer.from(b64, 'base64').toString('utf8');
}

function renderEntryLatex(entry: ResolvedEntry, lang: Locale): string {
  const dagger = entry.status === 'self-reported' ? '$^\\dagger$' : '';
  const date = formatDateRange(entry.start, entry.end, lang);
  const title = `${texEscape(entry.text.title)}${dagger}`;
  const orgLine = `${texEscape(entry.org)}${entry.location ? ` · ${texEscape(entry.location)}` : ''}`;
  const lines: string[] = [];
  lines.push(`\\noindent\\textbf{${title}} \\hfill {\\small\\ttfamily ${texEscape(date)}}\\\\`);
  lines.push(`{\\small\\itshape ${orgLine}}\\\\`);
  lines.push(`${texEscape(entry.text.summary)}`);

  if (entry.text.bullets?.length) {
    lines.push('\\begin{itemize}');
    for (const b of entry.text.bullets) {
      if (typeof b === 'string') {
        lines.push(`  \\item ${texEscape(b)}`);
      } else {
        const bDagger = b.status === 'self-reported' ? '$^\\dagger$' : '';
        lines.push(`  \\item ${texEscape(b.text)}${bDagger}`);
      }
    }
    lines.push('\\end{itemize}');
  }
  lines.push('\\vspace{4pt}');
  return lines.join('\n');
}

function generateForLang(lang: Locale): string {
  const template = fs.readFileSync(path.resolve(process.cwd(), 'cv/template.tex'), 'utf8');
  const identity = getIdentity();
  const ui = getUi(lang);
  const entries = getResolvedEntries(lang).filter((e) => e.cv && e.status !== 'needs-details');

  const education = entries.filter((e) => e.kind === 'education').sort(sortReverseChrono);
  const experience = entries.filter((e) => e.kind === 'experience').sort(sortReverseChrono);
  const competitions = entries.filter((e) => e.kind === 'competition').sort(sortReverseChrono);
  const projects = entries.filter((e) => e.kind === 'project');

  const phone = decodeB64(identity.phoneB64);
  const babel = lang === 'fr' ? '\\usepackage[french]{babel}' : '\\usepackage[english]{babel}';
  const summary = `${ui.description[0]} ${ui.description[1]}`;

  const compLines = [
    '\\begin{itemize}',
    ...competitions.map((c) => {
      const d = formatDateRange(c.start, c.end, lang);
      const role = c.role ? `[${ui.roles[c.role]}]` : '';
      const dag = c.status === 'self-reported' ? '$^\\dagger$' : '';
      return `  \\item \\textbf{${texEscape(c.text.title)}} {\\small\\ttfamily ${texEscape(role)}}${dag} (${texEscape(d || '—')})`;
    }),
    '\\end{itemize}',
  ].join('\n');

  const s = identity.skills;
  const g = ui.labels.skillGroups;
  const skillsLines = [
    `\\noindent\\textbf{${texEscape(g.languages)}:} ${texEscape(s.languages.join(', '))}\\\\`,
    `\\textbf{${texEscape(g.mobileAndBackend)}:} ${texEscape(s.mobileAndBackend.join(', '))}\\\\`,
    `\\textbf{${texEscape(g.tools)}:} ${texEscape(s.tools.join(', '))}\\\\`,
    `\\textbf{${texEscape(g.systems)}:} ${texEscape(s.systems.join(', '))}\\\\`,
    `\\textbf{${texEscape(g.familiar)}:} ${texEscape(s.familiar.join(', '))}`,
  ].join('\n');

  const langsLine = identity.languagesSpoken[lang]
    .map((l) => `${texEscape(l.name)} (${texEscape(l.level)})`)
    .join(' · ');

  const daggerNote = lang === 'fr' ? 'déclaré par l\'auteur' : 'stated by the author';
  const today = new Date().toISOString().slice(0, 10);
  const footerGen =
    lang === 'fr'
      ? `Généré depuis ${identity.siteUrl} le ${today}`
      : `Generated from ${identity.siteUrl} on ${today}`;

  return template
    .replace('%%BABEL%%', babel)
    .replace('%%NAME%%', texEscape(identity.name))
    .replace('%%LOCATION%%', texEscape(identity.location[lang]))
    .replaceAll('%%EMAIL%%', identity.email)
    .replace('%%PHONE%%', texEscape(phone))
    .replace('%%GITHUB%%', identity.github)
    .replace('%%LINKEDIN%%', identity.linkedin)
    .replaceAll('%%SITE_URL%%', identity.siteUrl)
    .replace('%%SUMMARY%%', texEscape(summary))
    .replace('%%SEC_EDUCATION%%', texEscape(ui.sections.education))
    .replace('%%EDUCATION_ITEMS%%', education.map((e) => renderEntryLatex(e, lang)).join('\n'))
    .replace('%%SEC_EXPERIENCE%%', texEscape(ui.sections.experience))
    .replace('%%EXPERIENCE_ITEMS%%', experience.map((e) => renderEntryLatex(e, lang)).join('\n'))
    .replace('%%SEC_COMPETITIONS%%', texEscape(ui.sections.competitions))
    .replace('%%COMPETITIONS_ITEMS%%', compLines)
    .replace('%%SEC_PROJECTS%%', texEscape(ui.sections.projects))
    .replace('%%PROJECTS_ITEMS%%', projects.map((e) => renderEntryLatex(e, lang)).join('\n'))
    .replace('%%SEC_SKILLS%%', texEscape(ui.sections.skills))
    .replace('%%SKILLS_ITEMS%%', skillsLines)
    .replace('%%SEC_LANGUAGES%%', texEscape(ui.labels.languagesLabel))
    .replace('%%LANGUAGES_LINE%%', langsLine)
    .replace('%%DAGGER_NOTE%%', texEscape(daggerNote))
    .replace('%%FOOTER_GENERATED%%', texEscape(footerGen));
}

const outDir = path.resolve(process.cwd(), 'cv');
fs.mkdirSync(outDir, { recursive: true });

for (const lang of ['en', 'fr'] as const) {
  const tex = generateForLang(lang);
  const outPath = path.join(outDir, `cv.${lang}.tex`);
  fs.writeFileSync(outPath, tex, 'utf8');
  console.log(`Generated ${outPath}`);
}


=== scripts\generate-fallback-pdfs.ts ===
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

async function run() {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    for (const lang of ['en', 'fr'] as const) {
      const htmlPath = path.resolve(process.cwd(), `dist/${lang}/cv/index.html`);
      await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'networkidle' });
      const outPath = path.resolve(process.cwd(), `public/Mohamed_Boukra_CV_${lang}.pdf`);
      await page.pdf({
        path: outPath,
        format: 'A4',
        printBackground: true,
        margin: { top: '12mm', bottom: '12mm', left: '13mm', right: '13mm' },
      });
      console.log(`Generated fallback PDF: ${outPath}`);
    }
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});


=== scripts\generate-fr-review.ts ===
import fs from 'node:fs';
import path from 'node:path';
import fr from '../src/data/i18n/fr.json';
import uiFr from '../src/data/i18n/ui.fr.json';
import identity from '../src/data/identity.json';
import puzzles from '../src/data/puzzles.json';

const review = {
  _note: 'Generated list of all French strings for owner proofreading. Edit src/data/i18n/fr.json, ui.fr.json, puzzles.json, or identity.json.',
  identity: {
    location: identity.location.fr,
    languagesSpoken: identity.languagesSpoken.fr,
    interests: identity.interests.fr,
  },
  entries: fr,
  ui: uiFr,
  puzzles: puzzles.map((p) => ({ id: p.id, fr: p.fr })),
};

const outPath = path.resolve(process.cwd(), 'src/data/i18n/fr.review.json');
fs.writeFileSync(outPath, JSON.stringify(review, null, 2) + '\n', 'utf8');
console.log(`Wrote ${outPath}`);


=== scripts\generate-og.ts ===
import fs from 'node:fs';
import path from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import { getIdentity, getUi, type Locale } from '../src/lib/data';

function escapeXml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function buildOgSvg(lang: Locale): string {
  const identity = getIdentity();
  const ui = getUi(lang);
  const tagline = lang === 'fr'
    ? 'Étudiant en ingénierie IA · Entraîneur et organisateur d’olympiades'
    : 'AI engineering student · Olympiad coach and organizer';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#16181C" stroke-opacity="0.06" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="#F4F2EC"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <rect x="36" y="36" width="1128" height="558" fill="none" stroke="#CFCABD" stroke-width="1.5"/>

  <text x="72" y="96" font-family="monospace" font-size="22" font-weight="700" fill="#5B606A">${escapeXml(ui.header.manualTitle)}</text>
  <text x="72" y="210" font-family="monospace" font-size="56" font-weight="700" fill="#16181C">${escapeXml(identity.name)}</text>
  <text x="72" y="268" font-family="serif" font-size="30" fill="#0B6E55">${escapeXml(tagline)}</text>
  <text x="72" y="328" font-family="monospace" font-size="22" fill="#5B606A">ENSIA (Algiers) · ${escapeXml(identity.email)}</text>
  <text x="72" y="544" font-family="monospace" font-size="20" fill="#5B606A">${escapeXml(identity.siteUrl)}/${lang}/</text>

  <!-- Triangle + circumcircle + nine-point circle motif -->
  <g transform="translate(780, 140)">
    <circle cx="170" cy="175" r="145" fill="none" stroke="#5B606A" stroke-width="2" stroke-dasharray="6 5"/>
    <circle cx="185" cy="182" r="72.5" fill="none" stroke="#0B6E55" stroke-width="3"/>
    <polygon points="155,35 45,255 315,240" fill="none" stroke="#16181C" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="155" cy="35" r="6" fill="#F4F2EC" stroke="#0B6E55" stroke-width="3"/>
    <circle cx="45" cy="255" r="6" fill="#F4F2EC" stroke="#0B6E55" stroke-width="3"/>
    <circle cx="315" cy="240" r="6" fill="#F4F2EC" stroke="#0B6E55" stroke-width="3"/>
  </g>
</svg>`;
}

const publicDir = path.resolve(process.cwd(), 'public');
for (const lang of ['en', 'fr'] as const) {
  const svg = buildOgSvg(lang);
  const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } });
  const png = resvg.render().asPng();
  const out = path.join(publicDir, `og-${lang}.png`);
  fs.writeFileSync(out, png);
  console.log(`Generated ${out} (${png.length} bytes)`);
}


=== scripts\validate-data.ts ===
import { validateAllData } from '../src/lib/data';

const errors = validateAllData();
if (errors.length > 0) {
  console.error('Data validation failed:');
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}
console.log('Data validation passed: schema, EN/FR parity, evidence files, and integrity rules OK.');


=== source-materials\afrah_project_brief.md ===
# Afrah — Wedding Venues & Services Mobile Marketplace

Afrah is a cross-platform mobile marketplace built for the Mobile Development module at the National School of Artificial Intelligence (ENSIA) to streamline wedding planning in Algeria. The application connects couples directly with wedding venues and event service providers—such as decorators, bridal boutiques, and luxury car rentals—replacing fragmented social media searches with a unified, structured platform.

Designed around a frictionless, guest-first user experience, clients can immediately browse listings without creating an account, filter venues and supplies by wilaya, commune, guest capacity, price range, or date availability, inspect real-time availability calendars and map locations, save favorites, and contact owners in one tap via Phone or WhatsApp. For business owners, a dedicated authenticated portal provides a dashboard to publish and manage multi-step listings, upload photo galleries, and update service availability.

## Key Engineering Features
- **Cross-Platform UI & Design System:** Developed with Flutter using a modular, component-driven architecture and persistent shell-based navigation (`ContainerPage`). Visual consistency is enforced across screens through a centralized `ThemeData` palette (Burgundy `#501012`, Dusty Rose `#8C2B36`, and Ivory `#F6F1E9`) and global spacing and border-radius constants.
- **State Management:** Uses `Provider` to decouple UI views from business logic, reactively managing user authentication states, active search filters, and saved favorites.
- **Localization & RTL Support:** Implements JSON-based internationalization (`easy_localization`) supporting Arabic, English, and French, combining Inter and Tajawal typography with directional layouts (`EdgeInsetsDirectional`) for automatic Right-to-Left (RTL) mirroring.
- **Backend & Cloud Infrastructure:** Powered by Firebase, leveraging Firebase Authentication for provider accounts, Cloud Firestore for structured querying and filtering of halls and supplies, and Firebase Storage for hosting multi-image listing galleries.
- **Native & External Integrations:** Incorporates interactive map previews for venue locations alongside deep-linking (`url_launcher`) to initiate direct phone calls and pre-filled WhatsApp inquiries.

=== source-materials\ai_exam_scheduling_system_report.md ===
# Intelligent University Exam Scheduling System

* **Institution:** The National Higher School of Artificial Intelligence (ENSIA), Algiers
* **Course:** Introduction to Artificial Intelligence (Spring 2025–2026)
* **Team Members:**
  * Ilyes Oukil (G6)
  * Mohamed Boukra (G3)
  * Abdelkader Tarik Benabadji (G6)
  * Akram Benchouche (G3)
  * Abdelrahim Zemoura (G6)
  * Reda Amriou (G3)

---

## Abstract

University examination timetabling is a recurrent and operationally critical problem faced by higher education institutions at the end of every academic semester. The task of assigning a set of exams to a limited number of time slots and rooms, while simultaneously satisfying a collection of hard and soft constraints, has been formally shown to be NP-complete, rendering exhaustive search intractable at any realistic scale.

This report presents an AI-driven examination scheduling system in which four complementary problem-solving strategies are designed, implemented, and comparatively evaluated: **Greedy Search**, **Constraint Satisfaction Problem (CSP)**, **A\* Search**, and a **Genetic Algorithm (GA)**. The system is built upon a locally collected dataset generated based on data from ENSIA, comprising real course enrollments, rooms, and scheduling constraints, ensuring that the results reflect genuine operational conditions rather than synthetic benchmarks. Evaluation is conducted across multiple performance dimensions including hard constraint violations, penalty cost, execution time, and room utilization. An interactive web interface provides a Master Schedule grid view and three Student Conflict Heatmaps to support administrative decision-making.

**Keywords:** Combinatorial optimization, Exam timetabling, A* search, Genetic Algorithm, Constraint Satisfaction Problem

---

## 1. Introduction & Problem Background

The scheduling of university examinations requires assigning each exam to a time slot and a room such that:
1. No student is required to sit two exams simultaneously.
2. No room exceeds its seating capacity.
3. No two exams are placed in the same room at the same time.

Computationally, examination timetabling is equivalent to the **graph coloring problem** (where exams are vertices and shared student enrollments induce edges), which is proven NP-complete. Many institutions still rely on semi-automated or manual scheduling processes. This project addresses that need by formulating the task as a constrained combinatorial optimization problem and comparing four distinct AI strategies under a unified evaluation framework applied to ENSIA's curriculum.

---

## 2. Dataset Construction & Preprocessing

### 2.1 ENSIA Dataset
The primary dataset reflects the actual academic structure of ENSIA across the first four years of the 5-year engineering program, covering **780 students** across four cohorts:
* **1st Year (Bac 2025):** 250 students
* **2nd Year (Bac 2024):** 200 students
* **3rd Year (Bac 2023):** 180 students
* **4th Year (Bac 2022):** 150 students

Module codes, names, and exam durations were extracted from official ENSIA curriculum documentation and split into two semester partitions (`ENSIA_S1` for Fall and `ENSIA_S2` for Spring). Each partition consists of four CSV files: `exams.csv`, `enrollements.csv`, `rooms.csv`, and `timeslots.csv`.

| Property | Semester 1 (`ENSIA_S1`) | Semester 2 (`ENSIA_S2`) |
| :--- | :--- | :--- |
| **Exams** | 29 | 26 |
| **Students** | 780 | 780 |
| **Enrollment records** | 5,710 | 5,030 |
| **Rooms** | 3 | 3 |
| **Timeslots** | 10 | 10 |
| **Conflict density** | 22.41% | 22.15% |
| **Avg students / exam** | 196.9 | 193.5 |

Because all students in the same cohort share an identical module set, the conflict graph contains dense cliques (~22% conflict density).

### 2.2 External Benchmark Datasets
The system was also tested against **20 external benchmark instances** across three families:
* **Toronto Benchmarks:** 11 instances (81–682 exams, 611–21,267 students, 12–35 timeslots)
* **Melbourne Benchmarks:** 2 instances (521–526 exams, 19,816–20,656 students, 54–56 timeslots)
* **Randomly Generated Synthetic Instances:** 7 instances (80–88 exams, 100–500 students, 5–16 timeslots)

### 2.3 Preprocessing
The backend reads the CSV files in a single pass, converts timeslot strings (`YYYY-MM-DD HH:MM`) into Unix epoch timestamps for exact temporal overlap detection, and pre-computes both a conflict graph adjacency list and a student-overlap matrix shared across all four solvers.

---

## 3. Problem Formulation & Solving Techniques

Let $E = \{e_1, \dots, e_N\}$ be the set of exams, $R$ the set of rooms, and $T$ the set of timeslots. Each exam $e_i$ is assigned a room–timeslot index $v \in R \times T$, pre-filtered so room capacity is at least $|S_i|$.

All solvers evaluate schedules using a unified fitness function:
$$F = -\bigl(w_{dup}\,D + w_{cap}\,V + w_{con}\,C + w_{room}\,M\bigr) + w_{util}\,U - w_{seq}\,K - w_{late}\,L$$
where:
* $D$ = duplicate room–timeslot assignments
* $V$ = room-capacity violations
* $C$ = student time-conflicts weighted by shared enrollment
* $M$ = room occupancy conflicts (overlapping intervals in the same room)
* $U$ = aggregate parabolic room utilization score, $u_i = \max(0.01,\; 4n(c-n)/c^2)$ peaking at $n = c/2$
* $K$ = shared students between exams on the same calendar day
* $L$ = late-session exams (start hour $\ge 17{:}00$)

### 3.1 Greedy Search
* **Strategy:** Constructive sequential placement with no backtracking.
* **Ordering:** Largest Degree First (exams ranked by number of conflicting exams).
* **Selection:** Enumerates valid placements satisfying all hard constraints and picks the placement minimizing incremental soft-constraint cost, breaking ties by earliest day and start time. Runs in polynomial time (< 0.1s).

### 3.2 Constraint Satisfaction Problem (CSP)
* **Strategy:** Recursive backtracking best-effort optimizer with node consistency, **Minimum Remaining Values (MRV)** variable ordering ($e^* = \arg\min |D_e|$), and **Forward Checking** (pruning conflicting room–timeslot values in epoch seconds).
* **Value Ordering:** Prefers non-late timeslots and higher room utilization scores. Continues searching after finding an initial feasible timetable to improve soft-constraint quality within its time budget.

### 3.3 A* Search
* **Strategy:** State-space search ($f(n) = g(n) + h(n)$) over partial timetables, ordered descending by student cohort size, expanding up to 5 low-waste options per step and tracking visited states via `frozenset` hashes.
* **Cost & Heuristic:** $g(n)$ accumulates daily student workload penalties ($+2$ for 2 exams/day, $+50$ for 3+ exams/day). To ensure scalability without look-ahead overhead, the heuristic uses a heavily weighted depth-first guide: $h(n) = |\text{remaining\_modules}| \times 10{,}000$.

### 3.4 Genetic Algorithm (GA)
* **Representation & Initialization:** Fixed-length integer array of size $n = |E|$ mapping exams to valid room–timeslot indices; deterministic initial population of 100 conflict-free chromosomes.
* **Operators:** Elitism (retaining top individual), tournament selection ($k = 3$), **Partially Mapped Crossover (PMX)** with conflict-resolution mapping, and random valid gene mutation at rate $1/n$.

---

## 4. Application Architecture & Tech Stack

### 4.1 System Architecture
Two-tier client–server architecture where a static Single-Page Application (SPA) communicates with a Python backend over HTTP POST and **Server-Sent Events (SSE)**:
* **`server/main.py`:** FastAPI REST and SSE streaming endpoints (`/api/schedule/{algo}`, `/api/schedule-benchmark/{algo}/{name}`, `/api/upload-dataset`, `/api/benchmarks`).
* **`server/models.py` & `data_loader.py`:** Pydantic v2 validation schemas, domain models (`Exam`, `Room`, `Timeslot`), and conflict-graph precomputation.
* **`server/progress.py`:** Thread-safe `ProgressTracker` bridging synchronous solver daemon threads to async SSE streams (`event: progress`, `event: result`).
* **`app.js` & `ui.js`:** Native ES2022 frontend with Strategy Lab parameter controls, real-time progress bar, CSV/JSON export, Master Schedule grid (`buildMasterGrid()`), and three switchable conflict heatmaps (`buildHeatmap()`):
  1. **Student Stress:** Back-to-back exam pairs per day.
  2. **Room Load:** Total exam count per room.
  3. **Exam Density:** Total exams scheduled per calendar day.

### 4.2 Technologies Used
* **Backend:** Python 3.12, FastAPI 0.110+, Uvicorn, Pydantic v2, `python-multipart`, Jupyter
* **Frontend:** Vanilla JavaScript (ES2022), HTML5, CSS Custom Properties (with Light & Neo-Brutalism themes)
* **Data Format:** CSV & JSON

---

## 5. Experimental Results & Key Findings

### 5.1 ENSIA Semester 1 (29 Exams) & Semester 2 (26 Exams)

| Dataset | Algorithm | Coverage | Hard Violations | 2-Exam Days (Student Occurrences) | 3+ Exam Days (Student Occurrences) | Room Utilization | Fitness / Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **ENSIA S1** | **Greedy** | 100% | 0 | 1,810 | 0 | — | Fastest (~0.07s); balanced across 5 days |
| **ENSIA S1** | **CSP** | 100% | 0 | 1,810 | 0 | 0.737 avg | Weighted fitness: $-5{,}387$ |
| **ENSIA S1** | **GA** | 100% | 0 | 1,810 | 0 | 0.740 avg (1.0 max) | Weighted fitness: $-5{,}388$; 0 late exams |
| **ENSIA S1** | **A\*** | 100% | 0 | 810 | 930 | — | Fast (0.42s), but packs exams into Days 1–3 |
| **ENSIA S2** | **Greedy** | 100% | 0 | 1,130 | 0 | — | Fastest (~0.08s); balanced across 5 days |
| **ENSIA S2** | **CSP** | 100% | 0 | 1,130 | 0 | 0.705 avg | Weighted fitness: $-3{,}349$ |
| **ENSIA S2** | **GA** | 100% | 0 | 1,130 | 0 | 0.705 avg | Weighted fitness: $-3{,}349$ |
| **ENSIA S2** | **A\*** | 100% | 0 | 430 | 1,130 | — | Fast (0.21s), high day-load penalty |

### 5.2 Key Insights
* **100% Feasibility:** All four algorithms achieved 100% exam coverage with zero hard constraint violations on both ENSIA semesters.
* **Greedy vs. CSP & GA:** Because ENSIA's cohort-based structure creates uniform cliques, Largest-Degree-First Greedy spread exams evenly across all five days and matched CSP and GA on student day-load soft penalties while running in under 0.1 seconds. CSP and GA converged to nearly identical fitness scores (within 0.03%), with GA achieving the highest average room utilization on S1 (0.740).
* **A\* Heuristic Trade-off:** While A\* found valid schedules in under 0.5 seconds, its depth-first heuristic packed all S1 exams into the first three days (14, 10, and 5 exams), leaving days 4 and 5 empty and causing 930 three-exam-day student occurrences.

---

## 6. Individual Contributions

| Team Member | Contributions |
| :--- | :--- |
| **Ilyes Oukil** | Worked on CSP, Genetic Algorithm, and Backend and Frontend of the website |
| **Mohamed Boukra** | Worked on CSP, Genetic Algorithm, Data Collection of the ENSIA dataset, and Backend of the website |
| **Abdelkader Tarik Benabadji** | Worked on CSP, Genetic Algorithm, and Backend and Frontend of the website |
| **Akram Benchouche** | Worked on Greedy, A* Algorithm, Data Collection of ENSIA dataset, and Backend of the website |
| **Abdelrahim Zemoura** | Worked on Greedy, A* Algorithm, Benchmark data retrieval and organization, and integration of algorithms into the website |
| **Reda Amriou** | Worked on Greedy, A* Algorithm, Backend and Frontend of the website |

=== source-materials\README jiblim3ak.md ===
��#   J i b l i M 3 a k  
  
 [ ! [ L i c e n s e :   M I T ] ( h t t p s : / / i m g . s h i e l d s . i o / b a d g e / L i c e n s e - M I T - y e l l o w . s v g ) ] ( h t t p s : / / o p e n s o u r c e . o r g / l i c e n s e s / M I T )  
  
 T h i s   p r o j e c t   i s   l i c e n s e d   u n d e r   t h e   M I T   L i c e n s e .   T h i s   m e a n s   y o u ' r e   f r e e   t o   u s e ,   m o d i f y ,   a n d   d i s t r i b u t e   t h e   c o d e   a s   l o n g   a s   y o u   i n c l u d e   t h e   o r i g i n a l   l i c e n s e   f i l e .  
  
  
  
  
 # #   D e s c r i p t i o n  
 J i b l i M 3 a k   i s   a   p l a t f o r m   d e s i g n e d   t o   c o n n e c t   b u y e r s   i n   A l g e r i a   w i t h   t r a v e l e r s   w o r l d w i d e ,   f a c i l i t a t i n g   t h e   s a f e   a n d   t r a n s p a r e n t   t r a n s p o r t   o f   i t e m s .   T h e   p l a t f o r m   p r o v i d e s   a   u s e r - f r i e n d l y   i n t e r f a c e   f o r   r e q u e s t i n g   i t e m s ,   a n n o u n c i n g   t r i p s ,   a n d   m a n a g i n g   t r a n s a c t i o n s .   K e y   f e a t u r e s   i n c l u d e   u s e r   a u t h e n t i c a t i o n ,   p r o f i l e   m a n a g e m e n t ,   m e s s a g i n g ,   a n d   a   d a s h b o a r d   f o r   m a n a g i n g   r e q u e s t s   a n d   t r i p s .   T h e   f r o n t - e n d   i s   b u i l t   u s i n g   H T M L ,   C S S   ( T a i l w i n d ) ,   a n d   J a v a S c r i p t ,   o f f e r i n g   a   r e s p o n s i v e   a n d   i n t e r a c t i v e   e x p e r i e n c e .  
  
  
  
 # #   T a b l e   o f   C o n t e n t s  
  
 T h i s   R E A D M E   i s   h e r e   t o   g u i d e   y o u   t h r o u g h   t h i s   p r o j e c t .   W e ' v e   m a d e   i t   s i m p l e   a n d   e a s y   t o   u n d e r s t a n d .   H e r e ' s   w h a t   y o u ' l l   f i n d   i n   e a c h   s e c t i o n :  
  
 1 .     [ F e a t u r e s ] ( # f e a t u r e s )   -   C h e c k   o u t   a l l   t h e   a w e s o m e   t h i n g s   t h i s   p r o j e c t   c a n   d o !  
 2 .     [ T e c h   S t a c k ] ( # t e c h - s t a c k )   -   S e e   t h e   t e c h n o l o g i e s   a n d   t o o l s   w e   u s e d   t o   b u i l d   t h i s   p r o j e c t .  
 3 .     [ I n s t a l l a t i o n ] ( # i n s t a l l a t i o n )   -   F o l l o w   t h e s e   s i m p l e   s t e p s   t o   g e t   t h e   p r o j e c t   u p   a n d   r u n n i n g   o n   y o u r   c o m p u t e r .  
 4 .     [ U s a g e ] ( # u s a g e )   -   L e a r n   h o w   t o   u s e   t h e   p r o j e c t   a f t e r   y o u ' v e   i n s t a l l e d   i t .  
 5 .     [ P r o j e c t   S t r u c t u r e ] ( # p r o j e c t - s t r u c t u r e )   -   G e t   a   h a n d l e   o n   h o w   t h e   p r o j e c t ' s   f i l e s   a n d   f o l d e r s   a r e   o r g a n i z e d .  
 6 .     [ T e a m   M e m b e r s ] ( # t e a m - m e m e b e r s )   -   T e a m   m e m b e r s   a n d   t h e i r   a s s i g n e d   p a g e s .  
  
  
  
 # #   F e a t u r e s  
 *       * * U s e r   A u t h e n t i c a t i o n * * :   S e c u r e   l o g i n   a n d   s i g n u p   p a g e s   ( ` f r o n t / L o g i n / L o g i n . h t m l ` ,   ` f r o n t / S i g n U p / S i g n U p . h t m l ` )   w i t h   f o r m   v a l i d a t i o n   ( ` f r o n t / S i g n U p / F V . j s ` )   a n d   e m a i l   v e r i f i c a t i o n   ( ` f r o n t / V e r i f y / v e r i f y . h t m l ` ) .  
 *       * * P r o f i l e   M a n a g e m e n t * * :   U s e r s   c a n   c r e a t e   a n d   c o m p l e t e   t h e i r   p r o f i l e s   ( ` f r o n t / C o m p l e t e P r o f i l e / C o m p l e t e P r o f i l e . h t m l ` )   w i t h   o p t i o n s   t o   u p l o a d   p h o t o s ,   a d d   l o c a t i o n   d e t a i l s ,   a n d   o t h e r   p e r s o n a l   i n f o r m a t i o n .  
 *       * * D a s h b o a r d * * :   A   c e n t r a l   h u b   ( ` f r o n t / d a s h b o a r d / d a s h b o a r d . h t m l ` )   f o r   u s e r s   t o   m a n a g e   t h e i r   r e q u e s t s   a n d   t r i p s ,   w i t h   f i l t e r i n g   a n d   s e a r c h   c a p a b i l i t i e s .  
 *       * * M e s s a g i n g * * :   A   r e a l - t i m e   m e s s a g i n g   s y s t e m   ( ` f r o n t / M e s s a g e s / m s g . h t m l ` ,   ` f r o n t / M e s s a g e s / m s g . j s ` )   t o   f a c i l i t a t e   c o m m u n i c a t i o n   b e t w e e n   b u y e r s   a n d   t r a v e l e r s .  
 *       * * T r a n s a c t i o n   H i s t o r y * * :   U s e r s   c a n   v i e w   a n d   m a n a g e   t h e i r   t r a n s a c t i o n   h i s t o r y   ( ` f r o n t / h i s t o r y   a s   t r a v l e r / h i s . h t m l ` ) .  
 *       * * R e q u e s t   a n d   T r i p   A n n o u n c e m e n t s * * :   U s e r s   c a n   c r e a t e   a n d   m a n a g e   r e q u e s t s   f o r   i t e m s   ( ` f r o n t / r e q u e s t I t e m / r e q u e s t I t e m . h t m l ` )   a n d   a n n o u n c e   u p c o m i n g   t r i p s   ( ` f r o n t / a n n o u n c e T r i p / a n n o u n c e T r i p . h t m l ` ) .  
 *       * * R e s p o n s i v e   D e s i g n * * :   T h e   a p p l i c a t i o n   i s   d e s i g n e d   t o   b e   r e s p o n s i v e   a n d   a c c e s s i b l e   a c r o s s   v a r i o u s   d e v i c e s .  
 *       * * D a r k   M o d e * * :   T o g g l e   b e t w e e n   l i g h t   a n d   d a r k   t h e m e s   f o r   u s e r   p r e f e r e n c e   u s i n g   J a v a S c r i p t   ( ` f r o n t / L o g i n / d a r k m o d e . j s ` ) .  
  
  
  
 # #   T e c h   S t a c k  
 *       * * F r o n t e n d * * :   H T M L ,   C S S ,   J a v a S c r i p t  
 *       * * C S S   F r a m e w o r k * * :   T a i l w i n d   C S S  
 *       * * J a v a S c r i p t   L i b r a r i e s * * :   l e a f l e t ,   f l a t p i c k r  
 *       * * C o n f i g u r a t i o n * * :   J S O N  
  
  
  
 # #   I n s t a l l a t i o n  
 1 .     N a v i g a t e   t o   t h e   ` f r o n t `   d i r e c t o r y :  
         ` ` ` b a s h  
         c d   f r o n t  
         ` ` `  
 2 .     I n s t a l l   t h e   n e c e s s a r y   d e p e n d e n c i e s   u s i n g   n p m   o r   y a r n .   B a s e d   o n   t h e   ` f r o n t / p a c k a g e . j s o n `   f i l e :  
         ` ` ` b a s h  
         n p m   i n s t a l l   @ t a i l w i n d c s s / c l i   t a i l w i n d c s s  
         ` ` `  
         o r  
         ` ` ` b a s h  
         y a r n   a d d   @ t a i l w i n d c s s / c l i   t a i l w i n d c s s  
         ` ` `  
  
  
  
 # #   U s a g e  
 1 .     * * R u n n i n g   T a i l w i n d   C S S * * :   T h e   p r o j e c t   u s e s   T a i l w i n d   C S S   f o r   s t y l i n g .   E n s u r e   T a i l w i n d   C L I   i s   i n s t a l l e d   g l o b a l l y   o r   a c c e s s i b l e   i n   y o u r   p r o j e c t .  
         ` ` ` b a s h  
         n p x   t a i l w i n d c s s   - i   . / s r c / i n p u t . c s s   - o   . / s r c / o u t p u t . c s s   - - w a t c h  
         ` ` `  
         T h i s   c o m m a n d   c o m p i l e s   t h e   T a i l w i n d   C S S   c o d e   a n d   w a t c h e s   f o r   c h a n g e s .  
  
 2 .     * * A c c e s s i n g   t h e   A p p l i c a t i o n * * :   O p e n   t h e   H T M L   f i l e s   i n   y o u r   b r o w s e r   t o   v i e w   t h e   d i f f e r e n t   s e c t i o n s   o f   t h e   a p p l i c a t i o n .   F o r   e x a m p l e ,   t o   v i e w   t h e   l o g i n   p a g e ,   o p e n   ` f r o n t / L o g i n / L o g i n . h t m l ` .  
  
 3 .     * * K e y   u s e   c a s e s * * :  
  
         *       A s   a   b u y e r :   Y o u   c a n   p o s t   a   r e q u e s t   f o r   a n y   s p e c i f i c   p r o d u c t   t h a t   i s   n o t   a v a i a b l e   i n   y o u r   c o u n t r y   a n d   w a i t   f o r   t h e   r i g h t   t r a v e l l e r   t o   a c c e p t   y o u r   r e q u e s t .  
         *       A s   a   t r a v e l l e r :   Y o u   c a n   a n n o u n c e   y o u r   u p c o m i n g   t r i p   a n d   g e t   m a t c h e d   w i t h   l o c a l   p e o p l e   w h o   n e e d   p r o d u c t s   i n   t h e i r   c o u n t r y   a n d   m a k e   m o n e y   d u r i n g   y o u r   t r a v e l s .  
  
  
  
 # #   P r o j e c t   S t r u c t u r e  
 T h e   p r o j e c t   i s   s t r u c t u r e d   a s   f o l l o w s :  
  
 ` ` `  
 J i b l i M 3 a k /  
 % % %  f r o n t /  
 %      % % %  C o m p l e t e P r o f i l e /  
 %      %      % % %  C o m p l e t e P r o f i l e . h t m l  
 %      % % %  C o m p l e t e P r o f i l e M e s s a g e /  
 %      %      % % %  C P M . c s s  
 %      %      % % %  C o m p l e t e P r o f i l e M e s s a g e . h t m l  
 %      % % %  L o g i n /  
 %      %      % % %  d a r k m o d e . c s s  
 %      %      % % %  d a r k m o d e . j s  
 %      %      % % %  L o g i n . h t m l  
 %      % % %  f o r g o t t e n P w d /  
 %      %      % % %  f o r g o t t e n P w d . h t m l  
 %      % % %  M e s s a g e s /  
 %      %      % % %  m s g . c s s  
 %      %      % % %  m s g . h t m l  
 %      %      % % %  m s g . j s  
 %      % % %  S i g n U p /  
 %      %      % % %  A l g e r i a n c i t i e s . t x t  
 %      %      % % %  c o u n t r i e s . j s  
 %      %      % % %  F V . j s  
 %      %      % % %  S i g n U p . h t m l  
 %      % % %  V e r i f y /  
 %      %      % % %  v e r i f y . c s s  
 %      %      % % %  v e r i f y . h t m l  
 %      % % %  a n n o u n c e T r i p /  
 %      %      % % %  a n n o u n c e T r i p . j s  
 %      %      % % %  a n n o u n c e T r i p . h t m l  
 %      %      % % %  f o r m V a l i d a t i o n . j s  
 %      % % %  d a s h b o a r d /  
 %      %      % % %  d a s h b o a r d . j s  
 %      %      % % %  d a s h b o a r d . h t m l  
 %      % % %  h i s t o r y   a s   t r a v l e r /  
 %      %      % % %  h i s . h t m l  
 %      %      % % %  h i s . j s  
 %      % % %  l a n d i n g P A G E /  
 %      %      % % %  l a n d . j s  
 %      %      % % %  l a n d i n g . h t m l  
 %      % % %  m y   r e q u e s t s /  
 %      %      % % %  r q s . h t m l  
 %      %      % % %  r q s . j s  
 %      % % %  r e q u e s t I t e m /  
 %      %      % % %  f o r m V a l i d a t i o n . j s  
 %      %      % % %  r e q u e s t I t e m . j s  
 %      %      % % %  r e q u e s t I t e m . h t m l  
 %      % % %  s r c /  
 %      %      % % %  i n p u t . c s s  
 %      %      % % %  o u t p u t . c s s  
 %      % % %  p a c k a g e . j s o n  
 %      % % %  R E A D M E . m d  
 % % %  R E A D M E . m d  
 ` ` `  
  
 *       * * C o m p l e t e P r o f i l e * * :   C o n t a i n s   f i l e s   r e l a t e d   t o   c o m p l e t i n g   u s e r   p r o f i l e s .  
 *       * * C o m p l e t e P r o f i l e M e s s a g e * * :   F i l e s   f o r   d i s p l a y i n g   m e s s a g e s   u p o n   p r o f i l e   c o m p l e t i o n .  
 *       * * L o g i n * * :   C o n t a i n s   l o g i n   p a g e   f i l e s ,   i n c l u d i n g   s t y l i n g   a n d   d a r k   m o d e   J a v a S c r i p t .  
 *       * * M e s s a g e s * * :   F i l e s   f o r   t h e   m e s s a g i n g / c h a t   f u n c t i o n a l i t y .  
 *       * * S i g n U p * * :   F i l e s   f o r   u s e r   r e g i s t r a t i o n ,   i n c l u d i n g   f o r m   v a l i d a t i o n   a n d   c o u n t r y / c i t y   s e l e c t i o n .  
 *       * * V e r i f y * * :   F i l e s   r e l a t e d   t o   e m a i l   v e r i f i c a t i o n .  
 *       * * a n n o u n c e T r i p * * :   C o n t a i n s   f i l e s   f o r   a n n o u n c i n g   a   t r i p ,   i n c l u d i n g   f o r m   v a l i d a t i o n   a n d   m a p   i n t e g r a t i o n .  
 *       * * d a s h b o a r d * * :   F i l e s   f o r   t h e   m a i n   d a s h b o a r d ,   d i s p l a y i n g   r e q u e s t s   a n d   t r i p s .  
 *       * * h i s t o r y   a s   t r a v l e r * * :   F i l e s   f o r   d i s p l a y i n g   t r a n s a c t i o n   h i s t o r y .  
 *       * * l a n d i n g P A G E * * :   C o n t a i n s   t h e   l a n d i n g   p a g e   f i l e s .  
 *       * * m y   r e q u e s t s * * :   F i l e s   f o r   d i s p l a y i n g   t h e   u s e r ' s   r e q u e s t   h i s t o r y .  
 *       * * r e q u e s t I t e m * * :   C o n t a i n s   f i l e s   f o r   c r e a t i n g   a   n e w   i t e m   r e q u e s t ,   i n c l u d i n g   f o r m   v a l i d a t i o n   a n d   i m a g e   u p l o a d s .  
 *       * * s r c * * :   C o n t a i n s   m a i n   C S S   f i l e s   f o r   T a i l w i n d .  
  
  
  
 # #   T e a m   M e m b e r s  
  
 |   M e m b e r   N a m e                           |   A s s i g n e d   P a g e s   /   M o d u l e s                                                                     |  
 | - - - - - - - - - - - - - - - - - - - - - - - - - | - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - |  
 |   M o h a m e d   B o u k r a                     |   d a s h b o a r d ,   a n n o u n c e T r i p ,   r e q u e s t I t e m                       |  
 |   Z i n e   E d d i n e   T a o u r i r t         |   m e s s a g e s ,   l a n d i n g P a g e ,   r e q u e s t ,   t r a n s i c t i o n s   |  
 |   Z a k a r i a   M a n s o u r   B a h a r       |   l o g i n ,   s i g n U p ,   v e r i f y ,   c o m p l e t e P r o f i l e                                             |  
 |   D y l a n e   A x e l   C h a i b i             |   p r o f i l e ,   i t e m D e t a i l s ,   t r i p D e t a i l s   |  
 

=== source-materials\README notibac.md ===
# NotiBac 🚀

**The smartest way for Baccalaureate students to memorize history dates effortlessly.**

NotiBac is a unique Flutter application designed to help students memorize historical events (and custom questions) through **system-level overlay popups**. Instead of forcing students to open the app to study, NotiBac brings the study material directly to them by periodically displaying interactive flashcards on top of whatever app they are currently using.

## ✨ Core Features

*   **System-Wide Smart Overlays:** Interactive flashcards pop up globally over other apps using native Android window overlays.
*   **Interactive Flip Cards:** Tap the popup to physically flip the card and reveal the historical event or answer.
*   **Customizable Content:** Comes pre-loaded with 3 default historical units for the Algerian Baccalaureate. Users can also create unlimited custom lists for vocabulary, custom Q&A, or specific subjects.
*   **Total Customization:**
    *   **Positioning:** Choose exactly where the popup appears on your screen (Left, Center, or Right) so it never blocks your workflow.
    *   **Frequency:** Control exactly how often popups appear (from every 5 minutes to every 2 hours).
*   **Do Not Disturb (DND) Mode:** Set your sleeping hours (e.g., 23:00 to 07:00). The background service will automatically pause all popups while you sleep.
*   **Interactive Onboarding:** A beautiful 7-step tutorial for first-time users that lets them physically test the popups, flip cards, and positions before enabling the service.

## 🛠️ Deep Dive: Tech Stack & Architecture

This project is not a standard Flutter UI app. Because iOS and Web do not allow apps to draw completely outside of their own sandbox window, this app relies heavily on **Native Android APIs**. 

*   **Frontend UI:** Flutter & Dart (Material 3 Design). Handles all settings, lists, and the onboarding experience.
*   **Native Android Background Services (Kotlin):** 
    *   **`WindowManager` (TYPE_APPLICATION_OVERLAY):** This is the core magic. We request the "Display over other apps" permission. Kotlin code uses `WindowManager` to inflate a native Android `View` (the pill-shaped card) directly onto the screen, completely independent of the Flutter Engine.
    *   **`PeriodicQuizService` (Foreground Service):** A persistent Android Service that keeps the app alive in the background. It displays a silent notification to the user so the Android OS doesn't kill the process to save battery.
    *   **`QuizSchedulerService` (AlarmManager / Handler):** Handles the strict timing and frequency of the popups.
*   **Bridging Data (Flutter ↔ Native):** 
    *   We use the `shared_preferences` package.
    *   *Technical Note:* Instead of using slow `MethodChannels` to ask Flutter for the settings every 5 minutes, our Kotlin background service reads the underlying `FlutterSharedPreferences` XML file directly on the native side. This allows the background service to instantly read user settings (Position, DND state, Frequency, Enabled state, and JSON lists) with zero overhead, even if the Flutter engine is completely destroyed!

## ⚙️ Developer Notes & Build Configuration

### Custom Build Directory (Important!)
To prevent giant build artifacts from bloating our Git repository history, the Android build output directory has been deliberately moved **outside** of the project folder.

When you run `flutter build apk --release`, you will see a warning that the tool couldn't find the APK. **The build was successful**, it was just placed in the custom temp folder.

*   **Where to find the generated APK:**
    ```
    C:\temp\notibac_build\app\outputs\flutter-apk\app-release.apk
    ```

### How to Revert to the Default Build Folder
If you clone this project on a new machine (like a Mac or Linux) or simply want the `build/` folder back inside the project directory, follow these steps:

1. Open `android/build.gradle.kts`.
2. Locate line 10 (or search for `notibac_build`):
   ```kotlin
   set(java.io.File("C:/temp/notibac_build"))
   ```
3. Change it back to the default Gradle behavior by replacing it with:
   ```kotlin
   set(java.io.File("$buildDir"))
   ```
   *(Or simply delete the line if Gradle defaults take over).*

## 📲 Download the App
Don't want to compile the code yourself? You can just download the ready-to-use Android app!
Head over to the **[Releases Tab](https://github.com/Mohamed-Boukra/NotiBac/releases)** on GitHub and download the latest `.apk` file directly to your phone.

## ⬇️ How to Clone, Build & Test

Because the core feature of this app relies on Android's `SYSTEM_ALERT_WINDOW` permission, **you cannot test the main functionality using Flutter Web (Chrome) or iOS.**

### Step 1: Clone and Setup
1.  **Clone the repository:**
    ```bash
    git clone https://github.com/Mohamed-Boukra/NotiBac.git
    cd NotiBac
    ```
2.  **Install Dependencies:**
    ```bash
    flutter pub get
    ```

### Step 2: Testing the App
To test the actual popups, you must run the app on a **Physical Android Device** or an **Android Studio Emulator**.

1. Start your Android Emulator, or plug in your Android phone (with USB Debugging enabled).
2. Run the app natively:
    ```bash
    flutter run -d android
    ```
3. **Important:** When the app launches, you must grant the **"Display over other apps"** permission when prompted, otherwise the Native Kotlin `WindowManager` will crash when trying to draw the popup flashcards.

## 🤝 Contributing
Contributions are welcome! If you'd like to improve the UI, add more default lists, or optimize the Kotlin background services, feel free to open a Pull Request.

## 📄 License
This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details.

## 📧 Contact & Credits
**Developed by Mohamed Boukra**
GitHub: [@Mohamed-Boukra](https://github.com/Mohamed-Boukra)

=== source-materials\technocraft_2026_bea_digital_kyc_brief.md ===
# Portfolio & Achievement Master Brief — BEA Digital KYC

## 1. Achievement & Event Context
- **Competition:** TechnoCraft 2026 (2nd Edition) — Industry Challenge Hackathon organized by GDG On Campus ENSIA in partnership with Banque Extérieure d'Algérie (BEA)
- **Date & Location:** November 26–28, 2026 — National Higher School of Artificial Intelligence (ENSIA), Algiers, Algeria
- **Result:** 2nd Place (Runner-Up) out of competing teams, finishing within ~7 points out of 100 of 1st place
- **Project Title:** BEA Digital KYC — Zero-Trust AI Biometric Onboarding & Authentication System

## 2. Executive Summary (Problem & Solution)
- **The Challenge:** Remote banking onboarding and high-risk transaction step-ups in Algeria require verifying customer identity against the Algerian Biometric National ID Card (CNIBE) while defending against presentation attacks (printed photos, screen replays), frame-injection/deepfake attacks, duplicate/Sybil account creation, and strict biometric data privacy regulations.
- **The Solution:** Built an end-to-end mobile KYC and biometric authentication platform following a Zero-Trust Split Architecture. The Android client (Flutter + Google ML Kit) acts strictly as a guided Capture Assistant—never making trust decisions on-device—while a CUDA-accelerated FastAPI backend executes a 7-stage short-circuiting AI pipeline that verifies liveness, physical screen-flash reflection, anti-spoofing, same-session frame consistency, and 1:1 ArcFace identity matching in milliseconds.

## 3. System Architecture & Key Engineering Features

### A. On-Device Capture Assistant (Flutter + Google ML Kit — Android)
- **Algerian CNIBE ID Card Scanner & Anti-Tampering Rules:** Normalizes images in background isolates (EXIF rotation, $\le 2400\text{ px}$ JPEG) and combines ML Kit Latin OCR with face detection (`minFaceSize: 0.05`). Enforces document text scoring, rejects selfies/wrong card sides, and handles the CNIBE's secondary miniature security "ghost" portrait ($< 45\%$ of main face area). Includes a Strict Portrait Zone Check (12–30% horizontal center, 38–68% vertical center, 3–18% card area) to block physical photo-substitution/phone-overlay attacks on-device.
- **ICAO 9303 MRZ Parser:** Extracts and repairs noisy OCR text ($\text{O} \rightarrow 0$, $\text{«} \rightarrow \text{<}$) from TD1 (ID back) and TD3 (passport) Machine-Readable Zones, validating fields with 7-3-1 check digits to auto-fill the KYC form.
- **NV21 Live Selfie State Machine:** Processes live camera frames (1 frame / 50 ms) requiring 6 consecutive aligned frames (yaw/pitch/roll $\le 12^\circ$, both eyes open $> 0.75$) before capturing the neutral baseline (`selfie_open`). Locks camera exposure at 100% brightness, paints a full-screen challenge color (`selfie_flash`), and captures a randomized active challenge (`selfie_challenge`: blink, smile, or head turn) using stricter phone-side thresholds to guarantee high first-try server pass rates. Immediately deletes temporary JPEGs after upload.

### B. Server-Side 7-Stage Zero-Trust AI Pipeline (FastAPI + GPU)
Ordered cheapest-first and most user-actionable-first so invalid inputs fail fast before heavy GPU inference runs:
1. **Single-Use Challenge Gate:** Validates a server-issued, 120-second TTL random challenge (action + flash color) before touching any AI model, neutralizing network replay attacks.
2. **8-Metric Quality Gate (`quality.py`):** Runs SCRFD-10G (with a 50% black-padding retry for tightly cropped ID portraits) and checks face count, inter-ocular resolution ($\ge 30\text{ px}$), 3D head pose, luminance (40–200), glare ($\le 20\%$ clipped pixels), Laplacian sharpness ($\ge 20$), and YCrCb skin-tone occlusion (forehead $\ge 60\%$, lower face $\ge 35\%$), exempting challenge frames from checks their assigned action intentionally alters.
3. **Randomized Active Liveness (`liveness.py`):** Uses Google MediaPipe Face Landmarker blendshapes (`eyeBlinkLeft/Right`, `mouthSmileLeft/Right`) and SCRFD yaw deltas between neutral and challenge frames to verify unpredictable user actions (blink, smile delta $\ge +0.20$, or left/right turn $\Delta \ge 0.12$).
4. **Screen-Flash Color Reflection (`flash_liveness.py`):** Measures mean RGB skin shifts on ArcFace-aligned crops between `selfie_open` and `selfie_flash` using high-luminance dual-channel colors (Yellow, Cyan, Magenta). Projects out baseline illumination to cancel camera auto-exposure and verifies physical 3D light reflection ($\text{strength} \ge 0.009$, $\text{cosine} \ge 0.50$).
5. **Passive Anti-Spoofing Ensemble (`antispoof.py`):** Runs two SHA-256-pinned Silent-Face MiniFASNet ONNX models on both selfies at multi-scale context crops—MiniFASNetV2 (2.7x crop for screen/moiré texture) and MiniFASNetV1SE (4.0x crop for phone bezels and paper edges)—requiring an averaged real-class probability $\ge 0.40$ on every frame.
6. **Same-Session Frame Consistency (`pipeline.py`):** Compares ArcFace embeddings of `selfie_challenge` and `selfie_flash` against `selfie_open` ($\text{cosine} \ge 0.40$), preventing frame-swap attacks where an attacker performs liveness live but injects a victim's photo as the neutral frame.
7. **1:1 Face Recognition & 1:N Duplicate Detection (`face_engine.py`):** Aligns faces via 5-point similarity transform ($112 \times 112$) and extracts L2-normalized 512-d embeddings using InsightFace `antelopev2` (ArcFace ResNet-100 trained on Glint360k) ($\text{cosine} \ge 0.45$ match threshold), alongside 1:N duplicate identity checks against existing accounts.

### C. Banking Fraud Escalation, Privacy-by-Design & Observability
- **3-Tier Failure Escalation:**
  - *Attempts 1–2:* Guided retries with stage-specific user feedback (e.g., prompting ID retake if glare caused mismatch).
  - *Attempt 3+ Path A (Hard Security Failure):* Failed liveness, flash, anti-spoof, or $\text{cosine} < 0.25$ triggers a reinstall-resistant 15-minute cooldown keyed by HMAC-SHA256 hashed Android `ANDROID_ID` + client IP, enforced pre-GPU (HTTP 429).
  - *Attempt 3+ Path B (Gray-Zone Match):* Borderline similarity (0.30–0.44) where all liveness/spoof checks passed routes the applicant to Human-in-the-Loop manual compliance review (`kyc_status = 'manual_review'`).
- **Zero Raw Biometric Storage & Cryptographic Binding:** Raw selfies are processed strictly in RAM (Starlette multipart spool limit raised so uploads never hit disk) and purged immediately (`FaceFrames.release()`). Enrolled 512-d templates are encrypted at rest with AES-256-GCM bound to `bea-face-v1:<user_id>` via Associated Authenticated Data (AAD), preventing cross-account template swapping.
- **Live "AI X-Ray Mode" Telemetry:** Every API response embeds per-stage latency, execution provider (`CUDAExecutionProvider`), confidence scores, and privacy attestations rendered in a toggleable in-app X-Ray drawer for transparent auditing and live demos.
- **Trilingual Localization:** Full UI support across Arabic (RTL), French, and English.

## 4. Evaluation Benchmarks & Performance Metrics
- **LFW Benchmark (6,000 pairs — 3,000 genuine, 3,000 impostor on CUDA):**
  - 10-Fold Accuracy: $99.83\% \pm 0.20\%$
  - ROC AUC: $0.9993$ | Equal Error Rate (EER): $0.30\%$
  - Security Operating Point ($\text{cosine} \ge 0.45$): $0.00\%$ False Acceptance Rate (FAR) ($0/3,000$ impostors accepted) and $1.13\%$ False Rejection Rate (FRR)
  - Score Separation: Genuine pairs $0.70 \pm 0.10$ vs. Impostor pairs $0.00 \pm 0.06$
- **Same-Session Frame Consistency:** $0.865$ (neutral vs. blink) and $0.99$ (neutral vs. flash) for genuine users vs. $\le 0.155$ across different individuals
- **GPU Inference Latency:** $11.8\text{ ms}$ mean ($16.2\text{ ms}$ p95) per image for SCRFD detection + ArcFace ResNet-100 embedding extraction on ONNX Runtime CUDA

## 5. Tech Stack
- **Mobile (Android):** Flutter, Dart (Isolates), Google ML Kit (Face Detection, Text Recognition, Document Scanner), Camera NV21 Stream, `android_id`
- **AI & Computer Vision:** InsightFace `antelopev2` (SCRFD-10G + ArcFace ResNet-100), Google MediaPipe Face Landmarker, Silent-Face Anti-Spoofing (MiniFASNetV2 + MiniFASNetV1SE), OpenCV, NumPy
- **Backend & Infrastructure:** Python, FastAPI, ONNX Runtime GPU (CUDA), Pydantic, Cryptography (AES-256-GCM)
- **Database & Auth:** Supabase (PostgreSQL + pgvector), JWT / Restricted Scope Tokens

## 6. Resume / LinkedIn Bullet Points
- **2nd Place — TechnoCraft 2026 Hackathon (GDG On Campus ENSIA × Banque Extérieure d'Algérie):** Architected a Zero-Trust mobile KYC and biometric authentication system (Flutter + FastAPI/CUDA), placing runner-up within 7/100 points of 1st place.
- Engineered a 7-stage GPU biometric pipeline combining ArcFace ResNet-100 (99.83% LFW accuracy, 0.00% FAR at 0.45 threshold, 11.8 ms GPU latency), MediaPipe randomized active liveness, physical screen-flash reflection, MiniFASNet multi-scale passive anti-spoofing, and same-session frame consistency to defeat replay, deepfake, and frame-swap attacks.
- Built an on-device Flutter + ML Kit capture assistant tailored to Algerian biometric ID cards (CNIBE), featuring ICAO 9303 MRZ check-digit parsing, ghost-portrait handling, and strict portrait-zone overlay detection.
- Implemented privacy-by-design and banking compliance controls: RAM-only selfie processing (zero raw biometric storage), AES-256-GCM user-bound template encryption, reinstall-resistant `ANDROID_ID` fraud lockouts, gray-zone human review routing, and a live AI X-Ray telemetry UI.

=== src\components\CvPrintPage.astro ===
---
import { getIdentity, getResolvedEntries, getUi, type Locale } from '../lib/data';
import { formatDateRange } from '../lib/format';
import { sortReverseChrono } from '../lib/career';

interface Props {
  lang: Locale;
}

const { lang } = Astro.props;
const identity = getIdentity();
const ui = getUi(lang);
const entries = getResolvedEntries(lang).filter((e) => e.cv && e.status !== 'needs-details');
const education = entries.filter((e) => e.kind === 'education').sort(sortReverseChrono);
const experience = entries.filter((e) => e.kind === 'experience').sort(sortReverseChrono);
const competitions = entries.filter((e) => e.kind === 'competition').sort(sortReverseChrono);
const projects = entries.filter((e) => e.kind === 'project');
const phone = Buffer.from(identity.phoneB64, 'base64').toString('utf8');
const daggerNote = lang === 'fr' ? "déclaré par l'auteur" : 'stated by the author';
const today = new Date().toISOString().slice(0, 10);
const footerGen =
  lang === 'fr'
    ? `Généré depuis ${identity.siteUrl} le ${today}`
    : `Generated from ${identity.siteUrl} on ${today}`;
---

<!doctype html>
<html lang={lang}>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{identity.name} — CV ({lang.toUpperCase()})</title>
    <meta name="robots" content="noindex" />
    <style>
      @page { size: A4; margin: 13mm 14mm; }
      body {
        font-family: Georgia, 'Times New Roman', serif;
        font-size: 9.5pt;
        line-height: 1.38;
        color: #16181c;
        max-width: 780px;
        margin: 0 auto;
        padding: 16px;
      }
      header { text-align: center; margin-bottom: 10px; }
      h1 { font-size: 16pt; margin: 0 0 3px 0; }
      .meta { font-family: ui-monospace, Consolas, monospace; font-size: 8pt; color: #444; }
      h2 {
        font-family: ui-monospace, Consolas, monospace;
        font-size: 9pt;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        border-bottom: 1px solid #222;
        margin: 10px 0 5px 0;
        padding-bottom: 2px;
      }
      .item { margin-bottom: 6px; page-break-inside: avoid; }
      .row { display: flex; justify-content: space-between; gap: 8px; font-weight: 700; }
      .date { font-family: ui-monospace, Consolas, monospace; font-size: 8pt; font-weight: 400; }
      .org { font-style: italic; font-size: 8.8pt; color: #333; }
      ul { margin: 2px 0 0 0; padding-left: 16px; }
      li { margin-bottom: 1px; }
      footer {
        margin-top: 10px;
        border-top: 1px solid #999;
        padding-top: 4px;
        font-family: ui-monospace, Consolas, monospace;
        font-size: 7.5pt;
        display: flex;
        justify-content: space-between;
      }
    </style>
  </head>
  <body>
    <header>
      <h1>{identity.name}</h1>
      <div class="meta">
        {identity.location[lang]} | {identity.email} | {phone}
      </div>
      <div class="meta">
        {identity.github} | {identity.linkedin} | {identity.siteUrl}
      </div>
    </header>

    <p>{ui.description[0]} {ui.description[1]}</p>

    <h2>{ui.sections.education}</h2>
    {education.map((e) => (
      <div class="item">
        <div class="row">
          <span>{e.text.title}</span>
          <span class="date">{formatDateRange(e.start, e.end, lang)}</span>
        </div>
        <div class="org">{e.org}</div>
        <div>{e.text.summary}</div>
      </div>
    ))}

    <h2>{ui.sections.experience}</h2>
    {experience.map((e) => (
      <div class="item">
        <div class="row">
          <span>{e.text.title}{e.status === 'self-reported' ? '†' : ''}</span>
          <span class="date">{formatDateRange(e.start, e.end, lang)}</span>
        </div>
        <div class="org">{e.org}</div>
        <div>{e.text.summary}</div>
        {e.text.bullets && (
          <ul>
            {e.text.bullets.map((b) =>
              typeof b === 'string' ? (
                <li>{b}</li>
              ) : (
                <li>{b.text}{b.status === 'self-reported' ? '†' : ''}</li>
              )
            )}
          </ul>
        )}
      </div>
    ))}

    <h2>{ui.sections.competitions}</h2>
    <ul>
      {competitions.map((c) => (
        <li>
          <strong>{c.text.title}</strong> [{c.role ? ui.roles[c.role] : ''}]{c.status === 'self-reported' ? '†' : ''} ({formatDateRange(c.start, c.end, lang) || '—'})
        </li>
      ))}
    </ul>

    <h2>{ui.sections.projects}</h2>
    {projects.map((p) => (
      <div class="item">
        <div class="row">
          <span>{p.text.title}{p.text.highlight ? ` — ${p.text.highlight}` : ''}{p.highlightStatus === 'self-reported' ? '†' : ''}</span>
          <span class="date">{formatDateRange(p.start, p.end, lang)}</span>
        </div>
        <div>{p.text.summary}</div>
      </div>
    ))}

    <h2>{ui.sections.skills}</h2>
    <div>
      <strong>{ui.labels.skillGroups.languages}:</strong> {identity.skills.languages.join(', ')}<br />
      <strong>{ui.labels.skillGroups.mobileAndBackend}:</strong> {identity.skills.mobileAndBackend.join(', ')}<br />
      <strong>{ui.labels.skillGroups.tools}:</strong> {identity.skills.tools.join(', ')}<br />
      <strong>{ui.labels.skillGroups.systems}:</strong> {identity.skills.systems.join(', ')}<br />
      <strong>{ui.labels.skillGroups.familiar}:</strong> {identity.skills.familiar.join(', ')}
    </div>

    <h2>{ui.labels.languagesLabel}</h2>
    <div>{identity.languagesSpoken[lang].map((l) => `${l.name} (${l.level})`).join(' · ')}</div>

    <footer>
      <span>† {daggerNote}</span>
      <span>{footerGen}</span>
    </footer>
  </body>
</html>


=== src\components\ManPage.astro ===
---
import fs from 'node:fs';
import path from 'node:path';
import {
  getViewModel,
  SECTIONS,
  formatEntryDate,
} from '../lib/viewModel';
import { getPuzzles, getResolvedEntries, type Locale } from '../lib/data';
import type { Bullet } from '../data/schema';

interface Props {
  lang: Locale;
}

const { lang } = Astro.props;
const vm = getViewModel(lang);
const { ui, identity, stats } = vm;
const otherLang: Locale = lang === 'en' ? 'fr' : 'en';
const cvHref = `/Mohamed_Boukra_CV_${lang}.pdf`;
const neofetchArt = fs.readFileSync(path.resolve(process.cwd(), 'src/data/ascii/neofetch.txt'), 'utf8').trimEnd();
const shellPayload = JSON.stringify({
  lang,
  ui,
  identity,
  entries: getResolvedEntries(lang),
  puzzles: getPuzzles(),
  stats,
  neofetchArt,
});

function renderBulletText(b: Bullet): { text: string; selfReported: boolean } {
  if (typeof b === 'string') return { text: b, selfReported: false };
  return { text: b.text, selfReported: b.status === 'self-reported' };
}

const allCerts = Array.from(
  new Map(
    vm.competitions
      .concat(vm.experience, vm.projectsFeatured)
      .flatMap((e) => e.resolvedEvidence.map((url) => [url, e.text.title] as const))
  ).entries()
);
---

<a class="skip-link" href="#main-content">{ui.meta.skipToContent}</a>

<header class="top-bar" role="banner">
  <div class="top-bar-left">
    <span class="man-id">{ui.header.manualLeft}</span>
  </div>
  <span class="man-center-label" aria-hidden="true">{ui.header.manualTitle}</span>
  <div class="top-bar-actions">
    <button
      type="button"
      id="palette-btn"
      class="chrome-btn palette-trigger"
      title={ui.palette.placeholder}
    >
      {ui.header.paletteHint}
    </button>
    <button
      type="button"
      id="mode-toggle"
      class="chrome-btn"
      aria-pressed="false"
      aria-label={ui.header.modeLabel}
      data-cli-label={ui.header.cliToggle}
      data-gui-label={ui.header.guiToggle}
    >
      {ui.header.cliToggle}
    </button>
    <button
      type="button"
      id="theme-toggle"
      class="chrome-btn"
      aria-label={ui.header.themeLabel}
      data-light-icon={ui.header.themeLight}
      data-dark-icon={ui.header.themeDark}
    >
      {ui.header.themeDark}
    </button>
    <a
      id="lang-toggle"
      class="chrome-link"
      href={`/${otherLang}/`}
      hreflang={otherLang}
      title={ui.header.langLabel}
      data-target-lang={otherLang}
    >
      {lang === 'en' ? 'EN | FR' : 'FR | EN'}
    </a>
  </div>
</header>

<div class="man-shell-layout">
  <nav class="toc-rail" aria-label={ui.labels.tocTitle}>
    <p class="toc-title">{ui.labels.tocTitle}</p>
    <ul class="toc-list">
      {SECTIONS.map((sec) => (
        <li>
          <a class="toc-link" href={`#/${sec.id}`} data-section-link={sec.id}>
            {ui.sections[sec.key]}
          </a>
        </li>
      ))}
    </ul>
  </nav>

  <main id="main-content" class="man-doc">
    <!-- 1. NAME / HERO -->
    <section id="name" class="man-section" data-line="1" aria-labelledby="h-name">
      <div class="gutter-col" aria-hidden="true">1</div>
      <div class="section-body">
        <h2 id="h-name" class="section-heading" data-vt={`heading-name`}>{ui.sections.name}</h2>
        <div class="hero-grid">
          <div>
            <h1 class="hero-h1" data-vt="hero-title">{ui.hero.tagline}</h1>
            <p class="hero-ar" lang="ar" dir="rtl">{identity.name} · {identity.nameAr}</p>
            <p class="hero-subtitle">{ui.hero.subtitle}</p>
            <div class="stats-strip" aria-label="Verified statistics">
              <div class="stat-card">
                <span class="stat-num">{stats.certsCount}</span>
                <span class="stat-label">{ui.hero.stats.certs}</span>
              </div>
              <div class="stat-card">
                <span class="stat-num">{stats.rolesCount}</span>
                <span class="stat-label">{ui.hero.stats.roles}</span>
              </div>
              <div class="stat-card">
                <span class="stat-num">{stats.yearsActive}+</span>
                <span class="stat-label">{ui.hero.stats.years}</span>
              </div>
              <div class="stat-card">
                <span class="stat-num">{stats.editionsServed}</span>
                <span class="stat-label">{ui.hero.stats.editions}</span>
              </div>
            </div>
          </div>

          <aside class="geo-box" aria-label={ui.hero.geometry.title}>
            <div class="geo-header">
              <span>{ui.hero.geometry.title}</span>
              <button type="button" id="hero-geo-reset" class="geo-reset-btn">
                {ui.hero.geometry.reset}
              </button>
            </div>
            <div class="geo-canvas-wrap">
              <svg
                id="hero-geo-svg"
                viewBox="0 0 360 270"
                width="100%"
                height="100%"
                role="group"
                aria-label={ui.hero.geometry.ariaLabel}
              >
                <title>{ui.hero.geometry.title}</title>
                <desc>{ui.hero.geometry.description}</desc>
              </svg>
            </div>
            <div class="geo-readout">
              <span id="hero-geo-readout" class="mono">
                {ui.hero.geometry.readoutPrefix} — · {ui.hero.geometry.readoutMid} —
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <!-- 2. SYNOPSIS -->
    <section id="synopsis" class="man-section" data-line="14" aria-labelledby="h-synopsis">
      <div class="gutter-col" aria-hidden="true">14</div>
      <div class="section-body">
        <h2 id="h-synopsis" class="section-heading" data-vt="heading-synopsis">{ui.sections.synopsis}</h2>
        <div class="synopsis-row">
          <span class="synopsis-cmd">mohamed</span>
          <a class="flag-link" href={`mailto:${identity.email}`}>{ui.synopsis.email}</a>
          <a class="flag-link primary" href={cvHref} download>
            {ui.synopsis.cv} ({lang.toUpperCase()})
          </a>
          <a class="flag-link" href={identity.github} target="_blank" rel="noopener noreferrer">
            {ui.synopsis.github}
          </a>
          <a class="flag-link" href={identity.linkedin} target="_blank" rel="noopener noreferrer">
            {ui.synopsis.linkedin}
          </a>
        </div>
      </div>
    </section>

    <!-- 3. DESCRIPTION -->
    <section id="description" class="man-section" data-line="20" aria-labelledby="h-description">
      <div class="gutter-col" aria-hidden="true">20</div>
      <div class="section-body">
        <h2 id="h-description" class="section-heading" data-vt="heading-description">{ui.sections.description}</h2>
        {ui.description.map((para) => (
          <p>{para}</p>
        ))}
      </div>
    </section>

    <!-- 4. EDUCATION -->
    <section id="education" class="man-section" data-line="34" aria-labelledby="h-education">
      <div class="gutter-col" aria-hidden="true">34</div>
      <div class="section-body">
        <h2 id="h-education" class="section-heading" data-vt="heading-education">{ui.sections.education}</h2>
        <div class="entry-list">
          {vm.education.map((entry) => (
            <article class="entry-item">
              <div class="entry-header">
                <h3 class="entry-title">{entry.text.title}</h3>
                <span class="entry-meta">{formatEntryDate(entry, lang)}</span>
              </div>
              <p class="entry-org">{entry.org}{entry.location ? ` · ${entry.location}` : ''}</p>
              <p class="entry-summary">{entry.text.summary}</p>
              {entry.text.bullets && (
                <ul class="entry-bullets">
                  {entry.text.bullets.map((b) => {
                    const item = renderBulletText(b);
                    return (
                      <li>
                        {item.text}{' '}
                        {item.selfReported && <span class="badge">{ui.labels.selfReported}</span>}
                      </li>
                    );
                  })}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>

    <!-- 5. EXPERIENCE -->
    <section id="experience" class="man-section" data-line="48" aria-labelledby="h-experience">
      <div class="gutter-col" aria-hidden="true">48</div>
      <div class="section-body">
        <h2 id="h-experience" class="section-heading" data-vt="heading-experience">{ui.sections.experience}</h2>
        <div class="entry-list">
          {vm.experience.map((entry) => (
            <article class="entry-item">
              <div class="entry-header">
                <h3 class="entry-title">
                  {entry.text.title}
                  {entry.status === 'self-reported' && (
                    <span class="badge">{ui.labels.selfReported}</span>
                  )}
                </h3>
                <span class="entry-meta">{formatEntryDate(entry, lang)}</span>
              </div>
              <p class="entry-org">
                {entry.org}
                {entry.location ? ` · ${entry.location}` : ''}
              </p>
              <p class="entry-summary">{entry.text.summary}</p>
              {entry.text.bullets && (
                <ul class="entry-bullets">
                  {entry.text.bullets.map((b) => {
                    const item = renderBulletText(b);
                    return (
                      <li>
                        {item.text}{' '}
                        {item.selfReported && <span class="badge">{ui.labels.selfReported}</span>}
                      </li>
                    );
                  })}
                </ul>
              )}
              {(entry.resolvedEvidence.length > 0 || (entry.links && entry.links.length > 0)) && (
                <div class="tag-row">
                  {entry.resolvedEvidence.map((ev, idx) => (
                    <a class="tech-tag" href={ev} target="_blank" rel="noopener noreferrer">
                      {ui.labels.certificate} {entry.resolvedEvidence.length > 1 ? `#${idx + 1}` : ''}
                    </a>
                  ))}
                  {entry.links?.map((lnk) => (
                    <a class="tech-tag" href={lnk.url} target="_blank" rel="noopener noreferrer">
                      {lnk.label}
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>

        <details class="timeline-details">
          <summary>{ui.labels.timelineView}</summary>
          <pre class="git-graph-pre">{vm.careerGitLog.join('\n')}</pre>
        </details>
      </div>
    </section>

    <!-- 6. COMPETITIONS -->
    <section id="competitions" class="man-section" data-line="84" aria-labelledby="h-competitions">
      <div class="gutter-col" aria-hidden="true">84</div>
      <div class="section-body">
        <h2 id="h-competitions" class="section-heading" data-vt="heading-competitions">{ui.sections.competitions}</h2>

        <div class="filter-bar" role="group" aria-label={ui.labels.filterByRole}>
          <button type="button" class="filter-pill" data-role-filter="all" aria-pressed="true">
            {ui.labels.allRoles}
          </button>
          {vm.competitionRoles.map((role) => (
            <button type="button" class="filter-pill" data-role-filter={role} aria-pressed="false">
              [{ui.roles[role]}]
            </button>
          ))}
        </div>

        <div class="ledger-table" id="competitions-ledger">
          {vm.competitions.map((entry) => (
            <div class="ledger-row" data-role={entry.role} data-vt={`ledger-${entry.id}`}>
              <span class="ledger-date">{formatEntryDate(entry, lang) || '—'}</span>
              <div>
                <strong>{entry.text.title}</strong>{' '}
                {entry.role && (
                  <span class="badge badge-role">[{ui.roles[entry.role]}]</span>
                )}{' '}
                {entry.status === 'self-reported' && (
                  <span class="badge">{ui.labels.selfReported}</span>
                )}
                <div class="entry-summary">{entry.text.summary}</div>
              </div>
              <div class="ledger-links">
                {entry.resolvedEvidence.map((ev) => (
                  <a href={ev} target="_blank" rel="noopener noreferrer">
                    {ui.labels.certificate}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <!-- 7. PROJECTS -->
    <section id="projects" class="man-section" data-line="118" aria-labelledby="h-projects">
      <div class="gutter-col" aria-hidden="true">118</div>
      <div class="section-body">
        <h2 id="h-projects" class="section-heading" data-vt="heading-projects">{ui.sections.projects}</h2>

        <h3 class="subgroup-title">{ui.labels.featuredProjects}</h3>
        <div class="entry-list">
          {vm.projectsFeatured.map((entry) => (
            <article class="entry-item">
              <div class="entry-header">
                <h4 class="entry-title">
                  {entry.text.title}
                  {entry.text.highlight && (
                    <>
                      {' '}
                      <span class="badge badge-highlight">{entry.text.highlight}</span>
                      {entry.highlightStatus === 'self-reported' && (
                        <>
                          {' '}
                          <span class="badge">{ui.labels.selfReported}</span>
                        </>
                      )}
                    </>
                  )}
                </h4>
                <span class="entry-meta">{formatEntryDate(entry, lang)}</span>
              </div>
              <p class="entry-org">{entry.org}{entry.location ? ` · ${entry.location}` : ''}</p>
              <p class="entry-summary">{entry.text.summary}</p>
              {entry.text.bullets && (
                <ul class="entry-bullets">
                  {entry.text.bullets.map((b) => {
                    const item = renderBulletText(b);
                    return (
                      <li>
                        {item.text}{' '}
                        {item.selfReported && <span class="badge">{ui.labels.selfReported}</span>}
                      </li>
                    );
                  })}
                </ul>
              )}
              <div class="tag-row">
                {entry.tags?.map((t) => (
                  <span class="tech-tag">{t}</span>
                ))}
                {entry.resolvedEvidence.map((ev) => (
                  <a class="tech-tag" href={ev} target="_blank" rel="noopener noreferrer">
                    {ui.labels.certificate}
                  </a>
                ))}
                {entry.links?.map((lnk) => (
                  <a class="tech-tag" href={lnk.url} target="_blank" rel="noopener noreferrer">
                    {lnk.label}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>

        <h3 class="subgroup-title">{ui.labels.communityProjects}</h3>
        <div class="entry-list">
          {vm.projectsCommunity.map((entry) => (
            <article class="entry-item">
              <div class="entry-header">
                <h4 class="entry-title">
                  {entry.text.title}{' '}
                  {entry.status === 'self-reported' && (
                    <span class="badge">{ui.labels.selfReported}</span>
                  )}
                </h4>
                <span class="entry-meta">{formatEntryDate(entry, lang)}</span>
              </div>
              <p class="entry-summary">{entry.text.summary}</p>
              {entry.text.bullets && (
                <ul class="entry-bullets">
                  {entry.text.bullets.map((b) => {
                    const item = renderBulletText(b);
                    return (
                      <li>
                        {item.text}{' '}
                        {item.selfReported && <span class="badge">{ui.labels.selfReported}</span>}
                      </li>
                    );
                  })}
                </ul>
              )}
            </article>
          ))}
        </div>

        <h3 class="subgroup-title">{ui.labels.alsoOnGithub}</h3>
        <div class="repo-grid">
          {vm.projectsRepos.map((repo) => (
            <a
              class="repo-card"
              href={repo.links?.[0]?.url ?? identity.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{repo.text.title}</span>
              <span class="badge">{repo.tags?.[0] ?? ''}</span>
            </a>
          ))}
        </div>
      </div>
    </section>

    <!-- 8. SKILLS -->
    <section id="skills" class="man-section" data-line="172" aria-labelledby="h-skills">
      <div class="gutter-col" aria-hidden="true">172</div>
      <div class="section-body">
        <h2 id="h-skills" class="section-heading" data-vt="heading-skills">{ui.sections.skills}</h2>
        <div class="skills-grid">
          <div class="skill-group">
            <h3 class="skill-group-title">{ui.labels.skillGroups.languages}</h3>
            <div class="tag-row">
              {identity.skills.languages.map((s) => <span class="tech-tag">{s}</span>)}
            </div>
          </div>
          <div class="skill-group">
            <h3 class="skill-group-title">{ui.labels.skillGroups.mobileAndBackend}</h3>
            <div class="tag-row">
              {identity.skills.mobileAndBackend.map((s) => <span class="tech-tag">{s}</span>)}
            </div>
          </div>
          <div class="skill-group">
            <h3 class="skill-group-title">{ui.labels.skillGroups.tools}</h3>
            <div class="tag-row">
              {identity.skills.tools.map((s) => <span class="tech-tag">{s}</span>)}
            </div>
          </div>
          <div class="skill-group">
            <h3 class="skill-group-title">{ui.labels.skillGroups.systems}</h3>
            <div class="tag-row">
              {identity.skills.systems.map((s) => <span class="tech-tag">{s}</span>)}
            </div>
          </div>
          <div class="skill-group">
            <h3 class="skill-group-title">{ui.labels.skillGroups.familiar}</h3>
            <div class="tag-row">
              {identity.skills.familiar.map((s) => <span class="tech-tag">{s}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 9. INTERESTS -->
    <section id="interests" class="man-section" data-line="194" aria-labelledby="h-interests">
      <div class="gutter-col" aria-hidden="true">194</div>
      <div class="section-body">
        <h2 id="h-interests" class="section-heading" data-vt="heading-interests">{ui.sections.interests}</h2>
        <ul class="entry-bullets">
          {identity.interests[lang].map((item) => (
            <li>{item}</li>
          ))}
        </ul>
      </div>
    </section>

    <!-- 10. SEE ALSO -->
    <section id="see-also" class="man-section" data-line="204" aria-labelledby="h-see-also">
      <div class="gutter-col" aria-hidden="true">204</div>
      <div class="section-body">
        <h2 id="h-see-also" class="section-heading" data-vt="heading-see-also">{ui.sections.seeAlso}</h2>
        <div class="tag-row">
          <a class="flag-link" href={identity.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a class="flag-link" href={identity.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a class="flag-link" href={cvHref} download>
            {ui.synopsis.cvLabel}
          </a>
        </div>
        <details class="timeline-details">
          <summary>{ui.labels.certificates} ({allCerts.length})</summary>
          <ul class="entry-bullets">
            {allCerts.map(([url, label]) => (
              <li>
                <a href={url} target="_blank" rel="noopener noreferrer">{url.replace('/certs/', '')}</a>
                {' — '}{label}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>

    <!-- 11. AUTHOR -->
    <section id="author" class="man-section" data-line="214" aria-labelledby="h-author">
      <div class="gutter-col" aria-hidden="true">214</div>
      <div class="section-body">
        <h2 id="h-author" class="section-heading" data-vt="heading-author">{ui.sections.author}</h2>
        <div class="contact-grid">
          <div class="contact-row">
            <strong>{identity.name}</strong>
            <span lang="ar" dir="rtl">({identity.nameAr})</span>
            <span>· {identity.location[lang]}</span>
          </div>
          <div class="contact-row">
            <span>{ui.labels.emailLabel}:</span>
            <a href={`mailto:${identity.email}`}>{identity.email}</a>
            <button
              type="button"
              id="copy-email-btn"
              class="inline-action-btn"
              data-email={identity.email}
              data-default-label={ui.labels.copyEmail}
              data-copied-label={ui.labels.copied}
            >
              [ {ui.labels.copyEmail} ]
            </button>
          </div>
          <div class="contact-row">
            <span>{ui.labels.phoneLabel}:</span>
            <span id="phone-slot">
              <button
                type="button"
                id="reveal-phone-btn"
                class="inline-action-btn"
                data-phone-b64={identity.phoneB64}
              >
                [ {ui.labels.showPhone} ]
              </button>
            </span>
          </div>
          <div class="contact-row">
            <span>{ui.labels.languagesLabel}:</span>
            <span>
              {identity.languagesSpoken[lang].map((l) => `${l.name} (${l.level})`).join(' · ')}
            </span>
          </div>
        </div>
      </div>
    </section>
  </main>
</div>

<footer class="status-bar" role="contentinfo">
  <span id="status-mode" class="status-mode" data-gui={ui.statusBar.guiMode} data-shell={ui.statusBar.shellMode}>
    {ui.statusBar.guiMode}
  </span>
  <div class="status-right">
    <span id="status-line" data-template={ui.statusBar.lineCol}>
      {ui.statusBar.lineCol.replace('{line}', '1')}
    </span>
    <span class="status-hide-sm">{ui.statusBar.encoding}</span>
    <span id="status-found" data-template={ui.statusBar.found}>
      {ui.statusBar.found.replace('{count}', '0').replace('{total}', '8')}
    </span>
  </div>
</footer>

<script type="application/json" id="shell-data" set:html={shellPayload} />


=== src\data\entries.json ===
[
  {
    "id": "ensia",
    "kind": "education",
    "org": "ENSIA",
    "start": "2024-09",
    "end": "2029-06",
    "location": "Algiers, Algeria",
    "status": "verified",
    "source": "CV & LinkedIn",
    "cv": true
  },
  {
    "id": "bac",
    "kind": "education",
    "org": "Algerian Ministry of National Education",
    "start": "2024",
    "end": "2024",
    "location": "Algeria",
    "status": "verified",
    "source": "CV",
    "cv": true
  },
  {
    "id": "amo-external-relations",
    "kind": "experience",
    "org": "Algerian Mathematical Olympiad",
    "role": "organizer",
    "start": "2026-09",
    "end": "present",
    "location": "Algeria",
    "status": "verified",
    "source": "LinkedIn export",
    "cv": true
  },
  {
    "id": "amo-coach",
    "kind": "experience",
    "org": "Algerian Mathematical Olympiad",
    "role": "coach",
    "start": "2023-02",
    "end": "present",
    "location": "Algeria",
    "status": "verified",
    "source": "LinkedIn export",
    "cv": true
  },
  {
    "id": "aoi",
    "kind": "experience",
    "org": "Algerian Olympiad in Informatics",
    "role": "coach",
    "start": "2023-09",
    "end": "present",
    "location": "Algeria",
    "status": "verified",
    "source": "LinkedIn export",
    "cv": true
  },
  {
    "id": "a2sv",
    "kind": "experience",
    "org": "A2SV (Africa to Silicon Valley)",
    "role": "participant",
    "start": "2026-01",
    "end": "2026-08",
    "location": "Remote",
    "tags": ["C++", "Data Structures"],
    "links": [
      {
        "label": "A2SV_Problems",
        "url": "https://github.com/Mohamed-Boukra/A2SV_Problems"
      }
    ],
    "status": "verified",
    "source": "LinkedIn export",
    "cv": true
  },
  {
    "id": "almo-2025",
    "kind": "experience",
    "org": "Algerian Mathematical Olympiad (2nd edition)",
    "role": "committee",
    "roles": ["organizer", "corrector", "committee", "coach"],
    "start": "2025-06",
    "end": "2025-07",
    "location": "Algiers, Algeria",
    "evidence": [
      "certs/almo-2025-organizer.pdf",
      "certs/almo-2025-corrector.pdf",
      "certs/almo-2025-committee.pdf",
      "certs/almo-2025-coach.pdf"
    ],
    "status": "verified",
    "source": "Four certificates, Ministry of National Education, 6 July 2025",
    "cv": true,
    "editionYear": 2025
  },
  {
    "id": "aoa-trainer",
    "kind": "experience",
    "org": "African Olympiad Academy",
    "role": "trainer",
    "start": "2025-03",
    "end": "2025-07",
    "location": "Remote",
    "evidence": ["certs/aoa-2025-trainer.pdf"],
    "status": "verified",
    "source": "AOA Rising Stars certificate",
    "cv": true,
    "editionYear": 2025
  },
  {
    "id": "naoi-2025",
    "kind": "experience",
    "org": "1st North African Olympiad in Informatics",
    "role": "committee",
    "roles": ["committee", "invigilator"],
    "start": "2025-04",
    "end": "2025-04",
    "location": "Algiers, Algeria",
    "evidence": [
      "certs/naoi-2025-committee.pdf",
      "certs/naoi-2025-invigilator.pdf"
    ],
    "status": "verified",
    "source": "Two NAOI certificates, April 2025",
    "cv": true,
    "editionYear": 2025
  },
  {
    "id": "naoi-2025-organizer-tester",
    "kind": "experience",
    "org": "1st North African Olympiad in Informatics",
    "role": "organizer",
    "start": "2025-04",
    "end": "2025-04",
    "status": "needs-details",
    "source": "Old CV (unverified organizer/tester claim)",
    "cv": false
  },
  {
    "id": "ofm-2026-observer",
    "kind": "competition",
    "org": "ADAM-Maths",
    "role": "observer",
    "start": "2026-03",
    "end": "2026-03",
    "evidence": ["certs/ofm-2026-observer.png"],
    "status": "verified",
    "source": "OFM 2026 observer certificate",
    "cv": true,
    "editionYear": 2026
  },
  {
    "id": "almo-2025-committee-ledger",
    "kind": "competition",
    "org": "Ministry of National Education",
    "role": "committee",
    "start": "2025-06",
    "end": "2025-07",
    "evidence": ["certs/almo-2025-committee.pdf"],
    "status": "verified",
    "source": "ALMO 2025 certificate (6 July 2025)",
    "cv": true,
    "editionYear": 2025
  },
  {
    "id": "almo-2025-coach-ledger",
    "kind": "competition",
    "org": "Ministry of National Education",
    "role": "coach",
    "start": "2025-06",
    "end": "2025-07",
    "evidence": ["certs/almo-2025-coach.pdf"],
    "status": "verified",
    "source": "ALMO 2025 certificate (6 July 2025)",
    "cv": true,
    "editionYear": 2025
  },
  {
    "id": "almo-2025-organizer-ledger",
    "kind": "competition",
    "org": "Ministry of National Education",
    "role": "organizer",
    "start": "2025-06",
    "end": "2025-07",
    "evidence": ["certs/almo-2025-organizer.pdf"],
    "status": "verified",
    "source": "ALMO 2025 certificate (6 July 2025)",
    "cv": true,
    "editionYear": 2025
  },
  {
    "id": "almo-2025-corrector-ledger",
    "kind": "competition",
    "org": "Ministry of National Education",
    "role": "corrector",
    "start": "2025-06",
    "end": "2025-07",
    "evidence": ["certs/almo-2025-corrector.pdf"],
    "status": "verified",
    "source": "ALMO 2025 certificate (6 July 2025)",
    "cv": true,
    "editionYear": 2025
  },
  {
    "id": "naoi-2025-committee-ledger",
    "kind": "competition",
    "org": "North African Olympiad in Informatics",
    "role": "committee",
    "start": "2025-04",
    "end": "2025-04",
    "evidence": ["certs/naoi-2025-committee.pdf"],
    "status": "verified",
    "source": "NAOI 2025 committee certificate",
    "cv": true,
    "editionYear": 2025
  },
  {
    "id": "naoi-2025-invigilator-ledger",
    "kind": "competition",
    "org": "North African Olympiad in Informatics",
    "role": "invigilator",
    "start": "2025-04",
    "end": "2025-04",
    "evidence": ["certs/naoi-2025-invigilator.pdf"],
    "status": "verified",
    "source": "NAOI 2025 invigilator certificate",
    "cv": true,
    "editionYear": 2025
  },
  {
    "id": "bmo-2024",
    "kind": "competition",
    "org": "Balkan Mathematical Olympiad",
    "role": "contestant",
    "start": "2024",
    "end": "2024",
    "evidenceSlot": "certs/bmo-2024.pdf",
    "status": "self-reported",
    "source": "Owner & LinkedIn listing",
    "cv": true,
    "editionYear": 2024
  },
  {
    "id": "ofm-2024",
    "kind": "competition",
    "org": "Olympiade Francophone de Mathématiques",
    "role": "contestant",
    "start": "2024-03",
    "end": "2024-03",
    "evidence": ["certs/ofm-2024.pdf"],
    "status": "verified",
    "source": "OFM 2024 participation diploma",
    "cv": true,
    "editionYear": 2024
  },
  {
    "id": "emc-2023",
    "kind": "competition",
    "org": "European Mathematical Cup",
    "role": "contestant",
    "start": "2023-12",
    "end": "2023-12",
    "evidence": ["certs/emc-2023.pdf"],
    "status": "verified",
    "source": "EMC 2023 certificate of attendance",
    "cv": true,
    "editionYear": 2023
  },
  {
    "id": "igo-2023",
    "kind": "competition",
    "org": "Iranian Geometry Olympiad",
    "role": "contestant",
    "start": "2023-10",
    "end": "2023-10",
    "evidence": ["certs/igo-2023.pdf"],
    "status": "verified",
    "source": "10th IGO certificate",
    "cv": true,
    "editionYear": 2023
  },
  {
    "id": "almo-contestant",
    "kind": "competition",
    "org": "Algerian Mathematical Olympiad",
    "role": "contestant",
    "status": "self-reported",
    "source": "Owner",
    "cv": true
  },
  {
    "id": "bea-kyc",
    "kind": "project",
    "org": "TechnoCraft 2026 (GDG On Campus ENSIA)",
    "start": "2026-11",
    "end": "2026-11",
    "location": "ENSIA, Algiers",
    "tags": [
      "Flutter",
      "Dart",
      "Google ML Kit",
      "FastAPI",
      "ONNX Runtime (CUDA)",
      "InsightFace",
      "MediaPipe",
      "MiniFASNet",
      "Supabase"
    ],
    "evidence": ["certs/technocraft-2026.jpg"],
    "featured": true,
    "highlightStatus": "self-reported",
    "status": "verified",
    "source": "TechnoCraft 2026 certificate & team brief",
    "cv": true
  },
  {
    "id": "exam-scheduler",
    "kind": "project",
    "org": "ENSIA",
    "start": "2026-03",
    "end": "2026-06",
    "location": "Algiers",
    "tags": ["Python", "FastAPI", "Pydantic", "SSE", "JavaScript", "Genetic Algorithms", "CSP", "A*"],
    "featured": true,
    "status": "verified",
    "source": "ENSIA Introduction to AI project report",
    "cv": true
  },
  {
    "id": "notibac",
    "kind": "project",
    "org": "Personal",
    "tags": ["Flutter", "Dart", "Kotlin", "Android"],
    "links": [
      {
        "label": "GitHub",
        "url": "https://github.com/Mohamed-Boukra/NotiBac"
      }
    ],
    "featured": true,
    "status": "verified",
    "source": "GitHub README",
    "cv": true
  },
  {
    "id": "afrah",
    "kind": "project",
    "org": "ENSIA",
    "tags": ["Flutter", "Dart", "Firebase", "Provider", "easy_localization"],
    "featured": true,
    "status": "verified",
    "source": "Owner project description",
    "cv": true
  },
  {
    "id": "jibli-m3ak",
    "kind": "project",
    "org": "ENSIA",
    "tags": ["HTML", "CSS", "Tailwind CSS", "JavaScript", "Leaflet", "flatpickr"],
    "links": [
      {
        "label": "GitHub",
        "url": "https://github.com/Mohamed-Boukra/JibliM3ak"
      }
    ],
    "featured": true,
    "status": "verified",
    "source": "GitHub README",
    "cv": false
  },
  {
    "id": "library-management",
    "kind": "project",
    "org": "Personal",
    "tags": ["C++", "Qt"],
    "featured": false,
    "status": "needs-details",
    "source": "Candidate project",
    "cv": false
  },
  {
    "id": "bac-world",
    "kind": "community",
    "org": "BAC World",
    "role": "founder",
    "start": "2024",
    "end": "2026",
    "status": "self-reported",
    "source": "Owner",
    "cv": false
  },
  {
    "id": "academic-horizon-hub",
    "kind": "community",
    "org": "Academic Horizon Hub",
    "role": "manager",
    "start": "2024",
    "end": "2026",
    "status": "self-reported",
    "source": "Owner",
    "cv": false
  },
  {
    "id": "amo-discord",
    "kind": "community",
    "org": "Algerian Mathematical Olympiad",
    "role": "contributor",
    "start": "2026",
    "end": "2026",
    "status": "self-reported",
    "source": "Owner",
    "cv": false
  },
  {
    "id": "repo-ludolho",
    "kind": "repo",
    "org": "GitHub",
    "tags": ["Dart"],
    "links": [{ "label": "GitHub", "url": "https://github.com/Mohamed-Boukra/LudoLho" }],
    "status": "verified",
    "source": "GitHub repo list",
    "cv": false
  },
  {
    "id": "repo-dragonpedia",
    "kind": "repo",
    "org": "GitHub",
    "tags": ["Dart"],
    "links": [{ "label": "GitHub", "url": "https://github.com/Mohamed-Boukra/dragonpedia" }],
    "status": "verified",
    "source": "GitHub repo list",
    "cv": false
  },
  {
    "id": "repo-mobile-backend-flask",
    "kind": "repo",
    "org": "GitHub",
    "tags": ["Python"],
    "links": [{ "label": "GitHub", "url": "https://github.com/Mohamed-Boukra/mobile-backend-flask" }],
    "status": "verified",
    "source": "GitHub repo list",
    "cv": false
  },
  {
    "id": "repo-oop-ensia-labs",
    "kind": "repo",
    "org": "GitHub",
    "tags": ["C++"],
    "links": [{ "label": "GitHub", "url": "https://github.com/Mohamed-Boukra/OOP-ENSIA-Labs" }],
    "status": "verified",
    "source": "GitHub repo list",
    "cv": false
  },
  {
    "id": "repo-ensia-math-sols",
    "kind": "repo",
    "org": "GitHub",
    "tags": ["TeX"],
    "links": [{ "label": "GitHub", "url": "https://github.com/Mohamed-Boukra/ensia-math-sols" }],
    "status": "verified",
    "source": "GitHub repo list",
    "cv": false
  },
  {
    "id": "repo-ensia-linear-algebra-sols",
    "kind": "repo",
    "org": "GitHub",
    "tags": ["TeX"],
    "links": [{ "label": "GitHub", "url": "https://github.com/Mohamed-Boukra/ensia-linear-algebra-sols" }],
    "status": "verified",
    "source": "GitHub repo list",
    "cv": false
  },
  {
    "id": "repo-a2sv-problems",
    "kind": "repo",
    "org": "GitHub",
    "tags": ["Python"],
    "links": [{ "label": "GitHub", "url": "https://github.com/Mohamed-Boukra/A2SV_Problems" }],
    "status": "verified",
    "source": "GitHub repo list",
    "cv": false
  }
]


=== src\data\i18n\en.json ===
{
  "ensia": {
    "title": "Engineer's Degree in Artificial Intelligence",
    "summary": "École Nationale Supérieure en Intelligence Artificielle (ENSIA), Algiers. Third-year student (expected June 2029).",
    "bullets": [
      "Coursework: Data Structures & Algorithms (DSA1/DSA2), Object-Oriented Programming, Linux Systems Administration, Discrete Structures, Advanced Mathematics (Algebra, Analysis, Statistics & Probability), Databases, Mathematical Logic, Web Development."
    ]
  },
  "bac": {
    "title": "Algerian Baccalaureate in Mathematics",
    "summary": "Graduated with honors — 18.53/20."
  },
  "amo-external-relations": {
    "title": "Head of External Relations Department",
    "summary": "Algerian Mathematical Olympiad."
  },
  "amo-coach": {
    "title": "Math Olympiad Coach & Staff (earlier Team Member)",
    "summary": "Math Olympiad Coach and Staff (Jun 2024 – present); earlier Math Olympiad Team Member (Feb 2023 – Jun 2024).",
    "bullets": [
      {
        "text": "Coached 100+ high school students for national and international mathematics competitions.",
        "status": "self-reported",
        "source": "owner"
      }
    ]
  },
  "aoi": {
    "title": "Informatics Olympiad Team Member & Coach",
    "summary": "Team Member (Sep 2023 – present) and Coach (Oct 2024 – present), Algerian Olympiad in Informatics.",
    "bullets": [
      {
        "text": "Mentored and coached 50+ students in algorithms, data structures and problem-solving techniques.",
        "status": "self-reported",
        "source": "owner"
      },
      {
        "text": "Coordinated on-site selection tests and training camps.",
        "status": "self-reported",
        "source": "owner"
      }
    ]
  },
  "a2sv": {
    "title": "Computer Science Trainee (part-time)",
    "summary": "A2SV (Africa to Silicon Valley) — non-profit providing free software-engineering training to African students, focused on algorithms, data structures and competitive problem solving. Stack: C++, Data Structures.",
    "bullets": [
      {
        "text": "Consistently ranked 2nd in my group in the weekly contests.",
        "status": "self-reported",
        "source": "owner"
      }
    ]
  },
  "almo-2025": {
    "title": "Algerian Mathematical Olympiad — 2nd Edition",
    "summary": "Served as organizer, corrector, problem-selection committee member and coach (21 June – 8 July 2025; four certificates issued by the Ministry of National Education, 6 July 2025).",
    "bullets": [
      {
        "text": "National finals with 200+ participants.",
        "status": "self-reported",
        "source": "owner"
      }
    ]
  },
  "aoa-trainer": {
    "title": "Trainer, 2025 Rising Stars Online Training Program",
    "summary": "African Olympiad Academy (March – July 2025, remote).",
    "bullets": [
      {
        "text": "Students from 10+ African countries.",
        "status": "self-reported",
        "source": "owner"
      }
    ]
  },
  "naoi-2025": {
    "title": "1st North African Olympiad in Informatics",
    "summary": "Problem-selection committee member and invigilator (19 April 2025; two certificates)."
  },
  "naoi-2025-organizer-tester": {
    "title": "1st North African Olympiad in Informatics — Organizer & Problem Tester",
    "summary": "Listed on an earlier CV; awaiting supporting certificate details."
  },
  "ofm-2026-observer": {
    "title": "7th Olympiade Francophone de Mathématiques (Senior)",
    "summary": "Observer, 28–29 March 2026 (ADAM-Maths certificate)."
  },
  "almo-2025-committee-ledger": {
    "title": "Algerian Mathematical Olympiad — 2nd Edition",
    "summary": "Problem-selection committee member, 21 June – 8 July 2025."
  },
  "almo-2025-coach-ledger": {
    "title": "Algerian Mathematical Olympiad — 2nd Edition",
    "summary": "Coach, 21 June – 8 July 2025."
  },
  "almo-2025-organizer-ledger": {
    "title": "Algerian Mathematical Olympiad — 2nd Edition",
    "summary": "Organizer, 21 June – 8 July 2025."
  },
  "almo-2025-corrector-ledger": {
    "title": "Algerian Mathematical Olympiad — 2nd Edition",
    "summary": "Corrector, 21 June – 8 July 2025."
  },
  "naoi-2025-committee-ledger": {
    "title": "1st North African Olympiad in Informatics",
    "summary": "Problem-selection committee member, 19 April 2025."
  },
  "naoi-2025-invigilator-ledger": {
    "title": "1st North African Olympiad in Informatics",
    "summary": "Invigilator, 19 April 2025."
  },
  "bmo-2024": {
    "title": "Balkan Mathematical Olympiad 2024",
    "summary": "Contestant (2024)."
  },
  "ofm-2024": {
    "title": "5th Olympiade Francophone de Mathématiques (Senior)",
    "summary": "Contestant for Algeria, 23–24 March 2024."
  },
  "emc-2023": {
    "title": "12th European Mathematical Cup (Senior)",
    "summary": "Contestant, 9–17 December 2023."
  },
  "igo-2023": {
    "title": "10th Iranian Geometry Olympiad",
    "summary": "Contestant, 20 October 2023."
  },
  "almo-contestant": {
    "title": "Algerian Mathematical Olympiad",
    "summary": "Ranked among the top participants in the national round."
  },
  "bea-kyc": {
    "title": "BEA Digital KYC — Zero-Trust AI Biometric Onboarding",
    "highlight": "2nd place (runner-up) at TechnoCraft 2026",
    "summary": "End-to-end mobile KYC and biometric authentication built by a team of four at TechnoCraft 2026 (2nd edition, GDG On Campus ENSIA & Banque Extérieure d'Algérie, 26–28 Nov 2026) for remote onboarding against the Algerian biometric ID card.",
    "bullets": [
      "Zero-trust split: Android client (Flutter & Google ML Kit) acts purely as a guided capture assistant; a CUDA-accelerated FastAPI backend runs a 7-stage short-circuiting pipeline (single-use challenge, quality gate, randomized active liveness, screen-flash reflection check, passive anti-spoofing ensemble, same-session consistency, 1:1 ArcFace match + 1:N duplicate detection).",
      "On-device: ID-card scanner with anti-tampering checks, ICAO 9303 MRZ parser with check-digit validation, and a live-selfie state machine.",
      "Privacy & fraud controls: selfies processed in RAM only and purged; face templates encrypted with AES-256-GCM bound to the user; tiered escalation with cooldowns and human review; live AI X-Ray telemetry view; Arabic (RTL), French and English UI.",
      {
        "text": "Team brief metrics: LFW 10-fold accuracy 99.83% ± 0.20%, EER 0.30%, 0.00% false acceptance at 0.45 cosine threshold, 11.8 ms mean GPU latency per image.",
        "status": "self-reported",
        "source": "team brief"
      }
    ]
  },
  "exam-scheduler": {
    "title": "Intelligent University Exam Scheduling System",
    "summary": "ENSIA Introduction to AI course project (Spring 2026, team of 6). Built the CSP and Genetic Algorithm solvers, collected the ENSIA dataset, and implemented the website backend.",
    "bullets": [
      "Evaluated four solvers under one framework: Greedy (degree-ordered constructive), CSP (MRV & forward checking), A*, and Genetic Algorithm (PMX crossover, elitism, tournament selection).",
      "Locally built ENSIA dataset: 780 students, 29 exams (Semester 1) and 26 (Semester 2), 3 rooms, 10 timeslots (~22% conflict density), plus 20 external benchmarks (11 Toronto, 2 Melbourne, 7 synthetic).",
      "FastAPI backend streaming progress via Server-Sent Events to a vanilla-JS SPA with a Master Schedule grid and three student-conflict heatmaps.",
      "All four solvers achieved 100% coverage with zero hard-constraint violations on both semesters; Greedy was fastest and gentlest on student day-load, CSP and GA converged to near-identical fitness, and A* packed exams into early days."
    ]
  },
  "notibac": {
    "title": "NotiBac",
    "summary": "Flutter app that pops interactive flip-card flashcards over any Android app to help baccalaureate students memorize history dates (MIT license, APK on GitHub Releases).",
    "bullets": [
      "Customizable lists, popup position, frequency (5 min to 2 h), Do-Not-Disturb hours, 7-step interactive onboarding, and three default Baccalaureate history units.",
      "Native Kotlin layer using WindowManager system overlay, a foreground service and scheduler reading Flutter's shared-preferences file directly so popups work even when the Flutter engine is not running."
    ]
  },
  "afrah": {
    "title": "Afrah",
    "summary": "Cross-platform mobile marketplace for weddings in Algeria (ENSIA Mobile Development course project), connecting couples with venues and service providers.",
    "bullets": [
      "Guest-first browsing without an account; filter by wilaya, commune, guest capacity, price range and date availability; availability calendars, map previews, favorites, and one-tap phone or WhatsApp contact.",
      "Authenticated business portal for publishing and managing multi-step listings, photo galleries and availability.",
      "Built with Flutter modular shell navigation, Provider state management, easy_localization (Arabic RTL, English, French), Firebase Auth, Cloud Firestore, Firebase Storage, and url_launcher."
    ]
  },
  "jibli-m3ak": {
    "title": "JibliM3ak",
    "summary": "Platform connecting buyers in Algeria with travelers worldwide to transport items safely and transparently (front-end team of 4). Built the dashboard, trip-announcement and item-request pages.",
    "bullets": [
      "Platform features: validated sign-up/login, profile completion, searchable & filterable dashboard, trip and item-request announcements, messaging, transaction history, and dark mode."
    ]
  },
  "library-management": {
    "title": "Library Management System",
    "summary": "Desktop library management application in C++ with a Qt GUI (in development)."
  },
  "bac-world": {
    "title": "Co-founder, BAC World",
    "summary": "Academic community for Algerian baccalaureate students (2024–2026).",
    "bullets": [
      {
        "text": "1,000+ members.",
        "status": "self-reported",
        "source": "owner"
      }
    ]
  },
  "academic-horizon-hub": {
    "title": "Co-owner & early co-manager, Academic Horizon Hub",
    "summary": "Academic community sharing opportunities and guidance (2024–2026).",
    "bullets": [
      {
        "text": "1,000+ members.",
        "status": "self-reported",
        "source": "owner"
      }
    ]
  },
  "amo-discord": {
    "title": "Contributor, AMO Discord Server",
    "summary": "Helped with the Algerian Mathematical Olympiad's Discord server (2026)."
  },
  "repo-ludolho": {
    "title": "LudoLho",
    "summary": "Dart repository on GitHub."
  },
  "repo-dragonpedia": {
    "title": "dragonpedia",
    "summary": "Dart repository on GitHub."
  },
  "repo-mobile-backend-flask": {
    "title": "mobile-backend-flask",
    "summary": "Python repository on GitHub."
  },
  "repo-oop-ensia-labs": {
    "title": "OOP-ENSIA-Labs",
    "summary": "C++ repository on GitHub."
  },
  "repo-ensia-math-sols": {
    "title": "ensia-math-sols",
    "summary": "TeX repository on GitHub."
  },
  "repo-ensia-linear-algebra-sols": {
    "title": "ensia-linear-algebra-sols",
    "summary": "TeX repository on GitHub."
  },
  "repo-a2sv-problems": {
    "title": "A2SV_Problems",
    "summary": "Python repository on GitHub."
  }
}


=== src\data\i18n\fr.json ===
{
  "ensia": {
    "title": "Diplôme d'ingénieur en Intelligence Artificielle",
    "summary": "École Nationale Supérieure en Intelligence Artificielle (ENSIA), Alger. Étudiant en 3e année (diplôme prévu en juin 2029).",
    "bullets": [
      "Enseignements : Structures de données et algorithmes (DSA1/DSA2), Programmation orientée objet, Administration systèmes Linux, Structures discrètes, Mathématiques avancées (algèbre, analyse, probabilités et statistiques), Bases de données, Logique mathématique, Développement web."
    ]
  },
  "bac": {
    "title": "Baccalauréat algérien — Série Mathématiques",
    "summary": "Obtenu avec mention — 18,53/20."
  },
  "amo-external-relations": {
    "title": "Responsable du département des relations extérieures",
    "summary": "Algerian Mathematical Olympiad."
  },
  "amo-coach": {
    "title": "Entraîneur et membre du staff (auparavant membre de l'équipe)",
    "summary": "Entraîneur et membre du staff à l'Algerian Mathematical Olympiad (juin 2024 – présent) ; auparavant membre de l'équipe nationale (fév. 2023 – juin 2024).",
    "bullets": [
      {
        "text": "Entraînement de plus de 100 lycéens pour les compétitions nationales et internationales de mathématiques.",
        "status": "self-reported",
        "source": "owner"
      }
    ]
  },
  "aoi": {
    "title": "Membre de l'équipe et entraîneur — Olympiade Algérienne d'Informatique",
    "summary": "Membre de l'équipe (sept. 2023 – présent) et entraîneur (oct. 2024 – présent), Algerian Olympiad in Informatics.",
    "bullets": [
      {
        "text": "Encadrement et entraînement de plus de 50 élèves en algorithmique, structures de données et résolution de problèmes.",
        "status": "self-reported",
        "source": "owner"
      },
      {
        "text": "Coordination des tests de sélection sur site et des stages d'entraînement.",
        "status": "self-reported",
        "source": "owner"
      }
    ]
  },
  "a2sv": {
    "title": "Stagiaire en informatique (temps partiel)",
    "summary": "A2SV (Africa to Silicon Valley) — organisation à but non lucratif offrant une formation gratuite en génie logiciel aux étudiants africains, axée sur l'algorithmique, les structures de données et la résolution de problèmes. Technologies : C++, Structures de données.",
    "bullets": [
      {
        "text": "Classé régulièrement 2e de mon groupe lors des concours hebdomadaires.",
        "status": "self-reported",
        "source": "owner"
      }
    ]
  },
  "almo-2025": {
    "title": "Algerian Mathematical Olympiad — 2e édition",
    "summary": "Organisateur, correcteur, membre du comité de sélection des problèmes et entraîneur (21 juin – 8 juillet 2025 ; quatre attestations du ministère de l'Éducation nationale, 6 juillet 2025).",
    "bullets": [
      {
        "text": "Finales nationales réunissant plus de 200 participants.",
        "status": "self-reported",
        "source": "owner"
      }
    ]
  },
  "aoa-trainer": {
    "title": "Formateur — Programme en ligne Rising Stars 2025",
    "summary": "African Olympiad Academy (mars – juillet 2025, à distance).",
    "bullets": [
      {
        "text": "Élèves issus de plus de 10 pays africains.",
        "status": "self-reported",
        "source": "owner"
      }
    ]
  },
  "naoi-2025": {
    "title": "1re North African Olympiad in Informatics",
    "summary": "Membre du comité de sélection des problèmes et surveillant (19 avril 2025 ; deux attestations)."
  },
  "naoi-2025-organizer-tester": {
    "title": "1re North African Olympiad in Informatics — Organisateur et testeur",
    "summary": "Mentionné sur un ancien CV ; en attente de justificatif."
  },
  "ofm-2026-observer": {
    "title": "7e Olympiade Francophone de Mathématiques (Senior)",
    "summary": "Observateur, 28–29 mars 2026 (attestation ADAM-Maths)."
  },
  "almo-2025-committee-ledger": {
    "title": "Algerian Mathematical Olympiad — 2e édition",
    "summary": "Membre du comité de sélection des problèmes, 21 juin – 8 juillet 2025."
  },
  "almo-2025-coach-ledger": {
    "title": "Algerian Mathematical Olympiad — 2e édition",
    "summary": "Entraîneur, 21 juin – 8 juillet 2025."
  },
  "almo-2025-organizer-ledger": {
    "title": "Algerian Mathematical Olympiad — 2e édition",
    "summary": "Organisateur, 21 juin – 8 juillet 2025."
  },
  "almo-2025-corrector-ledger": {
    "title": "Algerian Mathematical Olympiad — 2e édition",
    "summary": "Correcteur, 21 juin – 8 juillet 2025."
  },
  "naoi-2025-committee-ledger": {
    "title": "1re North African Olympiad in Informatics",
    "summary": "Membre du comité de sélection des problèmes, 19 avril 2025."
  },
  "naoi-2025-invigilator-ledger": {
    "title": "1re North African Olympiad in Informatics",
    "summary": "Surveillant, 19 avril 2025."
  },
  "bmo-2024": {
    "title": "Balkan Mathematical Olympiad 2024",
    "summary": "Candidat (2024)."
  },
  "ofm-2024": {
    "title": "5e Olympiade Francophone de Mathématiques (Senior)",
    "summary": "Candidat pour l'Algérie, 23–24 mars 2024."
  },
  "emc-2023": {
    "title": "12e European Mathematical Cup (Senior)",
    "summary": "Candidat, 9–17 décembre 2023."
  },
  "igo-2023": {
    "title": "10e Iranian Geometry Olympiad",
    "summary": "Candidat, 20 octobre 2023."
  },
  "almo-contestant": {
    "title": "Algerian Mathematical Olympiad",
    "summary": "Classé parmi les meilleurs participants au tour national."
  },
  "bea-kyc": {
    "title": "BEA Digital KYC — Vérification d'identité biométrique par IA",
    "highlight": "2e place à TechnoCraft 2026",
    "summary": "Solution mobile complète de KYC et d'authentification biométrique réalisée par une équipe de quatre personnes lors de TechnoCraft 2026 (2e édition, GDG On Campus ENSIA & Banque Extérieure d'Algérie, 26–28 nov. 2026) pour l'entrée en relation à distance avec la carte nationale biométrique algérienne.",
    "bullets": [
      "Architecture « zero-trust » : le client Android (Flutter et Google ML Kit) sert uniquement d'assistant de capture guidée ; un backend FastAPI accéléré par CUDA exécute un pipeline en 7 étapes à court-circuit (défi à usage unique, contrôle qualité, détection de vivacité active aléatoire, réflexion d'écran, ensemble anti-usurpation passif, cohérence intra-session, appariement ArcFace 1:1 et détection de doublons 1:N).",
      "Sur l'appareil : lecteur de carte d'identité avec détection de falsification, analyseur MRZ ICAO 9303 avec validation des chiffres de contrôle et machine à états pour le selfie en direct.",
      "Confidentialité et lutte contre la fraude : selfies traités uniquement en mémoire vive puis effacés ; gabarits faciaux chiffrés en AES-256-GCM liés à l'utilisateur ; escalade par paliers avec délais et revue humaine ; vue télémétrique « AI X-Ray » ; interface en arabe (RTL), français et anglais.",
      {
        "text": "Métriques du dossier d'équipe : précision LFW (10 plis) 99,83 % ± 0,20 %, EER 0,30 %, 0,00 % de fausse acceptation au seuil cosinus 0,45, latence GPU moyenne de 11,8 ms par image.",
        "status": "self-reported",
        "source": "team brief"
      }
    ]
  },
  "exam-scheduler": {
    "title": "Système intelligent de planification des examens universitaires",
    "summary": "Projet du module Introduction à l'IA à l'ENSIA (printemps 2026, équipe de 6). Réalisation des solveurs CSP et Algorithme Génétique, collecte du jeu de données de l'ENSIA et développement du backend web.",
    "bullets": [
      "Évaluation de quatre solveurs dans un cadre unifié : Glouton (constructif par degré), CSP (MRV et forward checking), A* et Algorithme Génétique (croisement PMX, élitisme, sélection par tournoi).",
      "Jeu de données local ENSIA : 780 étudiants, 29 examens (semestre 1) et 26 (semestre 2), 3 salles, 10 créneaux (~22 % de densité de conflits), complété par 20 benchmarks externes (11 Toronto, 2 Melbourne, 7 synthétiques).",
      "Backend FastAPI diffusant l'avancement via Server-Sent Events vers une application web en JavaScript natif dotée d'une grille d'emploi du temps et de trois cartes de chaleur des conflits.",
      "Les quatre solveurs ont atteint 100 % de couverture sans aucune violation de contrainte stricte sur les deux semestres ; le glouton était le plus rapide et le plus doux sur la charge journalière, CSP et AG ont convergé vers une qualité quasi identique, et A* a concentré les examens sur les premiers jours."
    ]
  },
  "notibac": {
    "title": "NotiBac",
    "summary": "Application Flutter affichant des cartes mémoire interactives par-dessus n'importe quelle application Android pour aider les lycéens à mémoriser les dates d'histoire du baccalauréat (licence MIT, APK sur GitHub Releases).",
    "bullets": [
      "Listes personnalisables, position de la fenêtre, fréquence (de 5 min à 2 h), plage « Ne pas déranger », accueil interactif en 7 étapes et trois unités d'histoire du programme du baccalauréat incluses.",
      "Couche native Kotlin utilisant WindowManager en superposition système, un service au premier plan et un planificateur lisant directement le fichier SharedPreferences de Flutter afin que les rappels fonctionnent même lorsque le moteur Flutter est arrêté."
    ]
  },
  "afrah": {
    "title": "Afrah",
    "summary": "Place de marché mobile multiplateforme dédiée aux mariages en Algérie (projet du module Développement Mobile à l'ENSIA), mettant en relation les couples avec des salles et prestataires.",
    "bullets": [
      "Navigation sans compte dès l'ouverture ; filtrage par wilaya, commune, capacité d'accueil, budget et disponibilité ; calendriers, aperçus cartographiques, favoris et contact direct par téléphone ou WhatsApp.",
      "Portail authentifié pour les professionnels permettant de publier et gérer leurs annonces, galeries photos et disponibilités.",
      "Architecture modulaire Flutter avec navigation par shell, gestion d'état Provider, easy_localization (arabe RTL, anglais, français), Firebase Auth, Cloud Firestore, Firebase Storage et url_launcher."
    ]
  },
  "jibli-m3ak": {
    "title": "JibliM3ak",
    "summary": "Plateforme reliant des acheteurs en Algérie à des voyageurs à l'international pour transporter des articles de manière sûre et transparente (équipe front-end de 4). Réalisation du tableau de bord et des pages d'annonce de trajet et de demande d'article.",
    "bullets": [
      "Fonctionnalités de la plateforme : inscription/connexion avec validation, complétion de profil, tableau de bord avec recherche et filtres, annonces de trajets et de demandes, messagerie, historique des transactions et mode sombre."
    ]
  },
  "library-management": {
    "title": "Système de gestion de bibliothèque",
    "summary": "Application de bureau de gestion de bibliothèque en C++ avec interface graphique Qt (en cours de développement)."
  },
  "bac-world": {
    "title": "Cofondateur, BAC World",
    "summary": "Communauté académique pour les élèves algériens du baccalauréat (2024–2026).",
    "bullets": [
      {
        "text": "Plus de 1 000 membres.",
        "status": "self-reported",
        "source": "owner"
      }
    ]
  },
  "academic-horizon-hub": {
    "title": "Copropriétaire et parmi les premiers co-gestionnaires, Academic Horizon Hub",
    "summary": "Communauté académique de partage d'opportunités et d'orientation (2024–2026).",
    "bullets": [
      {
        "text": "Plus de 1 000 membres.",
        "status": "self-reported",
        "source": "owner"
      }
    ]
  },
  "amo-discord": {
    "title": "Contributeur, serveur Discord de l'AMO",
    "summary": "Contribution au serveur Discord de l'Algerian Mathematical Olympiad (2026)."
  },
  "repo-ludolho": {
    "title": "LudoLho",
    "summary": "Dépôt Dart sur GitHub."
  },
  "repo-dragonpedia": {
    "title": "dragonpedia",
    "summary": "Dépôt Dart sur GitHub."
  },
  "repo-mobile-backend-flask": {
    "title": "mobile-backend-flask",
    "summary": "Dépôt Python sur GitHub."
  },
  "repo-oop-ensia-labs": {
    "title": "OOP-ENSIA-Labs",
    "summary": "Dépôt C++ sur GitHub."
  },
  "repo-ensia-math-sols": {
    "title": "ensia-math-sols",
    "summary": "Dépôt TeX sur GitHub."
  },
  "repo-ensia-linear-algebra-sols": {
    "title": "ensia-linear-algebra-sols",
    "summary": "Dépôt TeX sur GitHub."
  },
  "repo-a2sv-problems": {
    "title": "A2SV_Problems",
    "summary": "Dépôt Python sur GitHub."
  }
}


=== src\data\i18n\fr.review.json ===
{
  "_note": "Generated list of all French strings for owner proofreading. Edit src/data/i18n/fr.json, ui.fr.json, puzzles.json, or identity.json.",
  "identity": {
    "location": "Alger (Bordj El Bahri), Algérie",
    "languagesSpoken": [
      {
        "name": "Arabe",
        "level": "Langue maternelle"
      },
      {
        "name": "Anglais",
        "level": "Courant"
      },
      {
        "name": "Français",
        "level": "Courant"
      }
    ],
    "interests": [
      "Échecs en compétition",
      "Philosophie, en particulier la logique et le raisonnement",
      "Randonnée",
      "IA et énigmes mathématiques"
    ]
  },
  "entries": {
    "ensia": {
      "title": "Diplôme d'ingénieur en Intelligence Artificielle",
      "summary": "École Nationale Supérieure en Intelligence Artificielle (ENSIA), Alger. Étudiant en 3e année (diplôme prévu en juin 2029).",
      "bullets": [
        "Enseignements : Structures de données et algorithmes (DSA1/DSA2), Programmation orientée objet, Administration systèmes Linux, Structures discrètes, Mathématiques avancées (algèbre, analyse, probabilités et statistiques), Bases de données, Logique mathématique, Développement web."
      ]
    },
    "bac": {
      "title": "Baccalauréat algérien — Série Mathématiques",
      "summary": "Obtenu avec mention — 18,53/20."
    },
    "amo-external-relations": {
      "title": "Responsable du département des relations extérieures",
      "summary": "Algerian Mathematical Olympiad."
    },
    "amo-coach": {
      "title": "Entraîneur et membre du staff (auparavant membre de l'équipe)",
      "summary": "Entraîneur et membre du staff à l'Algerian Mathematical Olympiad (juin 2024 – présent) ; auparavant membre de l'équipe nationale (fév. 2023 – juin 2024).",
      "bullets": [
        {
          "text": "Entraînement de plus de 100 lycéens pour les compétitions nationales et internationales de mathématiques.",
          "status": "self-reported",
          "source": "owner"
        }
      ]
    },
    "aoi": {
      "title": "Membre de l'équipe et entraîneur — Olympiade Algérienne d'Informatique",
      "summary": "Membre de l'équipe (sept. 2023 – présent) et entraîneur (oct. 2024 – présent), Algerian Olympiad in Informatics.",
      "bullets": [
        {
          "text": "Encadrement et entraînement de plus de 50 élèves en algorithmique, structures de données et résolution de problèmes.",
          "status": "self-reported",
          "source": "owner"
        },
        {
          "text": "Coordination des tests de sélection sur site et des stages d'entraînement.",
          "status": "self-reported",
          "source": "owner"
        }
      ]
    },
    "a2sv": {
      "title": "Stagiaire en informatique (temps partiel)",
      "summary": "A2SV (Africa to Silicon Valley) — organisation à but non lucratif offrant une formation gratuite en génie logiciel aux étudiants africains, axée sur l'algorithmique, les structures de données et la résolution de problèmes. Technologies : C++, Structures de données.",
      "bullets": [
        {
          "text": "Classé régulièrement 2e de mon groupe lors des concours hebdomadaires.",
          "status": "self-reported",
          "source": "owner"
        }
      ]
    },
    "almo-2025": {
      "title": "Algerian Mathematical Olympiad — 2e édition",
      "summary": "Organisateur, correcteur, membre du comité de sélection des problèmes et entraîneur (21 juin – 8 juillet 2025 ; quatre attestations du ministère de l'Éducation nationale, 6 juillet 2025).",
      "bullets": [
        {
          "text": "Finales nationales réunissant plus de 200 participants.",
          "status": "self-reported",
          "source": "owner"
        }
      ]
    },
    "aoa-trainer": {
      "title": "Formateur — Programme en ligne Rising Stars 2025",
      "summary": "African Olympiad Academy (mars – juillet 2025, à distance).",
      "bullets": [
        {
          "text": "Élèves issus de plus de 10 pays africains.",
          "status": "self-reported",
          "source": "owner"
        }
      ]
    },
    "naoi-2025": {
      "title": "1re North African Olympiad in Informatics",
      "summary": "Membre du comité de sélection des problèmes et surveillant (19 avril 2025 ; deux attestations)."
    },
    "naoi-2025-organizer-tester": {
      "title": "1re North African Olympiad in Informatics — Organisateur et testeur",
      "summary": "Mentionné sur un ancien CV ; en attente de justificatif."
    },
    "ofm-2026-observer": {
      "title": "7e Olympiade Francophone de Mathématiques (Senior)",
      "summary": "Observateur, 28–29 mars 2026 (attestation ADAM-Maths)."
    },
    "almo-2025-committee-ledger": {
      "title": "Algerian Mathematical Olympiad — 2e édition",
      "summary": "Membre du comité de sélection des problèmes, 21 juin – 8 juillet 2025."
    },
    "almo-2025-coach-ledger": {
      "title": "Algerian Mathematical Olympiad — 2e édition",
      "summary": "Entraîneur, 21 juin – 8 juillet 2025."
    },
    "almo-2025-organizer-ledger": {
      "title": "Algerian Mathematical Olympiad — 2e édition",
      "summary": "Organisateur, 21 juin – 8 juillet 2025."
    },
    "almo-2025-corrector-ledger": {
      "title": "Algerian Mathematical Olympiad — 2e édition",
      "summary": "Correcteur, 21 juin – 8 juillet 2025."
    },
    "naoi-2025-committee-ledger": {
      "title": "1re North African Olympiad in Informatics",
      "summary": "Membre du comité de sélection des problèmes, 19 avril 2025."
    },
    "naoi-2025-invigilator-ledger": {
      "title": "1re North African Olympiad in Informatics",
      "summary": "Surveillant, 19 avril 2025."
    },
    "bmo-2024": {
      "title": "Balkan Mathematical Olympiad 2024",
      "summary": "Candidat (2024)."
    },
    "ofm-2024": {
      "title": "5e Olympiade Francophone de Mathématiques (Senior)",
      "summary": "Candidat pour l'Algérie, 23–24 mars 2024."
    },
    "emc-2023": {
      "title": "12e European Mathematical Cup (Senior)",
      "summary": "Candidat, 9–17 décembre 2023."
    },
    "igo-2023": {
      "title": "10e Iranian Geometry Olympiad",
      "summary": "Candidat, 20 octobre 2023."
    },
    "almo-contestant": {
      "title": "Algerian Mathematical Olympiad",
      "summary": "Classé parmi les meilleurs participants au tour national."
    },
    "bea-kyc": {
      "title": "BEA Digital KYC — Vérification d'identité biométrique par IA",
      "highlight": "2e place à TechnoCraft 2026",
      "summary": "Solution mobile complète de KYC et d'authentification biométrique réalisée par une équipe de quatre personnes lors de TechnoCraft 2026 (2e édition, GDG On Campus ENSIA & Banque Extérieure d'Algérie, 26–28 nov. 2026) pour l'entrée en relation à distance avec la carte nationale biométrique algérienne.",
      "bullets": [
        "Architecture « zero-trust » : le client Android (Flutter et Google ML Kit) sert uniquement d'assistant de capture guidée ; un backend FastAPI accéléré par CUDA exécute un pipeline en 7 étapes à court-circuit (défi à usage unique, contrôle qualité, détection de vivacité active aléatoire, réflexion d'écran, ensemble anti-usurpation passif, cohérence intra-session, appariement ArcFace 1:1 et détection de doublons 1:N).",
        "Sur l'appareil : lecteur de carte d'identité avec détection de falsification, analyseur MRZ ICAO 9303 avec validation des chiffres de contrôle et machine à états pour le selfie en direct.",
        "Confidentialité et lutte contre la fraude : selfies traités uniquement en mémoire vive puis effacés ; gabarits faciaux chiffrés en AES-256-GCM liés à l'utilisateur ; escalade par paliers avec délais et revue humaine ; vue télémétrique « AI X-Ray » ; interface en arabe (RTL), français et anglais.",
        {
          "text": "Métriques du dossier d'équipe : précision LFW (10 plis) 99,83 % ± 0,20 %, EER 0,30 %, 0,00 % de fausse acceptation au seuil cosinus 0,45, latence GPU moyenne de 11,8 ms par image.",
          "status": "self-reported",
          "source": "team brief"
        }
      ]
    },
    "exam-scheduler": {
      "title": "Système intelligent de planification des examens universitaires",
      "summary": "Projet du module Introduction à l'IA à l'ENSIA (printemps 2026, équipe de 6). Réalisation des solveurs CSP et Algorithme Génétique, collecte du jeu de données de l'ENSIA et développement du backend web.",
      "bullets": [
        "Évaluation de quatre solveurs dans un cadre unifié : Glouton (constructif par degré), CSP (MRV et forward checking), A* et Algorithme Génétique (croisement PMX, élitisme, sélection par tournoi).",
        "Jeu de données local ENSIA : 780 étudiants, 29 examens (semestre 1) et 26 (semestre 2), 3 salles, 10 créneaux (~22 % de densité de conflits), complété par 20 benchmarks externes (11 Toronto, 2 Melbourne, 7 synthétiques).",
        "Backend FastAPI diffusant l'avancement via Server-Sent Events vers une application web en JavaScript natif dotée d'une grille d'emploi du temps et de trois cartes de chaleur des conflits.",
        "Les quatre solveurs ont atteint 100 % de couverture sans aucune violation de contrainte stricte sur les deux semestres ; le glouton était le plus rapide et le plus doux sur la charge journalière, CSP et AG ont convergé vers une qualité quasi identique, et A* a concentré les examens sur les premiers jours."
      ]
    },
    "notibac": {
      "title": "NotiBac",
      "summary": "Application Flutter affichant des cartes mémoire interactives par-dessus n'importe quelle application Android pour aider les lycéens à mémoriser les dates d'histoire du baccalauréat (licence MIT, APK sur GitHub Releases).",
      "bullets": [
        "Listes personnalisables, position de la fenêtre, fréquence (de 5 min à 2 h), plage « Ne pas déranger », accueil interactif en 7 étapes et trois unités d'histoire du programme du baccalauréat incluses.",
        "Couche native Kotlin utilisant WindowManager en superposition système, un service au premier plan et un planificateur lisant directement le fichier SharedPreferences de Flutter afin que les rappels fonctionnent même lorsque le moteur Flutter est arrêté."
      ]
    },
    "afrah": {
      "title": "Afrah",
      "summary": "Place de marché mobile multiplateforme dédiée aux mariages en Algérie (projet du module Développement Mobile à l'ENSIA), mettant en relation les couples avec des salles et prestataires.",
      "bullets": [
        "Navigation sans compte dès l'ouverture ; filtrage par wilaya, commune, capacité d'accueil, budget et disponibilité ; calendriers, aperçus cartographiques, favoris et contact direct par téléphone ou WhatsApp.",
        "Portail authentifié pour les professionnels permettant de publier et gérer leurs annonces, galeries photos et disponibilités.",
        "Architecture modulaire Flutter avec navigation par shell, gestion d'état Provider, easy_localization (arabe RTL, anglais, français), Firebase Auth, Cloud Firestore, Firebase Storage et url_launcher."
      ]
    },
    "jibli-m3ak": {
      "title": "JibliM3ak",
      "summary": "Plateforme reliant des acheteurs en Algérie à des voyageurs à l'international pour transporter des articles de manière sûre et transparente (équipe front-end de 4). Réalisation du tableau de bord et des pages d'annonce de trajet et de demande d'article.",
      "bullets": [
        "Fonctionnalités de la plateforme : inscription/connexion avec validation, complétion de profil, tableau de bord avec recherche et filtres, annonces de trajets et de demandes, messagerie, historique des transactions et mode sombre."
      ]
    },
    "library-management": {
      "title": "Système de gestion de bibliothèque",
      "summary": "Application de bureau de gestion de bibliothèque en C++ avec interface graphique Qt (en cours de développement)."
    },
    "bac-world": {
      "title": "Cofondateur, BAC World",
      "summary": "Communauté académique pour les élèves algériens du baccalauréat (2024–2026).",
      "bullets": [
        {
          "text": "Plus de 1 000 membres.",
          "status": "self-reported",
          "source": "owner"
        }
      ]
    },
    "academic-horizon-hub": {
      "title": "Copropriétaire et parmi les premiers co-gestionnaires, Academic Horizon Hub",
      "summary": "Communauté académique de partage d'opportunités et d'orientation (2024–2026).",
      "bullets": [
        {
          "text": "Plus de 1 000 membres.",
          "status": "self-reported",
          "source": "owner"
        }
      ]
    },
    "amo-discord": {
      "title": "Contributeur, serveur Discord de l'AMO",
      "summary": "Contribution au serveur Discord de l'Algerian Mathematical Olympiad (2026)."
    },
    "repo-ludolho": {
      "title": "LudoLho",
      "summary": "Dépôt Dart sur GitHub."
    },
    "repo-dragonpedia": {
      "title": "dragonpedia",
      "summary": "Dépôt Dart sur GitHub."
    },
    "repo-mobile-backend-flask": {
      "title": "mobile-backend-flask",
      "summary": "Dépôt Python sur GitHub."
    },
    "repo-oop-ensia-labs": {
      "title": "OOP-ENSIA-Labs",
      "summary": "Dépôt C++ sur GitHub."
    },
    "repo-ensia-math-sols": {
      "title": "ensia-math-sols",
      "summary": "Dépôt TeX sur GitHub."
    },
    "repo-ensia-linear-algebra-sols": {
      "title": "ensia-linear-algebra-sols",
      "summary": "Dépôt TeX sur GitHub."
    },
    "repo-a2sv-problems": {
      "title": "A2SV_Problems",
      "summary": "Dépôt Python sur GitHub."
    }
  },
  "ui": {
    "meta": {
      "title": "mohamed(1) — Mohamed Boukra | Étudiant en IA & Entraîneur d'Olympiades",
      "description": "Portfolio personnel de Mohamed Boukra, étudiant en 3e année d'ingénierie en IA à l'ENSIA (Alger), entraîneur d'olympiades, organisateur et membre de comités de sélection.",
      "skipToContent": "Aller à la page de manuel"
    },
    "header": {
      "manualTitle": "MOHAMED(1)",
      "manualLeft": "mohamed(1)",
      "cliToggle": ">_ CLI",
      "guiToggle": "⊞ GUI",
      "themeLight": "☀",
      "themeDark": "☾",
      "themeLabel": "Changer le thème de couleur",
      "modeLabel": "Basculer le terminal CLI",
      "langLabel": "Passer le site en anglais",
      "paletteHint": "Cmd/Ctrl+K"
    },
    "sections": {
      "name": "NOM",
      "synopsis": "SYNOPSIS",
      "description": "DESCRIPTION",
      "education": "FORMATION",
      "experience": "EXPÉRIENCE",
      "competitions": "COMPÉTITIONS",
      "projects": "PROJETS",
      "skills": "COMPÉTENCES",
      "interests": "CENTRES D'INTÉRÊT",
      "seeAlso": "VOIR AUSSI",
      "author": "AUTEUR"
    },
    "hero": {
      "tagline": "mohamed — étudiant en ingénierie IA, entraîneur et organisateur d'olympiades",
      "subtitle": "Étudiant en 3e année d'ingénierie en Intelligence Artificielle à l'ENSIA (Alger). Parcours en mathématiques de compétition ; entre mathématiques et machines.",
      "stats": {
        "certs": "attestations archivées",
        "roles": "rôles distincts exercés",
        "years": "ans dans l'équipe olympique",
        "editions": "éditions olympiques encadrées"
      },
      "geometry": {
        "title": "géométrie en direct · droite d'Euler et cercle des 9 points",
        "ariaLabel": "Construction interactive de géométrie euclidienne du triangle ABC avec son cercle circonscrit, le cercle des neuf points, la droite d'Euler, le centre de gravité, l'orthocentre et le centre circonscrit. Déplacez les sommets ou utilisez les flèches.",
        "description": "Triangle ABC à sommets déplaçables. Le cercle des neuf points passe par les milieux des côtés et a pour rayon R/2.",
        "readoutPrefix": "R =",
        "readoutMid": "rayon des 9 points = R/2 =",
        "reset": "Réinitialiser"
      }
    },
    "synopsis": {
      "email": "--email",
      "cv": "--cv",
      "github": "--github",
      "linkedin": "--linkedin",
      "cvLabel": "Télécharger le CV (PDF)"
    },
    "description": [
      "Étudiant en 3e année d'ingénierie en Intelligence Artificielle à l'ENSIA (Alger), avec un parcours en mathématiques de compétition : inégalités, théorie des nombres, combinatoire et géométrie euclidienne.",
      "Actif dans la communauté olympique algérienne depuis 2023 : d'abord membre des équipes nationales de mathématiques et d'informatique, aujourd'hui entraîneur, organisateur, membre de comités de sélection des problèmes et responsable des relations extérieures à l'Algerian Mathematical Olympiad.",
      "Construit entre les mathématiques et les machines : développement mobile et backend, IA appliquée et intérêt de longue date pour les fondements mathématiques de l'IA."
    ],
    "labels": {
      "selfReported": "déclaré",
      "needsDetails": "à préciser",
      "certificate": "Attestation",
      "certificates": "Attestations",
      "present": "présent",
      "allRoles": "Tous",
      "filterByRole": "Filtrer par rôle",
      "featuredProjects": "Projets logiciels phares",
      "communityProjects": "Communauté",
      "alsoOnGithub": "Également sur GitHub",
      "timelineView": "Historique git du parcours",
      "copyEmail": "copier l'e-mail",
      "copied": "copié !",
      "showPhone": "afficher le téléphone",
      "phoneLabel": "Téléphone",
      "emailLabel": "E-mail",
      "locationLabel": "Localisation",
      "languagesLabel": "Langues",
      "skillGroups": {
        "languages": "Langages",
        "mobileAndBackend": "Mobile et Backend",
        "tools": "Outils",
        "systems": "Systèmes",
        "familiar": "Notions (en apprentissage)"
      },
      "tocTitle": "SOMMAIRE"
    },
    "roles": {
      "contestant": "candidat",
      "observer": "observateur",
      "organizer": "organisateur",
      "committee": "comité",
      "coach": "entraîneur",
      "corrector": "correcteur",
      "trainer": "formateur",
      "invigilator": "surveillant",
      "participant": "participant",
      "founder": "cofondateur",
      "manager": "co-gestionnaire",
      "contributor": "contributeur"
    },
    "statusBar": {
      "guiMode": "-- GUI --",
      "shellMode": "-- SHELL --",
      "lineCol": "Ln {line}, Col 1",
      "encoding": "UTF-8 · LF · FR",
      "found": "{count}/{total} découvertes"
    },
    "palette": {
      "placeholder": "Tapez une commande ou allez à une section...",
      "empty": "Aucune commande ou section correspondante.",
      "sectionsGroup": "Sections",
      "commandsGroup": "Commandes du terminal"
    },
    "shell": {
      "welcome": "Terminal interactif mohamed(1) — tapez 'help' ou touchez une commande ci-dessous. Appuyez sur Échap ou ~ pour revenir au mode GUI.",
      "prompt": "guest@mohamed:~$",
      "inputLabel": "Entrée de commande du terminal",
      "unknownCommand": "Commande inconnue : '{cmd}'. Vouliez-vous dire '{suggestion}' ? Tapez 'help' pour la liste.",
      "unknownNoSuggestion": "Commande inconnue : '{cmd}'. Tapez 'help' pour voir les commandes disponibles.",
      "missingArg": "Argument manquant. Essayez : {usage}",
      "notFound": "{path} : Aucun fichier ou dossier de ce type",
      "isDirectory": "{path} : Est un dossier",
      "notDirectory": "{path} : N'est pas un dossier",
      "exitHint": "Utilisez 'gui' (ou appuyez sur Échap / ~) pour revenir à la page de manuel.",
      "themeChanged": "Thème changé en '{theme}'.",
      "themeList": "Thèmes disponibles : paper (clair), ink (sombre). Actuel : {current}.",
      "langSwitching": "Passage de la langue vers {lang}...",
      "copiedEmail": "E-mail copié dans le presse-papiers : {email}",
      "copiedPhone": "Téléphone copié dans le presse-papiers : {phone}",
      "downloadingCv": "Ouverture du CV PDF ({lang})...",
      "opening": "Ouverture de {target}...",
      "geoHint": "Construction géométrique interactive ouverte. Déplacez A, B ou C (ou utilisez les flèches sur les sommets). Appuyez sur Échap ou tapez 'gui' pour fermer.",
      "sudo": "mohamed ne figure pas dans le fichier sudoers. Cet incident sera signalé au Comité de Sélection des Problèmes.",
      "rmRf": "système de fichiers en lecture seule. De plus : les entraîneurs ne suppriment rien, ils donnent des indices.",
      "easterEggs": {
        "42": "42 est la réponse à tout, sauf à l'énigme 1 (45), l'énigme 2 (24) et l'énigme 3 (10).",
        "vim": "Vous êtes déjà dans une interface modale. (Astuce : appuyez sur Échap pour quitter le terminal, pas besoin de :wq!.)",
        "emacs": "M-x butterfly : bien joué, même s'il s'agit d'un terminal en TypeScript pur.",
        "whoami": "guest — bienvenue, recruteur, chercheur ou passionné d'olympiades.",
        "coffee": "418 Je suis une théière. Essayez plutôt `solve 1`.",
        "manMan": "MAN(1) — Vous avez trouvé le manuel caché ! Chaque section du mode GUI reflète ce système de fichiers virtuel. Tapez 'found' pour voir vos découvertes."
      },
      "foundTitle": "Découvertes ({count}/{total}) :",
      "foundItems": {
        "neofetch": "Exécuter `neofetch`",
        "git-log": "Exécuter `git log --career`",
        "puzzle": "Résoudre une énigme (`solve 1` -> `answer`)",
        "geo": "Interagir avec la géométrie euclidienne",
        "theme": "Changer le thème de couleur",
        "secrets": "Explorer les fichiers cachés (`ls -a`)",
        "sudo": "Essayer `sudo`",
        "man-man": "Lire `man man`"
      },
      "puzzle": {
        "listHeader": "Énigmes disponibles (source : classique). Utilisez `solve <n>` pour commencer :",
        "started": "Énigme #{id} : {title}",
        "noActive": "Aucune énigme active. Lancez d'abord `solve 1`, `solve 2` ou `solve 3`.",
        "hintLabel": "Indice {n}/3 :",
        "noMoreHints": "Les 3 indices ont déjà été révélés. Essayez `answer <valeur>` ou `reveal`.",
        "correct": "Exact ! ({answer}) — Bravo.",
        "incorrect": "Pas tout à fait '{value}'. Essayez `hint` pour un indice, ou `reveal` pour la solution complète.",
        "solutionLabel": "Solution :",
        "coachNoteLabel": "Note de l'entraîneur :"
      },
      "helpHeader": "Commandes disponibles (utilisez `<cmd> --help` pour les détails) :",
      "helpCommands": {
        "help": "Afficher les commandes disponibles",
        "ls": "Lister le contenu du dossier (`ls -a` inclut les fichiers cachés)",
        "cd": "Changer de dossier courant",
        "pwd": "Afficher le dossier courant",
        "cat": "Afficher le contenu d'un fichier",
        "tree": "Afficher l'arborescence virtuelle",
        "clear": "Effacer le terminal (Ctrl+L)",
        "whoami": "Afficher l'utilisateur courant",
        "neofetch": "Afficher le résumé système et olympiades",
        "man": "Aller à ou lire une section du manuel",
        "competitions": "Lister les compétitions (`--role`, `--year`, `--sort year`)",
        "experience": "Lister les expériences",
        "projects": "Lister les projets phares (`--tech <nom>`)",
        "skills": "Lister les compétences groupées",
        "contact": "Afficher les coordonnées (`--copy`)",
        "cv": "Télécharger le CV PDF (`--download`, `--lang en|fr`)",
        "open": "Ouvrir une attestation ou une URL",
        "theme": "Changer le thème (`paper`, `ink`, `list`)",
        "lang": "Changer la langue (`en`, `fr`)",
        "gui": "Revenir au mode page de manuel (GUI)",
        "git": "Exécuter `git log --career` pour l'historique ASCII",
        "geo": "Ouvrir la géométrie interactive en plein écran",
        "solve": "Lancer une énigme mathématique classique (`solve [1|2|3]`)",
        "hint": "Révéler l'indice suivant pour l'énigme active",
        "answer": "Soumettre une réponse (`answer <valeur>`)",
        "reveal": "Afficher la solution complète et la note de l'entraîneur",
        "history": "Afficher l'historique des commandes",
        "echo": "Afficher les arguments",
        "sudo": "Exécuter en superutilisateur",
        "exit": "Quitter le terminal (retour au GUI)",
        "found": "Afficher les découvertes"
      }
    },
    "rootRedirect": {
      "title": "Mohamed Boukra — Portfolio",
      "choosing": "Sélection de la langue...",
      "enLink": "English (/en/)",
      "frLink": "Français (/fr/)"
    }
  },
  "puzzles": [
    {
      "id": 1,
      "fr": {
        "title": "Zéros terminaux de n!",
        "statement": "Trouver le plus petit entier positif n tel que n! se termine par exactement 10 zéros.",
        "statementKatex": "Trouver le plus petit entier positif $n$ tel que $n!$ se termine par exactement $10$ zéros.",
        "hints": [
          "Un zéro terminal nécessite un facteur 2 et un facteur 5.",
          "Les facteurs 2 sont abondants dans n!, il suffit donc de compter les facteurs 5.",
          "Utilisez la formule de Legendre : v_5(n!) = floor(n/5) + floor(n/25) + ... et cherchez quand la somme atteint 10."
        ],
        "solution": "Pour n = 45, floor(45/5) + floor(45/25) = 9 + 1 = 10. Pour n = 44, on obtient 8 + 1 = 9. Donc n = 45 est le plus petit.",
        "solutionKatex": "Pour $n = 45$, $\\lfloor 45/5 \\rfloor + \\lfloor 45/25 \\rfloor = 9 + 1 = 10$. Pour $n = 44$, on obtient $8 + 1 = 9$. Donc $n = 45$ est le plus petit.",
        "coachNote": "Remarquez que chaque multiple de 25 apporte un facteur 5 supplémentaire : c'est pour cela que n! passe de 9 zéros à 44 à 10 zéros à 45, et que certains nombres de zéros (comme 5) sont impossibles."
      }
    },
    {
      "id": 2,
      "fr": {
        "title": "Couples d'entiers de produit 360",
        "statement": "Combien de couples ordonnés (a, b) d'entiers positifs vérifient ab = 360 ?",
        "statementKatex": "Combien de couples ordonnés $(a, b)$ d'entiers positifs vérifient $ab = 360$ ?",
        "hints": [
          "Décomposez 360 en facteurs premiers : 360 = 2^3 * 3^2 * 5.",
          "Chaque diviseur positif a de 360 détermine uniquement b = 360 / a.",
          "Comptez les diviseurs à partir des exposants : (3 + 1)(2 + 1)(1 + 1)."
        ],
        "solution": "Comme 360 = 2^3 * 3^2 * 5^1, le nombre de diviseurs positifs est (3+1)(2+1)(1+1) = 4 * 3 * 2 = 24. Chaque diviseur donne un couple ordonné (a, 360/a).",
        "solutionKatex": "Comme $360 = 2^3 \\cdot 3^2 \\cdot 5^1$, le nombre de diviseurs positifs est $(3+1)(2+1)(1+1) = 4 \\cdot 3 \\cdot 2 = 24$. Chaque diviseur donne un couple ordonné $(a, 360/a)$.",
        "coachNote": "Vérifiez toujours si l'énoncé demande des couples ordonnés (a, b) ou non ordonnés {a, b}. Pour des couples ordonnés, c'est exactement le nombre de diviseurs d(n)."
      }
    },
    {
      "id": 3,
      "fr": {
        "title": "Cercle d'Euler et rayon circonscrit",
        "statement": "Dans un triangle, le cercle des neuf points (cercle d'Euler) a pour rayon 5. Quel est le rayon du cercle circonscrit ?",
        "statementKatex": "Dans un triangle, le cercle des neuf points a pour rayon $5$. Quel est le rayon $R$ du cercle circonscrit ?",
        "hints": [
          "Le cercle des neuf points passe par les milieux des trois côtés.",
          "Considérez l'homothétie de centre le centre de gravité G et de rapport -1/2 : elle envoie A, B, C sur les milieux des côtés opposés.",
          "Elle envoie donc le cercle circonscrit sur le cercle des neuf points, dont le rayon vaut R/2."
        ],
        "solution": "L'homothétie de centre G et de rapport -1/2 transforme le cercle circonscrit de rayon R en le cercle des neuf points de rayon R/2. Comme R/2 = 5, on obtient R = 10.",
        "solutionKatex": "L'homothétie de centre $G$ et de rapport $-1/2$ transforme le cercle circonscrit de rayon $R$ en le cercle des neuf points de rayon $R/2$. Comme $R/2 = 5$, on obtient $R = 10$.",
        "coachNote": "Vous pouvez vérifier cela en direct dans la construction géométrique interactive en haut de page (ou avec `geo`) : déplacez un sommet et observez le rayon du cercle d'Euler rester égal à R/2."
      }
    }
  ]
}


=== src\data\i18n\ui.en.json ===
{
  "meta": {
    "title": "mohamed(1) — Mohamed Boukra | AI Engineering Student & Olympiad Coach",
    "description": "Personal portfolio of Mohamed Boukra, 3rd-year AI engineering student at ENSIA (Algiers), olympiad coach, organizer, and problem-selection committee member.",
    "skipToContent": "Skip to manual page"
  },
  "header": {
    "manualTitle": "MOHAMED(1)",
    "manualLeft": "mohamed(1)",
    "cliToggle": ">_ CLI",
    "guiToggle": "⊞ GUI",
    "themeLight": "☀",
    "themeDark": "☾",
    "themeLabel": "Toggle color theme",
    "modeLabel": "Toggle CLI shell",
    "langLabel": "Switch language to French",
    "paletteHint": "Cmd/Ctrl+K"
  },
  "sections": {
    "name": "NAME",
    "synopsis": "SYNOPSIS",
    "description": "DESCRIPTION",
    "education": "EDUCATION",
    "experience": "EXPERIENCE",
    "competitions": "COMPETITIONS",
    "projects": "PROJECTS",
    "skills": "SKILLS",
    "interests": "INTERESTS",
    "seeAlso": "SEE ALSO",
    "author": "AUTHOR"
  },
  "hero": {
    "tagline": "mohamed — AI engineering student, olympiad coach and organizer",
    "subtitle": "3rd-year Artificial Intelligence engineering student at ENSIA (Algiers). Competition-mathematics background; building between the math and the machines.",
    "stats": {
      "certs": "certificates on record",
      "roles": "distinct roles held",
      "years": "years on olympiad team",
      "editions": "olympiad editions served"
    },
    "geometry": {
      "title": "live geometry · Euler & nine-point circle",
      "ariaLabel": "Interactive Euclidean geometry construction of triangle ABC with its circumcircle, nine-point circle, Euler line, centroid, orthocenter, and circumcenter. Drag vertices or use arrow keys.",
      "description": "Triangle ABC with draggable vertices. The nine-point circle passes through the side midpoints and has radius R/2.",
      "readoutPrefix": "R =",
      "readoutMid": "nine-point radius = R/2 =",
      "reset": "Reset triangle"
    }
  },
  "synopsis": {
    "email": "--email",
    "cv": "--cv",
    "github": "--github",
    "linkedin": "--linkedin",
    "cvLabel": "Download CV (PDF)"
  },
  "description": [
    "Third-year AI engineering student at ENSIA, Algiers, with a competition-mathematics background: inequalities, number theory, combinatorics and Euclidean geometry.",
    "Active in the Algerian olympiad community since 2023: first on the math and informatics olympiad teams, now as a coach, organizer and member of problem selection committees, and Head of External Relations at the Algerian Mathematical Olympiad.",
    "Builds between the math and the machines: mobile and backend software, applied AI, and a long-running interest in the mathematical foundations of AI."
  ],
  "labels": {
    "selfReported": "self-reported",
    "needsDetails": "needs-details",
    "certificate": "Certificate",
    "certificates": "Certificates",
    "present": "present",
    "allRoles": "All",
    "filterByRole": "Filter by role",
    "featuredProjects": "Featured Software",
    "communityProjects": "Community",
    "alsoOnGithub": "Also on GitHub",
    "timelineView": "Career git log",
    "copyEmail": "copy email",
    "copied": "copied!",
    "showPhone": "show phone",
    "phoneLabel": "Phone",
    "emailLabel": "Email",
    "locationLabel": "Location",
    "languagesLabel": "Languages",
    "skillGroups": {
      "languages": "Languages",
      "mobileAndBackend": "Mobile & Backend",
      "tools": "Tools",
      "systems": "Systems",
      "familiar": "Familiar (learning)"
    },
    "tocTitle": "CONTENTS"
  },
  "roles": {
    "contestant": "contestant",
    "observer": "observer",
    "organizer": "organizer",
    "committee": "committee",
    "coach": "coach",
    "corrector": "corrector",
    "trainer": "trainer",
    "invigilator": "invigilator",
    "participant": "participant",
    "founder": "founder",
    "manager": "manager",
    "contributor": "contributor"
  },
  "statusBar": {
    "guiMode": "-- GUI --",
    "shellMode": "-- SHELL --",
    "lineCol": "Ln {line}, Col 1",
    "encoding": "UTF-8 · LF · EN",
    "found": "{count}/{total} found"
  },
  "palette": {
    "placeholder": "Type a command or jump to a section...",
    "empty": "No matching commands or sections.",
    "sectionsGroup": "Sections",
    "commandsGroup": "Shell commands"
  },
  "shell": {
    "welcome": "mohamed(1) interactive shell — type 'help' or tap a command below. Press Esc or ~ to return to GUI.",
    "prompt": "guest@mohamed:~$",
    "inputLabel": "Shell command input",
    "unknownCommand": "Unknown command: '{cmd}'. Did you mean '{suggestion}'? Type 'help' for a list.",
    "unknownNoSuggestion": "Unknown command: '{cmd}'. Type 'help' for available commands.",
    "missingArg": "Missing argument. Try: {usage}",
    "notFound": "{path}: No such file or directory",
    "isDirectory": "{path}: Is a directory",
    "notDirectory": "{path}: Not a directory",
    "exitHint": "Use 'gui' (or press Esc / ~) to return to the man-page view.",
    "themeChanged": "Theme switched to '{theme}'.",
    "themeList": "Available themes: paper (light), ink (dark). Current: {current}.",
    "langSwitching": "Switching language to {lang}...",
    "copiedEmail": "Email copied to clipboard: {email}",
    "copiedPhone": "Phone copied to clipboard: {phone}",
    "downloadingCv": "Opening {lang} CV PDF...",
    "opening": "Opening {target}...",
    "geoHint": "Interactive Euclidean geometry construction opened. Drag A, B, or C (or use arrow keys on focused vertices). Press Esc or type 'gui' to close.",
    "sudo": "mohamed is not in the sudoers file. This incident will be reported to the Problem Selection Committee.",
    "rmRf": "read-only filesystem. Also: coaches do not delete things, they give hints.",
    "easterEggs": {
      "vim": "You are already inside a modal interface. (Hint: press Esc to exit the shell, no :wq! needed.)",
      "emacs": "M-x butterfly: nicely done, though this is a pure TypeScript shell.",
      "whoami": "guest — welcome, recruiter, researcher, or fellow olympiad enthusiast.",
      "coffee": "418 I'm a teapot. Try 'solve 1' instead.",
      "42": "42 is the answer to everything, except puzzle 1 (45), puzzle 2 (24), and puzzle 3 (10).",
      "manMan": "MAN(1) — You found the hidden manual! Every section in GUI mode mirrors this virtual filesystem. Type 'found' to inspect your discoveries."
    },
    "foundTitle": "Discoveries ({count}/{total}):",
    "foundItems": {
      "neofetch": "Run `neofetch`",
      "git-log": "Run `git log --career`",
      "puzzle": "Solve a puzzle (`solve 1` -> `answer`)",
      "geo": "Interact with the Euclidean geometry",
      "theme": "Switch color theme",
      "secrets": "Inspect hidden files (`ls -a`)",
      "sudo": "Try `sudo`",
      "man-man": "Read `man man`"
    },
    "puzzle": {
      "listHeader": "Available puzzles (source: classic). Use `solve <n>` to start:",
      "started": "Puzzle #{id}: {title}",
      "noActive": "No active puzzle. Run `solve 1`, `solve 2`, or `solve 3` first.",
      "hintLabel": "Hint {n}/3:",
      "noMoreHints": "All 3 hints have been revealed. Try `answer <value>` or `reveal`.",
      "correct": "Correct! ({answer}) — Well done.",
      "incorrect": "Not quite '{value}'. Try `hint` for a nudge, or `reveal` for the full solution.",
      "solutionLabel": "Solution:",
      "coachNoteLabel": "Coach's note:"
    },
    "helpHeader": "Available commands (use `<cmd> --help` for details):",
    "helpCommands": {
      "help": "Show available commands",
      "ls": "List directory contents (`ls -a` shows hidden files)",
      "cd": "Change current directory",
      "pwd": "Print working directory",
      "cat": "Print file contents",
      "tree": "Display virtual filesystem tree",
      "clear": "Clear terminal output (Ctrl+L)",
      "whoami": "Print current user",
      "neofetch": "Display system & olympiad summary",
      "man": "Jump to or read a manual section",
      "competitions": "List competition ledger (`--role`, `--year`, `--sort year`)",
      "experience": "List experience entries",
      "projects": "List featured projects (`--tech <name>`)",
      "skills": "List grouped technical skills",
      "contact": "Show contact details (`--copy`)",
      "cv": "Download CV PDF (`--download`, `--lang en|fr`)",
      "open": "Open a certificate or URL",
      "theme": "Switch theme (`paper`, `ink`, `list`)",
      "lang": "Switch language (`en`, `fr`)",
      "gui": "Return to GUI man-page mode",
      "git": "Run `git log --career` for ASCII branch history",
      "geo": "Open fullscreen interactive geometry",
      "solve": "Start a classic math puzzle (`solve [1|2|3]`)",
      "hint": "Reveal next hint for the active puzzle",
      "answer": "Submit an answer (`answer <value>`)",
      "reveal": "Show full solution and coach's note",
      "history": "Show command history",
      "echo": "Print arguments",
      "sudo": "Run as superuser",
      "exit": "Exit shell (returns to GUI)",
      "found": "Show discovered easter eggs"
    }
  },
  "rootRedirect": {
    "title": "Mohamed Boukra — Portfolio",
    "choosing": "Choosing language...",
    "enLink": "English (/en/)",
    "frLink": "Français (/fr/)"
  }
}


=== src\data\i18n\ui.fr.json ===
{
  "meta": {
    "title": "mohamed(1) — Mohamed Boukra | Étudiant en IA & Entraîneur d'Olympiades",
    "description": "Portfolio personnel de Mohamed Boukra, étudiant en 3e année d'ingénierie en IA à l'ENSIA (Alger), entraîneur d'olympiades, organisateur et membre de comités de sélection.",
    "skipToContent": "Aller à la page de manuel"
  },
  "header": {
    "manualTitle": "MOHAMED(1)",
    "manualLeft": "mohamed(1)",
    "cliToggle": ">_ CLI",
    "guiToggle": "⊞ GUI",
    "themeLight": "☀",
    "themeDark": "☾",
    "themeLabel": "Changer le thème de couleur",
    "modeLabel": "Basculer le terminal CLI",
    "langLabel": "Passer le site en anglais",
    "paletteHint": "Cmd/Ctrl+K"
  },
  "sections": {
    "name": "NOM",
    "synopsis": "SYNOPSIS",
    "description": "DESCRIPTION",
    "education": "FORMATION",
    "experience": "EXPÉRIENCE",
    "competitions": "COMPÉTITIONS",
    "projects": "PROJETS",
    "skills": "COMPÉTENCES",
    "interests": "CENTRES D'INTÉRÊT",
    "seeAlso": "VOIR AUSSI",
    "author": "AUTEUR"
  },
  "hero": {
    "tagline": "mohamed — étudiant en ingénierie IA, entraîneur et organisateur d'olympiades",
    "subtitle": "Étudiant en 3e année d'ingénierie en Intelligence Artificielle à l'ENSIA (Alger). Parcours en mathématiques de compétition ; entre mathématiques et machines.",
    "stats": {
      "certs": "attestations archivées",
      "roles": "rôles distincts exercés",
      "years": "ans dans l'équipe olympique",
      "editions": "éditions olympiques encadrées"
    },
    "geometry": {
      "title": "géométrie en direct · droite d'Euler et cercle des 9 points",
      "ariaLabel": "Construction interactive de géométrie euclidienne du triangle ABC avec son cercle circonscrit, le cercle des neuf points, la droite d'Euler, le centre de gravité, l'orthocentre et le centre circonscrit. Déplacez les sommets ou utilisez les flèches.",
      "description": "Triangle ABC à sommets déplaçables. Le cercle des neuf points passe par les milieux des côtés et a pour rayon R/2.",
      "readoutPrefix": "R =",
      "readoutMid": "rayon des 9 points = R/2 =",
      "reset": "Réinitialiser"
    }
  },
  "synopsis": {
    "email": "--email",
    "cv": "--cv",
    "github": "--github",
    "linkedin": "--linkedin",
    "cvLabel": "Télécharger le CV (PDF)"
  },
  "description": [
    "Étudiant en 3e année d'ingénierie en Intelligence Artificielle à l'ENSIA (Alger), avec un parcours en mathématiques de compétition : inégalités, théorie des nombres, combinatoire et géométrie euclidienne.",
    "Actif dans la communauté olympique algérienne depuis 2023 : d'abord membre des équipes nationales de mathématiques et d'informatique, aujourd'hui entraîneur, organisateur, membre de comités de sélection des problèmes et responsable des relations extérieures à l'Algerian Mathematical Olympiad.",
    "Construit entre les mathématiques et les machines : développement mobile et backend, IA appliquée et intérêt de longue date pour les fondements mathématiques de l'IA."
  ],
  "labels": {
    "selfReported": "déclaré",
    "needsDetails": "à préciser",
    "certificate": "Attestation",
    "certificates": "Attestations",
    "present": "présent",
    "allRoles": "Tous",
    "filterByRole": "Filtrer par rôle",
    "featuredProjects": "Projets logiciels phares",
    "communityProjects": "Communauté",
    "alsoOnGithub": "Également sur GitHub",
    "timelineView": "Historique git du parcours",
    "copyEmail": "copier l'e-mail",
    "copied": "copié !",
    "showPhone": "afficher le téléphone",
    "phoneLabel": "Téléphone",
    "emailLabel": "E-mail",
    "locationLabel": "Localisation",
    "languagesLabel": "Langues",
    "skillGroups": {
      "languages": "Langages",
      "mobileAndBackend": "Mobile et Backend",
      "tools": "Outils",
      "systems": "Systèmes",
      "familiar": "Notions (en apprentissage)"
    },
    "tocTitle": "SOMMAIRE"
  },
  "roles": {
    "contestant": "candidat",
    "observer": "observateur",
    "organizer": "organisateur",
    "committee": "comité",
    "coach": "entraîneur",
    "corrector": "correcteur",
    "trainer": "formateur",
    "invigilator": "surveillant",
    "participant": "participant",
    "founder": "cofondateur",
    "manager": "co-gestionnaire",
    "contributor": "contributeur"
  },
  "statusBar": {
    "guiMode": "-- GUI --",
    "shellMode": "-- SHELL --",
    "lineCol": "Ln {line}, Col 1",
    "encoding": "UTF-8 · LF · FR",
    "found": "{count}/{total} découvertes"
  },
  "palette": {
    "placeholder": "Tapez une commande ou allez à une section...",
    "empty": "Aucune commande ou section correspondante.",
    "sectionsGroup": "Sections",
    "commandsGroup": "Commandes du terminal"
  },
  "shell": {
    "welcome": "Terminal interactif mohamed(1) — tapez 'help' ou touchez une commande ci-dessous. Appuyez sur Échap ou ~ pour revenir au mode GUI.",
    "prompt": "guest@mohamed:~$",
    "inputLabel": "Entrée de commande du terminal",
    "unknownCommand": "Commande inconnue : '{cmd}'. Vouliez-vous dire '{suggestion}' ? Tapez 'help' pour la liste.",
    "unknownNoSuggestion": "Commande inconnue : '{cmd}'. Tapez 'help' pour voir les commandes disponibles.",
    "missingArg": "Argument manquant. Essayez : {usage}",
    "notFound": "{path} : Aucun fichier ou dossier de ce type",
    "isDirectory": "{path} : Est un dossier",
    "notDirectory": "{path} : N'est pas un dossier",
    "exitHint": "Utilisez 'gui' (ou appuyez sur Échap / ~) pour revenir à la page de manuel.",
    "themeChanged": "Thème changé en '{theme}'.",
    "themeList": "Thèmes disponibles : paper (clair), ink (sombre). Actuel : {current}.",
    "langSwitching": "Passage de la langue vers {lang}...",
    "copiedEmail": "E-mail copié dans le presse-papiers : {email}",
    "copiedPhone": "Téléphone copié dans le presse-papiers : {phone}",
    "downloadingCv": "Ouverture du CV PDF ({lang})...",
    "opening": "Ouverture de {target}...",
    "geoHint": "Construction géométrique interactive ouverte. Déplacez A, B ou C (ou utilisez les flèches sur les sommets). Appuyez sur Échap ou tapez 'gui' pour fermer.",
    "sudo": "mohamed ne figure pas dans le fichier sudoers. Cet incident sera signalé au Comité de Sélection des Problèmes.",
    "rmRf": "système de fichiers en lecture seule. De plus : les entraîneurs ne suppriment rien, ils donnent des indices.",
    "easterEggs": {
      "vim": "Vous êtes déjà dans une interface modale. (Astuce : appuyez sur Échap pour quitter le terminal, pas besoin de :wq!.)",
      "emacs": "M-x butterfly : bien joué, même s'il s'agit d'un terminal en TypeScript pur.",
      "whoami": "guest — bienvenue, recruteur, chercheur ou passionné d'olympiades.",
      "coffee": "418 Je suis une théière. Essayez plutôt `solve 1`.",
      "42": "42 est la réponse à tout, sauf à l'énigme 1 (45), l'énigme 2 (24) et l'énigme 3 (10).",
      "manMan": "MAN(1) — Vous avez trouvé le manuel caché ! Chaque section du mode GUI reflète ce système de fichiers virtuel. Tapez 'found' pour voir vos découvertes."
    },
    "foundTitle": "Découvertes ({count}/{total}) :",
    "foundItems": {
      "neofetch": "Exécuter `neofetch`",
      "git-log": "Exécuter `git log --career`",
      "puzzle": "Résoudre une énigme (`solve 1` -> `answer`)",
      "geo": "Interagir avec la géométrie euclidienne",
      "theme": "Changer le thème de couleur",
      "secrets": "Explorer les fichiers cachés (`ls -a`)",
      "sudo": "Essayer `sudo`",
      "man-man": "Lire `man man`"
    },
    "puzzle": {
      "listHeader": "Énigmes disponibles (source : classique). Utilisez `solve <n>` pour commencer :",
      "started": "Énigme #{id} : {title}",
      "noActive": "Aucune énigme active. Lancez d'abord `solve 1`, `solve 2` ou `solve 3`.",
      "hintLabel": "Indice {n}/3 :",
      "noMoreHints": "Les 3 indices ont déjà été révélés. Essayez `answer <valeur>` ou `reveal`.",
      "correct": "Exact ! ({answer}) — Bravo.",
      "incorrect": "Pas tout à fait '{value}'. Essayez `hint` pour un indice, ou `reveal` pour la solution complète.",
      "solutionLabel": "Solution :",
      "coachNoteLabel": "Note de l'entraîneur :"
    },
    "helpHeader": "Commandes disponibles (utilisez `<cmd> --help` pour les détails) :",
    "helpCommands": {
      "help": "Afficher les commandes disponibles",
      "ls": "Lister le contenu du dossier (`ls -a` inclut les fichiers cachés)",
      "cd": "Changer de dossier courant",
      "pwd": "Afficher le dossier courant",
      "cat": "Afficher le contenu d'un fichier",
      "tree": "Afficher l'arborescence virtuelle",
      "clear": "Effacer le terminal (Ctrl+L)",
      "whoami": "Afficher l'utilisateur courant",
      "neofetch": "Afficher le résumé système et olympiades",
      "man": "Aller à ou lire une section du manuel",
      "competitions": "Lister les compétitions (`--role`, `--year`, `--sort year`)",
      "experience": "Lister les expériences",
      "projects": "Lister les projets phares (`--tech <nom>`)",
      "skills": "Lister les compétences groupées",
      "contact": "Afficher les coordonnées (`--copy`)",
      "cv": "Télécharger le CV PDF (`--download`, `--lang en|fr`)",
      "open": "Ouvrir une attestation ou une URL",
      "theme": "Changer le thème (`paper`, `ink`, `list`)",
      "lang": "Changer la langue (`en`, `fr`)",
      "gui": "Revenir au mode page de manuel (GUI)",
      "git": "Exécuter `git log --career` pour l'historique ASCII",
      "geo": "Ouvrir la géométrie interactive en plein écran",
      "solve": "Lancer une énigme mathématique classique (`solve [1|2|3]`)",
      "hint": "Révéler l'indice suivant pour l'énigme active",
      "answer": "Soumettre une réponse (`answer <valeur>`)",
      "reveal": "Afficher la solution complète et la note de l'entraîneur",
      "history": "Afficher l'historique des commandes",
      "echo": "Afficher les arguments",
      "sudo": "Exécuter en superutilisateur",
      "exit": "Quitter le terminal (retour au GUI)",
      "found": "Afficher les découvertes"
    }
  },
  "rootRedirect": {
    "title": "Mohamed Boukra — Portfolio",
    "choosing": "Sélection de la langue...",
    "enLink": "English (/en/)",
    "frLink": "Français (/fr/)"
  }
}


=== src\data\identity.json ===
{
  "name": "Mohamed Boukra",
  "nameAr": "محمد بوكرع",
  "handle": "mohamed",
  "location": {
    "en": "Algiers (Bordj El Bahri), Algeria",
    "fr": "Alger (Bordj El Bahri), Algérie"
  },
  "email": "mohamed.boukra@ensia.edu.dz",
  "phoneB64": "KzIxMyA3ODAgMzggMjggOTY=",
  "phoneLocalB64": "MDc4MDM4Mjg5Ng==",
  "github": "https://github.com/Mohamed-Boukra",
  "linkedin": "https://www.linkedin.com/in/mohamed-boukra-03946a361/",
  "siteUrl": "https://mohamedboukra.cv",
  "olympiadStart": "2023-02",
  "languagesSpoken": {
    "en": [
      { "name": "Arabic", "level": "Native" },
      { "name": "English", "level": "Proficient" },
      { "name": "French", "level": "Proficient" }
    ],
    "fr": [
      { "name": "Arabe", "level": "Langue maternelle" },
      { "name": "Anglais", "level": "Courant" },
      { "name": "Français", "level": "Courant" }
    ]
  },
  "skills": {
    "languages": ["C++", "Python", "Dart", "JavaScript", "HTML", "CSS", "Kotlin (Android native, via NotiBac)"],
    "mobileAndBackend": ["Flutter", "Firebase", "FastAPI"],
    "tools": ["Git", "Linux (CLI)", "LaTeX", "Qt", "Tailwind CSS"],
    "systems": ["RISC-V"],
    "familiar": ["Docker"]
  },
  "interests": {
    "en": [
      "Competitive chess",
      "Philosophy, especially logic and reasoning",
      "Hiking",
      "AI and mathematical puzzles"
    ],
    "fr": [
      "Échecs en compétition",
      "Philosophie, en particulier la logique et le raisonnement",
      "Randonnée",
      "IA et énigmes mathématiques"
    ]
  }
}


=== src\data\puzzles.json ===
[
  {
    "id": 1,
    "source": "classic",
    "answer": "45",
    "en": {
      "title": "Trailing zeros of n!",
      "statement": "Find the smallest positive integer n such that n! ends in exactly 10 zeros.",
      "statementKatex": "Find the smallest positive integer $n$ such that $n!$ ends in exactly $10$ zeros.",
      "hints": [
        "A trailing zero requires a factor of 2 and a factor of 5.",
        "Factors of 2 are plentiful in n!, so count the factors of 5 instead.",
        "Use Legendre's formula: v_5(n!) = floor(n/5) + floor(n/25) + ... and find when the count first reaches 10."
      ],
      "solution": "For n = 45, floor(45/5) + floor(45/25) = 9 + 1 = 10. For n = 44, it is 8 + 1 = 9. Thus n = 45 is the smallest.",
      "solutionKatex": "For $n = 45$, $\\lfloor 45/5 \\rfloor + \\lfloor 45/25 \\rfloor = 9 + 1 = 10$. For $n = 44$, it is $8 + 1 = 9$. Thus $n = 45$ is the smallest.",
      "coachNote": "Notice how every multiple of 25 contributes an extra factor of 5—that is why n! jumps from 9 zeros at 44 to 10 at 45, and why some zero counts (like 5) are skipped entirely."
    },
    "fr": {
      "title": "Zéros terminaux de n!",
      "statement": "Trouver le plus petit entier positif n tel que n! se termine par exactement 10 zéros.",
      "statementKatex": "Trouver le plus petit entier positif $n$ tel que $n!$ se termine par exactement $10$ zéros.",
      "hints": [
        "Un zéro terminal nécessite un facteur 2 et un facteur 5.",
        "Les facteurs 2 sont abondants dans n!, il suffit donc de compter les facteurs 5.",
        "Utilisez la formule de Legendre : v_5(n!) = floor(n/5) + floor(n/25) + ... et cherchez quand la somme atteint 10."
      ],
      "solution": "Pour n = 45, floor(45/5) + floor(45/25) = 9 + 1 = 10. Pour n = 44, on obtient 8 + 1 = 9. Donc n = 45 est le plus petit.",
      "solutionKatex": "Pour $n = 45$, $\\lfloor 45/5 \\rfloor + \\lfloor 45/25 \\rfloor = 9 + 1 = 10$. Pour $n = 44$, on obtient $8 + 1 = 9$. Donc $n = 45$ est le plus petit.",
      "coachNote": "Remarquez que chaque multiple de 25 apporte un facteur 5 supplémentaire : c'est pour cela que n! passe de 9 zéros à 44 à 10 zéros à 45, et que certains nombres de zéros (comme 5) sont impossibles."
    }
  },
  {
    "id": 2,
    "source": "classic",
    "answer": "24",
    "en": {
      "title": "Ordered factor pairs of 360",
      "statement": "How many ordered pairs (a, b) of positive integers satisfy ab = 360?",
      "statementKatex": "How many ordered pairs $(a, b)$ of positive integers satisfy $ab = 360$?",
      "hints": [
        "Factorize 360 into primes: 360 = 2^3 * 3^2 * 5.",
        "Each positive divisor a of 360 uniquely fixes b = 360 / a.",
        "Count the divisors from the exponents: (3 + 1)(2 + 1)(1 + 1)."
      ],
      "solution": "Since 360 = 2^3 * 3^2 * 5^1, the number of positive divisors is (3+1)(2+1)(1+1) = 4 * 3 * 2 = 24. Each divisor gives one ordered pair (a, 360/a).",
      "solutionKatex": "Since $360 = 2^3 \\cdot 3^2 \\cdot 5^1$, the number of positive divisors is $(3+1)(2+1)(1+1) = 4 \\cdot 3 \\cdot 2 = 24$. Each divisor gives one ordered pair $(a, 360/a)$.",
      "coachNote": "Always check whether the problem asks for ordered pairs (a, b) or unordered pairs {a, b}. Ordered pairs equal the divisor count d(n); unordered pairs would halve it."
    },
    "fr": {
      "title": "Couples d'entiers de produit 360",
      "statement": "Combien de couples ordonnés (a, b) d'entiers positifs vérifient ab = 360 ?",
      "statementKatex": "Combien de couples ordonnés $(a, b)$ d'entiers positifs vérifient $ab = 360$ ?",
      "hints": [
        "Décomposez 360 en facteurs premiers : 360 = 2^3 * 3^2 * 5.",
        "Chaque diviseur positif a de 360 détermine uniquement b = 360 / a.",
        "Comptez les diviseurs à partir des exposants : (3 + 1)(2 + 1)(1 + 1)."
      ],
      "solution": "Comme 360 = 2^3 * 3^2 * 5^1, le nombre de diviseurs positifs est (3+1)(2+1)(1+1) = 4 * 3 * 2 = 24. Chaque diviseur donne un couple ordonné (a, 360/a).",
      "solutionKatex": "Comme $360 = 2^3 \\cdot 3^2 \\cdot 5^1$, le nombre de diviseurs positifs est $(3+1)(2+1)(1+1) = 4 \\cdot 3 \\cdot 2 = 24$. Chaque diviseur donne un couple ordonné $(a, 360/a)$.",
      "coachNote": "Vérifiez toujours si l'énoncé demande des couples ordonnés (a, b) ou non ordonnés {a, b}. Pour des couples ordonnés, c'est exactement le nombre de diviseurs d(n)."
    }
  },
  {
    "id": 3,
    "source": "classic",
    "answer": "10",
    "en": {
      "title": "Nine-point circle and circumradius",
      "statement": "In a triangle, the nine-point circle has radius 5. What is the circumradius?",
      "statementKatex": "In a triangle, the nine-point circle has radius $5$. What is the circumradius $R$?",
      "hints": [
        "The nine-point circle passes through the midpoints of the three sides.",
        "Consider the homothety centered at the centroid G with ratio -1/2: it sends A, B, C to the opposite side midpoints.",
        "Therefore it maps the circumcircle to the nine-point circle, so the nine-point radius is R/2."
      ],
      "solution": "The homothety centered at the centroid G with ratio -1/2 maps the circumcircle of radius R to the nine-point circle of radius R/2. Since R/2 = 5, we get R = 10.",
      "solutionKatex": "The homothety centered at the centroid $G$ with ratio $-1/2$ maps the circumcircle of radius $R$ to the nine-point circle of radius $R/2$. Since $R/2 = 5$, we get $R = 10$.",
      "coachNote": "You can also see this live in the interactive geometry construction on the home page (or via `geo`): drag any vertex and watch the nine-point radius stay locked at R/2."
    },
    "fr": {
      "title": "Cercle d'Euler et rayon circonscrit",
      "statement": "Dans un triangle, le cercle des neuf points (cercle d'Euler) a pour rayon 5. Quel est le rayon du cercle circonscrit ?",
      "statementKatex": "Dans un triangle, le cercle des neuf points a pour rayon $5$. Quel est le rayon $R$ du cercle circonscrit ?",
      "hints": [
        "Le cercle des neuf points passe par les milieux des trois côtés.",
        "Considérez l'homothétie de centre le centre de gravité G et de rapport -1/2 : elle envoie A, B, C sur les milieux des côtés opposés.",
        "Elle envoie donc le cercle circonscrit sur le cercle des neuf points, dont le rayon vaut R/2."
      ],
      "solution": "L'homothétie de centre G et de rapport -1/2 transforme le cercle circonscrit de rayon R en le cercle des neuf points de rayon R/2. Comme R/2 = 5, on obtient R = 10.",
      "solutionKatex": "L'homothétie de centre $G$ et de rapport $-1/2$ transforme le cercle circonscrit de rayon $R$ en le cercle des neuf points de rayon $R/2$. Comme $R/2 = 5$, on obtient $R = 10$.",
      "coachNote": "Vous pouvez vérifier cela en direct dans la construction géométrique interactive en haut de page (ou avec `geo`) : déplacez un sommet et observez le rayon du cercle d'Euler rester égal à R/2."
    }
  }
]


=== src\data\schema.ts ===
import { z } from 'zod';

export const RoleSchema = z.enum([
  'contestant',
  'observer',
  'organizer',
  'committee',
  'coach',
  'corrector',
  'trainer',
  'invigilator',
  'participant',
  'founder',
  'manager',
  'contributor',
]);

export type Role = z.infer<typeof RoleSchema>;

export const StatusSchema = z.enum(['verified', 'self-reported', 'needs-details']);
export type Status = z.infer<typeof StatusSchema>;

export const KindSchema = z.enum([
  'competition',
  'experience',
  'education',
  'project',
  'community',
  'repo',
]);
export type Kind = z.infer<typeof KindSchema>;

export const LinkSchema = z.object({
  label: z.string().min(1),
  url: z.string().url().or(z.string().startsWith('/')),
});

export const EntrySchema = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    kind: KindSchema,
    org: z.string().min(1),
    role: RoleSchema.optional(),
    roles: z.array(RoleSchema).optional(),
    start: z.string().optional(),
    end: z.string().optional(),
    location: z.string().optional(),
    tags: z.array(z.string()).optional(),
    links: z.array(LinkSchema).optional(),
    evidence: z.array(z.string()).optional(),
    evidenceSlot: z.string().optional(),
    source: z.string().optional(),
    featured: z.boolean().optional(),
    highlightStatus: StatusSchema.optional(),
    status: StatusSchema,
    cv: z.boolean().optional(),
    editionYear: z.number().int().optional(),
  })
  .refine((e) => e.kind !== 'competition' || Boolean(e.role), {
    message: 'Competition entries must specify a role',
  });

export type Entry = z.infer<typeof EntrySchema>;

export const BulletSchema = z.union([
  z.string().min(1),
  z.object({
    text: z.string().min(1),
    status: StatusSchema.optional(),
    source: z.string().optional(),
  }),
]);

export type Bullet = z.infer<typeof BulletSchema>;

export const EntryTextSchema = z.object({
  title: z.string().min(1),
  summary: z.string(),
  bullets: z.array(BulletSchema).optional(),
  highlight: z.string().optional(),
});

export type EntryText = z.infer<typeof EntryTextSchema>;

export const EntriesFileSchema = z.array(EntrySchema);
export const EntryTextsMapSchema = z.record(z.string(), EntryTextSchema);

export const PuzzleLocaleSchema = z.object({
  title: z.string().min(1),
  statement: z.string().min(1),
  statementKatex: z.string().min(1),
  hints: z.tuple([z.string().min(1), z.string().min(1), z.string().min(1)]),
  solution: z.string().min(1),
  solutionKatex: z.string().min(1),
  coachNote: z.string().min(1),
});

export const PuzzleSchema = z.object({
  id: z.number().int().positive(),
  source: z.literal('classic'),
  answer: z.string().min(1),
  en: PuzzleLocaleSchema,
  fr: PuzzleLocaleSchema,
});

export type Puzzle = z.infer<typeof PuzzleSchema>;
export const PuzzlesFileSchema = z.array(PuzzleSchema);

export const IdentitySchema = z.object({
  name: z.string().min(1),
  nameAr: z.string().min(1),
  handle: z.string().min(1),
  location: z.object({
    en: z.string().min(1),
    fr: z.string().min(1),
  }),
  email: z.string().email(),
  phoneB64: z.string().min(1),
  phoneLocalB64: z.string().min(1),
  github: z.string().url(),
  linkedin: z.string().url(),
  siteUrl: z.string().url(),
  olympiadStart: z.string().regex(/^\d{4}-\d{2}$/),
  languagesSpoken: z.object({
    en: z.array(z.object({ name: z.string(), level: z.string() })),
    fr: z.array(z.object({ name: z.string(), level: z.string() })),
  }),
  skills: z.object({
    languages: z.array(z.string()),
    mobileAndBackend: z.array(z.string()),
    tools: z.array(z.string()),
    systems: z.array(z.string()),
    familiar: z.array(z.string()),
  }),
  interests: z.object({
    en: z.array(z.string()),
    fr: z.array(z.string()),
  }),
});

export type Identity = z.infer<typeof IdentitySchema>;

export const FORBIDDEN_TERMS = [
  'president',
  'directed the organization of',
  'led the national team',
  'decision-making authority',
  'gcpc',
  '[phone removed]',
  '[phone removed]',
  '[phone removed]',
] as const;


=== src\data\__tests__\data.test.ts ===
import { describe, it, expect } from 'vitest';
import {
  validateAllData,
  getEntries,
  getResolvedEntries,
  computeHeroStats,
  fileExistsInPublic,
} from '../../lib/data';

describe('Portfolio data integrity & EN/FR parity', () => {
  it('passes all schema, parity, evidence, and forbidden-term checks', () => {
    const errors = validateAllData();
    expect(errors).toEqual([]);
  });

  it('excludes needs-details entries from public resolved entries', () => {
    const publicEn = getResolvedEntries('en');
    const publicFr = getResolvedEntries('fr');
    expect(publicEn.some((e) => e.status === 'needs-details')).toBe(false);
    expect(publicFr.some((e) => e.status === 'needs-details')).toBe(false);
    expect(publicEn.length).toBe(publicFr.length);
  });

  it('excludes GCPC and plain-text phone numbers everywhere', () => {
    const all = JSON.stringify(getEntries()).toLowerCase();
    expect(all).not.toContain('gcpc');
    expect(all).not.toContain('[phone removed]');
    expect(fileExistsInPublic('certs/Boukra Mohamed.png')).toBe(false);
  });

  it('computes hero stats from verified entries only', () => {
    const stats = computeHeroStats(new Date('2026-12-01T00:00:00Z'));
    expect(stats.certsCount).toBe(12);
    expect(stats.rolesCount).toBeGreaterThanOrEqual(6);
    expect(stats.yearsActive).toBe(3);
    expect(stats.editionsServed).toBeGreaterThanOrEqual(3);
  });
});


=== src\env.d.ts ===
/// <reference types="astro/client" />

declare module '*.css';


=== src\geometry\triangle.ts ===
export interface Point {
  x: number;
  y: number;
}

export interface TriangleGeometry {
  A: Point;
  B: Point;
  C: Point;
  O: Point; // Circumcenter
  R: number; // Circumradius
  G: Point; // Centroid
  H: Point; // Orthocenter
  N: Point; // Nine-point center
  r9: number; // Nine-point radius (R / 2)
  Ma: Point;
  Mb: Point;
  Mc: Point;
}

export function dist(p: Point, q: Point): number {
  return Math.hypot(p.x - q.x, p.y - q.y);
}

export function midpoint(p: Point, q: Point): Point {
  return { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 };
}

export function computeTriangleGeometry(A: Point, B: Point, C: Point): TriangleGeometry | null {
  const d = 2 * (A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y));
  if (Math.abs(d) < 1e-4) {
    return null;
  }

  const a2 = A.x * A.x + A.y * A.y;
  const b2 = B.x * B.x + B.y * B.y;
  const c2 = C.x * C.x + C.y * C.y;

  const ox = (a2 * (B.y - C.y) + b2 * (C.y - A.y) + c2 * (A.y - B.y)) / d;
  const oy = (a2 * (C.x - B.x) + b2 * (A.x - C.x) + c2 * (B.x - A.x)) / d;

  const O: Point = { x: ox, y: oy };
  const R = dist(O, A);
  const G: Point = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 };
  const H: Point = { x: A.x + B.x + C.x - 2 * O.x, y: A.y + B.y + C.y - 2 * O.y };
  const N: Point = midpoint(O, H);
  const r9 = R / 2;

  return {
    A,
    B,
    C,
    O,
    R,
    G,
    H,
    N,
    r9,
    Ma: midpoint(B, C),
    Mb: midpoint(C, A),
    Mc: midpoint(A, B),
  };
}

const SVG_NS = 'http://www.w3.org/2000/svg';

function svgEl<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | number> = {}
): SVGElementTagNameMap[K] {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  return el;
}

export interface GeoOptions {
  svg: SVGSVGElement;
  readoutEl?: HTMLElement | null;
  resetBtn?: HTMLButtonElement | null;
  prefixR?: string;
  midLabel?: string;
  animate?: boolean;
  onInteract?: () => void;
}

const DEFAULT_VERTICES: [Point, Point, Point] = [
  { x: 155, y: 52 },
  { x: 86, y: 205 },
  { x: 274, y: 198 },
];

export function mountTriangleSvg(opts: GeoOptions): { reset: () => void } {
  const { svg, readoutEl, resetBtn, onInteract } = opts;
  const prefixR = opts.prefixR ?? 'R =';
  const midLabel = opts.midLabel ?? 'nine-point radius = R/2 =';
  const vertices: [Point, Point, Point] = [
    { ...DEFAULT_VERTICES[0] },
    { ...DEFAULT_VERTICES[1] },
    { ...DEFAULT_VERTICES[2] },
  ];

  // Clear existing SVG children except <title> and <desc>
  Array.from(svg.children).forEach((ch) => {
    if (ch.tagName !== 'title' && ch.tagName !== 'desc') {
      ch.remove();
    }
  });

  const circumcircle = svgEl('circle', {
    fill: 'none',
    stroke: 'var(--muted)',
    'stroke-width': 1,
    'stroke-dasharray': '4 3',
    opacity: 0.75,
  });

  const ninePointCircle = svgEl('circle', {
    fill: 'none',
    stroke: 'var(--accent)',
    'stroke-width': 1.5,
  });

  const eulerLine = svgEl('line', {
    stroke: 'var(--muted)',
    'stroke-width': 1,
    'stroke-dasharray': '2 3',
  });

  const trianglePoly = svgEl('polygon', {
    fill: 'none',
    stroke: 'var(--ink)',
    'stroke-width': 1.75,
    'stroke-linejoin': 'round',
  });

  const centerO = svgEl('circle', { r: 2.5, fill: 'var(--muted)' });
  const centerG = svgEl('circle', { r: 2.5, fill: 'var(--ink)' });
  const centerH = svgEl('circle', { r: 2.5, fill: 'var(--muted)' });
  const centerN = svgEl('circle', { r: 3, fill: 'var(--accent)' });

  const midDots = [0, 1, 2].map(() =>
    svgEl('circle', { r: 2.2, fill: 'var(--accent)', opacity: 0.85 })
  );

  const labelO = svgEl('text', { fill: 'var(--muted)', 'font-size': 9, 'font-family': 'var(--font-mono)' });
  labelO.textContent = 'O';
  const labelG = svgEl('text', { fill: 'var(--ink)', 'font-size': 9, 'font-family': 'var(--font-mono)' });
  labelG.textContent = 'G';
  const labelH = svgEl('text', { fill: 'var(--muted)', 'font-size': 9, 'font-family': 'var(--font-mono)' });
  labelH.textContent = 'H';

  const vertexNames = ['A', 'B', 'C'] as const;
  const vertexHandles = vertexNames.map((name, idx) => {
    const g = svgEl('g', {
      tabindex: 0,
      role: 'slider',
      'aria-label': `Vertex ${name}`,
      'aria-valuemin': 16,
      'aria-valuemax': 344,
      'aria-valuenow': Math.round(vertices[idx]!.x),
      style: 'cursor: grab;',
    });
    const hit = svgEl('circle', { r: 16, fill: 'transparent' });
    const dot = svgEl('circle', {
      r: 4.5,
      fill: 'var(--bg)',
      stroke: 'var(--accent)',
      'stroke-width': 2,
    });
    const label = svgEl('text', {
      fill: 'var(--ink)',
      'font-size': 11,
      'font-weight': 700,
      'font-family': 'var(--font-mono)',
    });
    label.textContent = name;
    g.append(hit, dot, label);

    g.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      g.setPointerCapture(e.pointerId);
      g.style.cursor = 'grabbing';

      const onMove = (ev: PointerEvent) => {
        const rect = svg.getBoundingClientRect();
        const vb = svg.viewBox.baseVal;
        const vbW = vb && vb.width ? vb.width : 360;
        const vbH = vb && vb.height ? vb.height : 270;
        const x = Math.max(16, Math.min(vbW - 16, ((ev.clientX - rect.left) / rect.width) * vbW));
        const y = Math.max(16, Math.min(vbH - 16, ((ev.clientY - rect.top) / rect.height) * vbH));
        vertices[idx] = { x, y };
        render();
        onInteract?.();
      };

      const onUp = () => {
        g.style.cursor = 'grab';
        g.removeEventListener('pointermove', onMove);
        g.removeEventListener('pointerup', onUp);
        g.removeEventListener('pointercancel', onUp);
      };

      g.addEventListener('pointermove', onMove);
      g.addEventListener('pointerup', onUp);
      g.addEventListener('pointercancel', onUp);
    });

    g.addEventListener('keydown', (e) => {
      const step = e.shiftKey ? 12 : 4;
      let moved = true;
      const v = vertices[idx]!;
      if (e.key === 'ArrowLeft') v.x = Math.max(16, v.x - step);
      else if (e.key === 'ArrowRight') v.x = Math.min(344, v.x + step);
      else if (e.key === 'ArrowUp') v.y = Math.max(16, v.y - step);
      else if (e.key === 'ArrowDown') v.y = Math.min(254, v.y + step);
      else moved = false;

      if (moved) {
        e.preventDefault();
        render();
        onInteract?.();
      }
    });

    return { g, dot, label, hit };
  });

  svg.append(
    circumcircle,
    ninePointCircle,
    eulerLine,
    trianglePoly,
    centerO,
    centerG,
    centerH,
    centerN,
    ...midDots,
    labelO,
    labelG,
    labelH,
    ...vertexHandles.map((vh) => vh.g)
  );

  function render(): void {
    const [A, B, C] = vertices;
    trianglePoly.setAttribute('points', `${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`);

    vertices.forEach((p, idx) => {
      const vh = vertexHandles[idx]!;
      vh.g.setAttribute('aria-valuenow', String(Math.round(p.x)));
      vh.hit.setAttribute('cx', String(p.x));
      vh.hit.setAttribute('cy', String(p.y));
      vh.dot.setAttribute('cx', String(p.x));
      vh.dot.setAttribute('cy', String(p.y));
      const offsetY = idx === 0 ? -10 : 16;
      const offsetX = idx === 1 ? -14 : idx === 2 ? 8 : -4;
      vh.label.setAttribute('x', String(p.x + offsetX));
      vh.label.setAttribute('y', String(p.y + offsetY));
    });

    const geo = computeTriangleGeometry(A, B, C);
    if (!geo) return;

    circumcircle.setAttribute('cx', String(geo.O.x));
    circumcircle.setAttribute('cy', String(geo.O.y));
    circumcircle.setAttribute('r', String(geo.R));

    ninePointCircle.setAttribute('cx', String(geo.N.x));
    ninePointCircle.setAttribute('cy', String(geo.N.y));
    ninePointCircle.setAttribute('r', String(geo.r9));

    // Extend Euler line slightly past O and H
    const dx = geo.H.x - geo.O.x;
    const dy = geo.H.y - geo.O.y;
    eulerLine.setAttribute('x1', String(geo.O.x - dx * 0.25));
    eulerLine.setAttribute('y1', String(geo.O.y - dy * 0.25));
    eulerLine.setAttribute('x2', String(geo.H.x + dx * 0.25));
    eulerLine.setAttribute('y2', String(geo.H.y + dy * 0.25));

    centerO.setAttribute('cx', String(geo.O.x));
    centerO.setAttribute('cy', String(geo.O.y));
    centerG.setAttribute('cx', String(geo.G.x));
    centerG.setAttribute('cy', String(geo.G.y));
    centerH.setAttribute('cx', String(geo.H.x));
    centerH.setAttribute('cy', String(geo.H.y));
    centerN.setAttribute('cx', String(geo.N.x));
    centerN.setAttribute('cy', String(geo.N.y));

    labelO.setAttribute('x', String(geo.O.x + 5));
    labelO.setAttribute('y', String(geo.O.y - 4));
    labelG.setAttribute('x', String(geo.G.x + 5));
    labelG.setAttribute('y', String(geo.G.y - 4));
    labelH.setAttribute('x', String(geo.H.x + 5));
    labelH.setAttribute('y', String(geo.H.y - 4));

    const mids = [geo.Ma, geo.Mb, geo.Mc];
    mids.forEach((m, i) => {
      midDots[i]!.setAttribute('cx', String(m.x));
      midDots[i]!.setAttribute('cy', String(m.y));
    });

    if (readoutEl) {
      const rUnits = (geo.R / 25).toFixed(2);
      const r9Units = (geo.r9 / 25).toFixed(2);
      readoutEl.textContent = `${prefixR} ${rUnits} · ${midLabel} ${r9Units}`;
    }
  }

  render();

  // Compass-and-straightedge stepped reveal (~2.5s) unless reduced motion
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (opts.animate && !reduced) {
    const stages = [
      [trianglePoly],
      [circumcircle, centerO, labelO],
      [...midDots, ninePointCircle, centerN],
      [eulerLine, centerG, labelG, centerH, labelH],
    ];
    stages.forEach((els) => els.forEach((el) => el.setAttribute('opacity', '0')));
    stages.forEach((els, idx) => {
      setTimeout(() => {
        els.forEach((el) => {
          el.style.transition = 'opacity 420ms ease';
          el.setAttribute('opacity', el === circumcircle ? '0.75' : '1');
        });
      }, idx * 600);
    });
  }

  const reset = () => {
    vertices[0] = { ...DEFAULT_VERTICES[0] };
    vertices[1] = { ...DEFAULT_VERTICES[1] };
    vertices[2] = { ...DEFAULT_VERTICES[2] };
    render();
  };

  resetBtn?.addEventListener('click', () => {
    reset();
    onInteract?.();
  });

  return { reset };
}


=== src\geometry\__tests__\triangle.test.ts ===
import { describe, it, expect } from 'vitest';
import { computeTriangleGeometry, dist } from '../triangle';

describe('Euclidean triangle geometry', () => {
  it('computes nine-point radius equal to R / 2 for random non-degenerate triangles', () => {
    // Deterministic pseudo-random generator
    let seed = 42;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return (seed / 4294967296) * 300;
    };

    for (let i = 0; i < 50; i++) {
      const A = { x: rand(), y: rand() };
      const B = { x: rand(), y: rand() };
      const C = { x: rand(), y: rand() };
      const geo = computeTriangleGeometry(A, B, C);
      if (!geo) continue;

      expect(Math.abs(geo.r9 - geo.R / 2)).toBeLessThan(1e-9);
      // Nine-point circle passes through all three side midpoints
      expect(Math.abs(dist(geo.N, geo.Ma) - geo.r9)).toBeLessThan(1e-7);
      expect(Math.abs(dist(geo.N, geo.Mb) - geo.r9)).toBeLessThan(1e-7);
      expect(Math.abs(dist(geo.N, geo.Mc) - geo.r9)).toBeLessThan(1e-7);
    }
  });

  it('returns null for collinear points', () => {
    const geo = computeTriangleGeometry({ x: 0, y: 0 }, { x: 10, y: 10 }, { x: 20, y: 20 });
    expect(geo).toBeNull();
  });
});


=== src\layouts\BaseLayout.astro ===
---
import '@fontsource-variable/jetbrains-mono';
import '@fontsource-variable/newsreader';
import '../styles/tokens.css';
import '../styles/manpage.css';
import '../styles/print.css';
import type { Locale } from '../lib/data';

interface Props {
  lang: Locale;
  title: string;
  description: string;
  canonicalPath: string;
  jsonLd?: string;
}

const { lang, title, description, canonicalPath, jsonLd } = Astro.props;
const site = Astro.site?.toString().replace(/\/$/, '') ?? 'https://mohamedboukra.cv';
const canonicalUrl = `${site}${canonicalPath}`;
const enUrl = `${site}/en/`;
const frUrl = `${site}/fr/`;
const ogImageUrl = `${site}/og-${lang}.png`;
---

<!doctype html>
<html lang={lang} data-theme="paper">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={canonicalUrl} />
    <link rel="alternate" hreflang="en" href={enUrl} />
    <link rel="alternate" hreflang="fr" href={frUrl} />
    <link rel="alternate" hreflang="x-default" href={enUrl} />

    <meta property="og:type" content="profile" />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={canonicalUrl} />
    <meta property="og:locale" content={lang === 'fr' ? 'fr_FR' : 'en_US'} />
    <meta property="og:image" content={ogImageUrl} />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={ogImageUrl} />

    <meta name="theme-color" content="#F4F2EC" />

    <script is:inline>
      (function () {
        try {
          var saved = localStorage.getItem('theme');
          var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
          var theme = saved === 'ink' || saved === 'paper' ? saved : (prefersDark ? 'ink' : 'paper');
          document.documentElement.setAttribute('data-theme', theme);
          var meta = document.querySelector('meta[name="theme-color"]');
          if (meta) meta.setAttribute('content', theme === 'ink' ? '#0B1018' : '#F4F2EC');
        } catch (e) {}
      })();
    </script>

    {jsonLd && <script type="application/ld+json" set:html={jsonLd} />}
  </head>
  <body data-lang={lang}>
    <slot />
  </body>
</html>


=== src\lib\career.ts ===
import type { Locale, ResolvedEntry, UiStrings } from './data';
import { shortHash } from './format';

export interface SectionMeta {
  id: string;
  key: keyof UiStrings['sections'];
  line: number;
}

export const SECTIONS: SectionMeta[] = [
  { id: 'name', key: 'name', line: 1 },
  { id: 'synopsis', key: 'synopsis', line: 14 },
  { id: 'description', key: 'description', line: 20 },
  { id: 'education', key: 'education', line: 34 },
  { id: 'experience', key: 'experience', line: 48 },
  { id: 'competitions', key: 'competitions', line: 84 },
  { id: 'projects', key: 'projects', line: 118 },
  { id: 'skills', key: 'skills', line: 172 },
  { id: 'interests', key: 'interests', line: 194 },
  { id: 'see-also', key: 'seeAlso', line: 204 },
  { id: 'author', key: 'author', line: 214 },
];

export function sortReverseChrono(a: ResolvedEntry, b: ResolvedEntry): number {
  const endA = a.end === 'present' ? '9999-99' : (a.end ?? a.start ?? '0000');
  const endB = b.end === 'present' ? '9999-99' : (b.end ?? b.start ?? '0000');
  if (endA !== endB) return endB.localeCompare(endA);
  const startA = a.start ?? '0000';
  const startB = b.start ?? '0000';
  return startB.localeCompare(startA);
}

export function buildCareerGitLog(entries: ResolvedEntry[], lang: Locale): string[] {
  const career = entries
    .filter((e) => e.kind === 'education' || e.kind === 'experience' || e.kind === 'competition')
    .sort(sortReverseChrono);

  const lines: string[] = [];
  for (const e of career) {
    const hash = shortHash(e.id);
    const date = e.start ?? '----';
    let graph = '*   ';
    let branch = '';
    if (e.kind === 'education') {
      graph = '*   ';
      branch = '(main) ';
    } else if (e.kind === 'competition') {
      graph = '| * ';
      branch = '(olympiad) ';
    } else if (e.roles && e.roles.length > 1) {
      graph = '|\\| ';
      branch = '(coaching, olympiad) ';
    } else {
      graph = '| * ';
      branch = '(coaching) ';
    }
    const statusTag = e.status === 'self-reported' ? ` [${lang === 'fr' ? 'déclaré' : 'self-reported'}]` : '';
    lines.push(`${graph}${hash} ${date.padEnd(7)} ${branch}${e.text.title}${statusTag}`);
  }
  return lines;
}


=== src\lib\data.ts ===
import fs from 'node:fs';
import path from 'node:path';
import entriesRaw from '../data/entries.json';
import identityRaw from '../data/identity.json';
import puzzlesRaw from '../data/puzzles.json';
import enRaw from '../data/i18n/en.json';
import frRaw from '../data/i18n/fr.json';
import uiEnRaw from '../data/i18n/ui.en.json';
import uiFrRaw from '../data/i18n/ui.fr.json';
import {
  EntriesFileSchema,
  EntryTextsMapSchema,
  IdentitySchema,
  PuzzlesFileSchema,
  FORBIDDEN_TERMS,
  type Entry,
  type EntryText,
  type Identity,
  type Puzzle,
  type Role,
} from '../data/schema';

export type Locale = 'en' | 'fr';
export type UiStrings = typeof uiEnRaw;

export interface ResolvedEntry extends Entry {
  text: EntryText;
  resolvedEvidence: string[];
}

export interface HeroStats {
  certsCount: number;
  rolesCount: number;
  yearsActive: number;
  editionsServed: number;
}

const PUBLIC_DIR = path.resolve(process.cwd(), 'public');

export function fileExistsInPublic(relPath: string): boolean {
  const clean = relPath.replace(/^\/+/, '');
  return fs.existsSync(path.join(PUBLIC_DIR, clean));
}

export function getIdentity(): Identity {
  return IdentitySchema.parse(identityRaw);
}

export function getEntries(): Entry[] {
  return EntriesFileSchema.parse(entriesRaw);
}

export function getEntryTexts(lang: Locale): Record<string, EntryText> {
  const raw = lang === 'fr' ? frRaw : enRaw;
  return EntryTextsMapSchema.parse(raw);
}

export function getUi(lang: Locale): UiStrings {
  return (lang === 'fr' ? uiFrRaw : uiEnRaw) as UiStrings;
}

export function getPuzzles(): Puzzle[] {
  return PuzzlesFileSchema.parse(puzzlesRaw);
}

export function getResolvedEntries(
  lang: Locale,
  options: { includeNeedsDetails?: boolean } = {}
): ResolvedEntry[] {
  const entries = getEntries();
  const texts = getEntryTexts(lang);
  const includeNeedsDetails = options.includeNeedsDetails ?? false;

  return entries
    .filter((e) => includeNeedsDetails || e.status !== 'needs-details')
    .map((entry) => {
      const text = texts[entry.id];
      if (!text) {
        throw new Error(`Missing ${lang} translation for entry id "${entry.id}"`);
      }
      const resolvedEvidence: string[] = [];
      for (const ev of entry.evidence ?? []) {
        if (fileExistsInPublic(ev)) {
          resolvedEvidence.push(`/${ev.replace(/^\/+/, '')}`);
        }
      }
      if (entry.evidenceSlot && fileExistsInPublic(entry.evidenceSlot)) {
        resolvedEvidence.push(`/${entry.evidenceSlot.replace(/^\/+/, '')}`);
      }
      return {
        ...entry,
        text,
        resolvedEvidence,
      };
    });
}

export function computeHeroStats(now: Date = new Date()): HeroStats {
  const entries = getEntries().filter((e) => e.status === 'verified');
  const identity = getIdentity();

  const certSet = new Set<string>();
  const roleSet = new Set<Role>();
  const editionSet = new Set<string>();

  for (const e of entries) {
    for (const ev of e.evidence ?? []) {
      if (fileExistsInPublic(ev)) {
        certSet.add(ev);
      }
    }
    if (e.role) roleSet.add(e.role);
    for (const r of e.roles ?? []) {
      roleSet.add(r);
    }
    if (
      e.editionYear &&
      (e.kind === 'competition' || e.kind === 'experience') &&
      (e.role !== 'contestant' || (e.roles && e.roles.some((r) => r !== 'contestant')))
    ) {
      editionSet.add(`${e.org}-${e.editionYear}`);
    }
  }

  const [startYearStr, startMonthStr] = identity.olympiadStart.split('-');
  const startYear = Number(startYearStr);
  const startMonth = Number(startMonthStr);
  const months = (now.getFullYear() - startYear) * 12 + (now.getMonth() + 1 - startMonth);
  const yearsActive = Math.max(1, Math.floor(months / 12));

  return {
    certsCount: certSet.size,
    rolesCount: roleSet.size,
    yearsActive,
    editionsServed: editionSet.size,
  };
}

export function formatYearMonth(value: string | undefined, lang: Locale): string {
  if (!value) return '';
  if (value === 'present') {
    return lang === 'fr' ? 'présent' : 'present';
  }
  if (/^\d{4}$/.test(value)) {
    return value;
  }
  const match = /^(\d{4})-(\d{2})$/.exec(value);
  if (!match) return value;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const date = new Date(Date.UTC(year, month - 1, 1));
  return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function formatDateRange(start: string | undefined, end: string | undefined, lang: Locale): string {
  if (!start && !end) return '';
  const s = formatYearMonth(start, lang);
  const e = formatYearMonth(end, lang);
  if (s && e && s !== e) return `${s} – ${e}`;
  return s || e;
}

export function validateAllData(): string[] {
  const errors: string[] = [];
  const entries = getEntries();
  const en = getEntryTexts('en');
  const fr = getEntryTexts('fr');
  getIdentity();
  getPuzzles();

  const ids = new Set<string>();
  for (const e of entries) {
    if (ids.has(e.id)) {
      errors.push(`Duplicate entry id: ${e.id}`);
    }
    ids.add(e.id);
    if (!en[e.id]) errors.push(`Missing EN text for entry: ${e.id}`);
    if (!fr[e.id]) errors.push(`Missing FR text for entry: ${e.id}`);

    for (const ev of e.evidence ?? []) {
      if (!fileExistsInPublic(ev)) {
        errors.push(`Missing evidence file in public/: ${ev} (entry ${e.id})`);
      }
    }
  }

  for (const key of Object.keys(en)) {
    if (!ids.has(key)) errors.push(`Orphan EN text key: ${key}`);
  }
  for (const key of Object.keys(fr)) {
    if (!ids.has(key)) errors.push(`Orphan FR text key: ${key}`);
  }

  // UI key parity
  const collectKeys = (obj: Record<string, unknown>, prefix = ''): string[] => {
    const out: string[] = [];
    for (const [k, v] of Object.entries(obj)) {
      const p = prefix ? `${prefix}.${k}` : k;
      if (v && typeof v === 'object' && !Array.isArray(v)) {
        out.push(...collectKeys(v as Record<string, unknown>, p));
      } else {
        out.push(p);
      }
    }
    return out;
  };
  const enUiKeys = new Set(collectKeys(uiEnRaw as Record<string, unknown>));
  const frUiKeys = new Set(collectKeys(uiFrRaw as Record<string, unknown>));
  for (const k of enUiKeys) {
    if (!frUiKeys.has(k)) errors.push(`UI key missing in ui.fr.json: ${k}`);
  }
  for (const k of frUiKeys) {
    if (!enUiKeys.has(k)) errors.push(`UI key missing in ui.en.json: ${k}`);
  }

  // Forbidden terms check across data files
  const serialized = JSON.stringify({ entries, en, fr, identity: identityRaw }).toLowerCase();
  for (const term of FORBIDDEN_TERMS) {
    if (serialized.includes(term.toLowerCase())) {
      errors.push(`Forbidden term found in data: "${term}"`);
    }
  }

  return errors;
}


=== src\lib\format.ts ===
export type Locale = 'en' | 'fr';

export function formatYearMonth(value: string | undefined, lang: Locale): string {
  if (!value) return '';
  if (value === 'present') {
    return lang === 'fr' ? 'présent' : 'present';
  }
  if (/^\d{4}$/.test(value)) {
    return value;
  }
  const match = /^(\d{4})-(\d{2})$/.exec(value);
  if (!match) return value;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const date = new Date(Date.UTC(year, month - 1, 1));
  return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function formatDateRange(start: string | undefined, end: string | undefined, lang: Locale): string {
  if (!start && !end) return '';
  const s = formatYearMonth(start, lang);
  const e = formatYearMonth(end, lang);
  if (s && e && s !== e) return `${s} – ${e}`;
  return s || e;
}

export function shortHash(id: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(7, '0').slice(0, 7);
}


=== src\lib\seo.ts ===
import { getIdentity, getResolvedEntries, getUi, type Locale } from './data';

export function buildPersonJsonLd(lang: Locale, siteUrl: string): string {
  const identity = getIdentity();
  const ui = getUi(lang);
  const verifiedEntries = getResolvedEntries(lang).filter((e) => e.status === 'verified');

  const affiliations = Array.from(
    new Set(
      verifiedEntries
        .filter((e) => e.kind === 'education' || e.kind === 'experience')
        .map((e) => e.org)
    )
  ).map((name) => ({
    '@type': 'Organization',
    name,
  }));

  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: identity.name,
    alternateName: identity.nameAr,
    url: `${siteUrl.replace(/\/$/, '')}/${lang}/`,
    email: `mailto:${identity.email}`,
    inLanguage: lang,
    description: ui.meta.description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Algiers',
      addressCountry: 'DZ',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'École Nationale Supérieure en Intelligence Artificielle (ENSIA)',
    },
    affiliation: affiliations,
    sameAs: [identity.github, identity.linkedin],
    knowsLanguage: identity.languagesSpoken[lang].map((l) => l.name),
  };

  return JSON.stringify(data);
}


=== src\lib\viewModel.ts ===
import {
  getResolvedEntries,
  getIdentity,
  getUi,
  computeHeroStats,
  type Locale,
  type ResolvedEntry,
  type HeroStats,
  type UiStrings,
} from './data';
import { formatDateRange } from './format';
import { SECTIONS, sortReverseChrono, buildCareerGitLog, type SectionMeta } from './career';
import type { Identity, Role } from '../data/schema';

export { SECTIONS, buildCareerGitLog, type SectionMeta };

export interface PortfolioViewModel {
  lang: Locale;
  ui: UiStrings;
  identity: Identity;
  stats: HeroStats;
  education: ResolvedEntry[];
  experience: ResolvedEntry[];
  competitions: ResolvedEntry[];
  competitionRoles: Role[];
  projectsFeatured: ResolvedEntry[];
  projectsCommunity: ResolvedEntry[];
  projectsRepos: ResolvedEntry[];
  careerGitLog: string[];
}

export function getViewModel(lang: Locale): PortfolioViewModel {
  const ui = getUi(lang);
  const identity = getIdentity();
  const entries = getResolvedEntries(lang);
  const stats = computeHeroStats();

  const education = entries.filter((e) => e.kind === 'education').sort(sortReverseChrono);
  const experience = entries.filter((e) => e.kind === 'experience').sort(sortReverseChrono);
  const competitions = entries.filter((e) => e.kind === 'competition').sort(sortReverseChrono);

  const roleSet = new Set<Role>();
  for (const c of competitions) {
    if (c.role) roleSet.add(c.role);
  }
  const competitionRoles = Array.from(roleSet);

  const projectsFeatured = entries.filter((e) => e.kind === 'project' && e.featured);
  const projectsCommunity = entries.filter((e) => e.kind === 'community');
  const projectsRepos = entries.filter((e) => e.kind === 'repo');
  const careerGitLog = buildCareerGitLog(entries, lang);

  return {
    lang,
    ui,
    identity,
    stats,
    education,
    experience,
    competitions,
    competitionRoles,
    projectsFeatured,
    projectsCommunity,
    projectsRepos,
    careerGitLog,
  };
}

export function formatEntryDate(entry: ResolvedEntry, lang: Locale): string {
  return formatDateRange(entry.start, entry.end, lang);
}


=== src\pages\en\cv.astro ===
---
import CvPrintPage from '../../components/CvPrintPage.astro';
---
<CvPrintPage lang="en" />


=== src\pages\en\index.astro ===
---
import BaseLayout from '../../layouts/BaseLayout.astro';
import ManPage from '../../components/ManPage.astro';
import { getUi } from '../../lib/data';
import { buildPersonJsonLd } from '../../lib/seo';

const lang = 'en' as const;
const ui = getUi(lang);
const site = Astro.site?.toString() ?? 'https://mohamedboukra.cv';
const jsonLd = buildPersonJsonLd(lang, site);
---

<BaseLayout
  lang={lang}
  title={ui.meta.title}
  description={ui.meta.description}
  canonicalPath="/en/"
  jsonLd={jsonLd}
>
  <ManPage lang={lang} />
  <script>
    import { initApp } from '../../scripts/app';
    initApp('en');
  </script>
</BaseLayout>


=== src\pages\fr\cv.astro ===
---
import CvPrintPage from '../../components/CvPrintPage.astro';
---
<CvPrintPage lang="fr" />


=== src\pages\fr\index.astro ===
---
import BaseLayout from '../../layouts/BaseLayout.astro';
import ManPage from '../../components/ManPage.astro';
import { getUi } from '../../lib/data';
import { buildPersonJsonLd } from '../../lib/seo';

const lang = 'fr' as const;
const ui = getUi(lang);
const site = Astro.site?.toString() ?? 'https://mohamedboukra.cv';
const jsonLd = buildPersonJsonLd(lang, site);
---

<BaseLayout
  lang={lang}
  title={ui.meta.title}
  description={ui.meta.description}
  canonicalPath="/fr/"
  jsonLd={jsonLd}
>
  <ManPage lang={lang} />
  <script>
    import { initApp } from '../../scripts/app';
    initApp('fr');
  </script>
</BaseLayout>


=== src\pages\index.astro ===
---
import { getUi } from '../lib/data';
const ui = getUi('en');
---

<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{ui.rootRedirect.title}</title>
    <link rel="canonical" href="https://mohamedboukra.cv/en/" />
    <link rel="alternate" hreflang="en" href="https://mohamedboukra.cv/en/" />
    <link rel="alternate" hreflang="fr" href="https://mohamedboukra.cv/fr/" />
    <link rel="alternate" hreflang="x-default" href="https://mohamedboukra.cv/en/" />
    <meta http-equiv="refresh" content="0;url=/en/" />
    <style>
      body {
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        background: #F4F2EC;
        color: #16181C;
        display: grid;
        place-items: center;
        min-height: 100dvh;
        margin: 0;
        padding: 24px;
      }
      @media (prefers-color-scheme: dark) {
        body { background: #0B1018; color: #E7EAF0; }
        a { color: #F2B33D; }
      }
      main { text-align: center; }
      nav { display: flex; gap: 16px; justify-content: center; margin-top: 12px; }
      a { color: #0B6E55; font-weight: 600; }
    </style>
    <script is:inline>
      (function () {
        try {
          var saved = localStorage.getItem('lang');
          var nav = (navigator.language || '').toLowerCase();
          var target = saved === 'fr' || saved === 'en' ? saved : (nav.startsWith('fr') ? 'fr' : 'en');
          var hash = window.location.hash || '';
          window.location.replace('/' + target + '/' + hash);
        } catch (e) {
          window.location.replace('/en/');
        }
      })();
    </script>
  </head>
  <body>
    <main>
      <h1>mohamed(1) — Mohamed Boukra</h1>
      <p>{ui.rootRedirect.choosing}</p>
      <nav aria-label="Language selection">
        <a href="/en/">{ui.rootRedirect.enLink}</a>
        <a href="/fr/">{ui.rootRedirect.frLink}</a>
      </nav>
    </main>
  </body>
</html>


=== src\pages\sitemap.xml.ts ===
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() ?? 'https://mohamedboukra.cv').replace(/\/$/, '');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${base}/en/</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${base}/en/" />
    <xhtml:link rel="alternate" hreflang="fr" href="${base}/fr/" />
  </url>
  <url>
    <loc>${base}/fr/</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${base}/en/" />
    <xhtml:link rel="alternate" hreflang="fr" href="${base}/fr/" />
  </url>
</urlset>
`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};


=== src\scripts\app.ts ===
import type { Locale } from '../lib/format';
import {
  decodeBase64Utf8,
  initThemeToggle,
  initCompetitionFilter,
  initAuthorActions,
  initScrollSpyAndHash,
  initLangToggleSync,
} from './gui';
import { mountTriangleSvg } from '../geometry/triangle';
import type { RuntimeInstance } from '../shell/runtime';

const DISCOVERIES_KEY = 'mohamed_discoveries_v1';
const TOTAL_DISCOVERIES = 8;

function loadDiscoveries(): Set<string> {
  try {
    const raw = localStorage.getItem(DISCOVERIES_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.filter((x) => typeof x === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

function saveDiscoveries(set: Set<string>): void {
  try {
    localStorage.setItem(DISCOVERIES_KEY, JSON.stringify(Array.from(set)));
  } catch {
    // ignore
  }
}

export function initApp(_lang: Locale): void {
  const discoveries = loadDiscoveries();
  const foundEl = document.getElementById('status-found');

  const updateFoundUi = () => {
    if (!foundEl) return;
    const tpl = foundEl.dataset.template ?? '{count}/{total} found';
    foundEl.textContent = tpl
      .replace('{count}', String(discoveries.size))
      .replace('{total}', String(TOTAL_DISCOVERIES));
  };

  const recordDiscovery = (id: string) => {
    if (!discoveries.has(id)) {
      discoveries.add(id);
      saveDiscoveries(discoveries);
      updateFoundUi();
    }
  };

  updateFoundUi();

  initThemeToggle(recordDiscovery);
  initCompetitionFilter();
  initAuthorActions();
  initScrollSpyAndHash();
  initLangToggleSync();

  // Mount hero geometry
  const heroSvg = document.getElementById('hero-geo-svg') as SVGSVGElement | null;
  if (heroSvg) {
    const readout = document.getElementById('hero-geo-readout');
    const resetBtn = document.getElementById('hero-geo-reset') as HTMLButtonElement | null;
    const text = readout?.textContent ?? '';
    const [prefixPart, midPart] = text.split('·');
    mountTriangleSvg({
      svg: heroSvg,
      readoutEl: readout,
      resetBtn,
      prefixR: prefixPart ? prefixPart.replace('—', '').trim() : 'R =',
      midLabel: midPart ? midPart.replace('—', '').trim() : 'nine-point radius = R/2 =',
      animate: true,
      onInteract: () => recordDiscovery('geo'),
    });
  }

  // Lazy-loaded shell & palette runtime
  let runtimePromise: Promise<RuntimeInstance> | null = null;
  const getRuntime = (): Promise<RuntimeInstance> => {
    if (!runtimePromise) {
      runtimePromise = import('../shell/runtime').then((m) =>
        m.initShellRuntime({
          discoveries,
          recordDiscovery,
          setTheme: (theme) => {
            document.documentElement.setAttribute('data-theme', theme);
            try {
              localStorage.setItem('theme', theme);
            } catch {
              // ignore
            }
            const btn = document.getElementById('theme-toggle') as HTMLButtonElement | null;
            if (btn) {
              btn.textContent = theme === 'ink' ? (btn.dataset.lightIcon ?? '☀') : (btn.dataset.darkIcon ?? '☾');
              btn.setAttribute('aria-pressed', theme === 'ink' ? 'true' : 'false');
            }
          },
          getTheme: () => (document.documentElement.getAttribute('data-theme') === 'ink' ? 'ink' : 'paper'),
          decodeBase64: decodeBase64Utf8,
        })
      );
    }
    return runtimePromise;
  };

  const withViewTransition = (fn: () => void) => {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => void };
    if (!reduced && typeof doc.startViewTransition === 'function') {
      doc.startViewTransition(fn);
    } else {
      fn();
    }
  };

  const toggleShell = async () => {
    const rt = await getRuntime();
    withViewTransition(() => {
      rt.shell.toggle();
    });
  };

  const openPalette = async () => {
    const rt = await getRuntime();
    rt.palette.open();
  };

  document.getElementById('mode-toggle')?.addEventListener('click', () => {
    void toggleShell();
  });

  document.getElementById('palette-btn')?.addEventListener('click', () => {
    void openPalette();
  });

  // Restore open shell across EN/FR switch
  try {
    if (sessionStorage.getItem('shellOpen') === '1') {
      void getRuntime().then((rt) => rt.shell.open());
    }
  } catch {
    // ignore
  }

  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      void openPalette();
      return;
    }

    if (e.key === '~' || e.key === '`') {
      e.preventDefault();
      void toggleShell();
      return;
    }

    if (e.key === 'Escape') {
      if (runtimePromise) {
        void runtimePromise.then((rt) => {
          rt.palette.close();
          rt.closeGeoModal();
          if (rt.shell.isOpen()) {
            withViewTransition(() => rt.shell.close());
          }
        });
      }
    }
  });
}


=== src\scripts\gui.ts ===
export function decodeBase64Utf8(b64: string): string {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function initThemeToggle(onDiscovery?: (id: string) => void): void {
  const btn = document.getElementById('theme-toggle') as HTMLButtonElement | null;
  if (!btn) return;

  const syncIcon = () => {
    const current = document.documentElement.getAttribute('data-theme') === 'ink' ? 'ink' : 'paper';
    const lightIcon = btn.dataset.lightIcon ?? '☀';
    const darkIcon = btn.dataset.darkIcon ?? '☾';
    btn.textContent = current === 'ink' ? lightIcon : darkIcon;
    btn.setAttribute('aria-pressed', current === 'ink' ? 'true' : 'false');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', current === 'ink' ? '#0B1018' : '#F4F2EC');
  };

  syncIcon();

  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'ink' ? 'ink' : 'paper';
    const next = current === 'ink' ? 'paper' : 'ink';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // ignore
    }
    syncIcon();
    onDiscovery?.('theme');
  });
}

export function initCompetitionFilter(): void {
  const pills = document.querySelectorAll<HTMLButtonElement>('[data-role-filter]');
  const rows = document.querySelectorAll<HTMLElement>('#competitions-ledger .ledger-row');
  if (pills.length === 0 || rows.length === 0) return;

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const role = pill.dataset.roleFilter ?? 'all';
      pills.forEach((p) => p.setAttribute('aria-pressed', p === pill ? 'true' : 'false'));
      rows.forEach((row) => {
        if (role === 'all' || row.dataset.role === role) {
          row.hidden = false;
        } else {
          row.hidden = true;
        }
      });
    });
  });
}

export function initAuthorActions(): void {
  const copyBtn = document.getElementById('copy-email-btn') as HTMLButtonElement | null;
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email ?? '';
      const def = copyBtn.dataset.defaultLabel ?? 'copy email';
      const copied = copyBtn.dataset.copiedLabel ?? 'copied!';
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = `[ ${copied} ]`;
        setTimeout(() => {
          copyBtn.textContent = `[ ${def} ]`;
        }, 1800);
      } catch {
        copyBtn.textContent = `[ ${email} ]`;
      }
    });
  }

  const revealBtn = document.getElementById('reveal-phone-btn') as HTMLButtonElement | null;
  const phoneSlot = document.getElementById('phone-slot');
  if (revealBtn && phoneSlot) {
    revealBtn.addEventListener('click', () => {
      const b64 = revealBtn.dataset.phoneB64 ?? '';
      const phone = decodeBase64Utf8(b64);
      const link = document.createElement('a');
      link.href = `tel:${phone.replace(/\s+/g, '')}`;
      link.textContent = phone;
      phoneSlot.replaceChildren(link);
    });
  }
}

export function scrollToHashSection(): void {
  const hash = window.location.hash;
  if (!hash) return;
  const id = hash.replace(/^#\/?/, '');
  if (!id) return;
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ block: 'start' });
  }
}

export function initScrollSpyAndHash(): void {
  const sections = Array.from(document.querySelectorAll<HTMLElement>('.man-section'));
  const tocLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-section-link]'));
  const statusLine = document.getElementById('status-line');

  const setActive = (id: string, line: string) => {
    tocLinks.forEach((a) => {
      a.setAttribute('aria-current', a.dataset.sectionLink === id ? 'true' : 'false');
    });
    if (statusLine) {
      const tpl = statusLine.dataset.template ?? 'Ln {line}, Col 1';
      statusLine.textContent = tpl.replace('{line}', line);
    }
  };

  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            setActive(el.id, el.dataset.line ?? '1');
            break;
          }
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
  }

  window.addEventListener('hashchange', scrollToHashSection);
  scrollToHashSection();
}

export function initLangToggleSync(): void {
  const link = document.getElementById('lang-toggle') as HTMLAnchorElement | null;
  if (!link) return;

  link.addEventListener('click', (e) => {
    const targetLang = link.dataset.targetLang;
    if (targetLang) {
      try {
        localStorage.setItem('lang', targetLang);
      } catch {
        // ignore
      }
    }
    const baseHref = link.getAttribute('href') ?? '/';
    const hash = window.location.hash;
    if (hash) {
      e.preventDefault();
      window.location.href = `${baseHref}${hash}`;
    }
  });
}


=== src\shell\commands.ts ===
import type { Identity, Puzzle, Role } from '../data/schema';
import type { HeroStats, Locale, ResolvedEntry, UiStrings } from '../lib/data';
import { formatDateRange } from '../lib/format';
import { SECTIONS, buildCareerGitLog } from '../lib/career';
import { findNearestCommand, parseCommand, type ParsedCommand } from './parser';
import { listDir, renderTree, resolveVfsPath, type VfsNode } from './vfs';

export interface OutputToken {
  text: string;
  kind?: 'normal' | 'cmd' | 'ok' | 'warn' | 'err' | 'muted';
  action?: { type: 'run'; command: string } | { type: 'url'; url: string };
}

export type OutputLine = OutputToken[];

export interface ShellState {
  cwd: string;
  history: string[];
  activePuzzleId: number | null;
  hintIndex: number;
  discoveries: Set<string>;
}

export interface ShellActions {
  closeShell: () => void;
  clearOutput: () => void;
  setTheme: (theme: 'paper' | 'ink') => void;
  getTheme: () => 'paper' | 'ink';
  switchLang: (lang: Locale) => void;
  jumpToSection: (id: string) => void;
  openUrl: (url: string) => void;
  copyText: (text: string) => Promise<boolean>;
  openGeo: () => void;
  recordDiscovery: (id: string) => void;
}

export interface ShellContext {
  lang: Locale;
  ui: UiStrings;
  identity: Identity;
  entries: ResolvedEntry[];
  puzzles: Puzzle[];
  stats: HeroStats;
  neofetchArt: string;
  phoneDecoded: string;
  vfsRoot: VfsNode;
  state: ShellState;
  actions: ShellActions;
}

export interface CommandResult {
  lines: OutputLine[];
  clear?: boolean;
}

export interface CommandSpec {
  name: string;
  usage: string;
  flags?: string[];
  run: (parsed: ParsedCommand, ctx: ShellContext) => Promise<CommandResult> | CommandResult;
}

export const DISCOVERY_IDS = [
  'neofetch',
  'git-log',
  'puzzle',
  'geo',
  'theme',
  'secrets',
  'sudo',
  'man-man',
] as const;

function line(text: string, kind: OutputToken['kind'] = 'normal'): OutputLine {
  return [{ text, kind }];
}

function cmdToken(command: string, label?: string): OutputToken {
  return { text: label ?? command, kind: 'cmd', action: { type: 'run', command } };
}

function urlToken(url: string, label?: string): OutputToken {
  return { text: label ?? url, kind: 'cmd', action: { type: 'url', url } };
}

function computeUptime(olympiadStart: string, lang: Locale): string {
  const [yStr, mStr] = olympiadStart.split('-');
  const startY = Number(yStr);
  const startM = Number(mStr);
  const now = new Date();
  let months = (now.getFullYear() - startY) * 12 + (now.getMonth() + 1 - startM);
  if (months < 0) months = 0;
  const years = Math.floor(months / 12);
  const rem = months % 12;
  if (lang === 'fr') {
    return `${years} ans, ${rem} mois`;
  }
  return `${years} yrs, ${rem} mos`;
}

export function createCommandRegistry(): Map<string, CommandSpec> {
  const reg = new Map<string, CommandSpec>();

  const register = (spec: CommandSpec) => {
    reg.set(spec.name, spec);
  };

  register({
    name: 'help',
    usage: 'help [command]',
    run: (parsed, ctx) => {
      if (parsed.args[0]) {
        const target = reg.get(parsed.args[0]);
        if (target) {
          return { lines: [line(`${target.name} — ${ctx.ui.shell.helpCommands[target.name as keyof typeof ctx.ui.shell.helpCommands] ?? ''}`), line(`Usage: ${target.usage}`, 'muted')] };
        }
      }
      const out: OutputLine[] = [line(ctx.ui.shell.helpHeader, 'muted')];
      for (const [name, spec] of reg.entries()) {
        const desc = ctx.ui.shell.helpCommands[name as keyof typeof ctx.ui.shell.helpCommands] ?? '';
        out.push([
          { text: `  ${spec.name.padEnd(14)} `, kind: 'cmd', action: { type: 'run', command: `${spec.name} --help` } },
          { text: desc, kind: 'normal' },
        ]);
      }
      return { lines: out };
    },
  });

  register({
    name: 'pwd',
    usage: 'pwd',
    run: (_p, ctx) => ({ lines: [line(ctx.state.cwd, 'muted')] }),
  });

  register({
    name: 'ls',
    usage: 'ls [-a] [path]',
    flags: ['-a'],
    run: (parsed, ctx) => {
      const showHidden = Boolean(parsed.flags['a']);
      const target = parsed.args[0] ?? '.';
      const { node, pathStr } = resolveVfsPath(ctx.vfsRoot, ctx.state.cwd, target);
      if (!node) {
        return { lines: [line(ctx.ui.shell.notFound.replace('{path}', target), 'err')] };
      }
      if (node.type === 'file') {
        return { lines: [line(node.name, 'normal')] };
      }
      if (showHidden && (pathStr === '~' || pathStr.includes('.secrets'))) {
        ctx.actions.recordDiscovery('secrets');
      }
      const items = listDir(node, showHidden);
      if (items.length === 0) return { lines: [line('(empty)', 'muted')] };

      const out: OutputLine[] = [];
      for (const item of items) {
        const display = item.type === 'dir' ? `${item.name}/` : item.name;
        const nextPath = pathStr === '~' ? `~/${item.name}` : `${pathStr}/${item.name}`;
        const runCmd = item.type === 'dir' ? `ls ${nextPath}` : `cat ${nextPath}`;
        out.push([cmdToken(runCmd, display)]);
      }
      return { lines: out };
    },
  });

  register({
    name: 'cd',
    usage: 'cd [path]',
    run: (parsed, ctx) => {
      const target = parsed.args[0] ?? '~';
      const { node, pathStr } = resolveVfsPath(ctx.vfsRoot, ctx.state.cwd, target);
      if (!node) {
        return { lines: [line(ctx.ui.shell.notFound.replace('{path}', target), 'err')] };
      }
      if (node.type !== 'dir') {
        return { lines: [line(ctx.ui.shell.notDirectory.replace('{path}', target), 'err')] };
      }
      ctx.state.cwd = pathStr;
      if (pathStr.includes('.secrets')) {
        ctx.actions.recordDiscovery('secrets');
      }
      return { lines: [line(ctx.state.cwd, 'muted')] };
    },
  });

  register({
    name: 'cat',
    usage: 'cat <file>',
    run: (parsed, ctx) => {
      const target = parsed.args[0];
      if (!target) {
        return { lines: [line(ctx.ui.shell.missingArg.replace('{usage}', 'cat <file>'), 'warn')] };
      }
      const { node, pathStr } = resolveVfsPath(ctx.vfsRoot, ctx.state.cwd, target);
      if (!node) {
        return { lines: [line(ctx.ui.shell.notFound.replace('{path}', target), 'err')] };
      }
      if (node.type === 'dir') {
        return { lines: [line(ctx.ui.shell.isDirectory.replace('{path}', target), 'err')] };
      }
      if (pathStr.includes('.secrets')) {
        ctx.actions.recordDiscovery('secrets');
      }
      if (pathStr.endsWith('.man-man')) {
        ctx.actions.recordDiscovery('man-man');
      }
      const lines = (node.content ?? '').split('\n').map((l) => line(l));
      if (node.openUrl) {
        lines.push([urlToken(node.openUrl, `-> open ${node.name}`)]);
      }
      return { lines };
    },
  });

  register({
    name: 'tree',
    usage: 'tree [-a] [path]',
    flags: ['-a'],
    run: (parsed, ctx) => {
      const showHidden = Boolean(parsed.flags['a']);
      const target = parsed.args[0] ?? '.';
      const { node, pathStr } = resolveVfsPath(ctx.vfsRoot, ctx.state.cwd, target);
      if (!node) {
        return { lines: [line(ctx.ui.shell.notFound.replace('{path}', target), 'err')] };
      }
      if (showHidden) ctx.actions.recordDiscovery('secrets');
      const treeLines = [pathStr, ...renderTree(node, '', showHidden)];
      return { lines: treeLines.map((l) => line(l)) };
    },
  });

  register({
    name: 'clear',
    usage: 'clear',
    run: (_p, ctx) => {
      ctx.actions.clearOutput();
      return { lines: [], clear: true };
    },
  });

  register({
    name: 'whoami',
    usage: 'whoami',
    run: (_p, ctx) => ({ lines: [line(ctx.ui.shell.easterEggs.whoami, 'normal')] }),
  });

  register({
    name: 'echo',
    usage: 'echo [text...]',
    run: (parsed) => ({ lines: [line(parsed.args.join(' '))] }),
  });

  register({
    name: 'history',
    usage: 'history',
    run: (_p, ctx) => {
      const out = ctx.state.history.map((h, i) => line(`  ${String(i + 1).padStart(3)}  ${h}`, 'muted'));
      return { lines: out.length ? out : [line('(empty)', 'muted')] };
    },
  });

  register({
    name: 'man',
    usage: 'man <section>',
    run: (parsed, ctx) => {
      const target = (parsed.args[0] ?? '').toLowerCase();
      if (!target) {
        return { lines: [line(ctx.ui.shell.missingArg.replace('{usage}', 'man <section>'), 'warn')] };
      }
      if (target === 'man') {
        ctx.actions.recordDiscovery('man-man');
        return { lines: [line(ctx.ui.shell.easterEggs.manMan, 'ok')] };
      }
      const sec = SECTIONS.find((s) => s.id === target || ctx.ui.sections[s.key].toLowerCase() === target);
      if (!sec) {
        return { lines: [line(`No manual entry for '${target}'. Sections: ${SECTIONS.map((s) => s.id).join(', ')}`, 'err')] };
      }
      ctx.actions.jumpToSection(sec.id);
      return { lines: [line(`Jumped to ${ctx.ui.sections[sec.key]} (#/${sec.id}).`, 'ok')] };
    },
  });

  register({
    name: 'competitions',
    usage: 'competitions [--role <role>] [--year <yyyy>] [--sort year]',
    flags: ['--role', '--year', '--sort'],
    run: (parsed, ctx) => {
      const roleFilter = typeof parsed.flags['role'] === 'string' ? parsed.flags['role'].toLowerCase() : null;
      const yearFilter = typeof parsed.flags['year'] === 'string' ? parsed.flags['year'] : null;
      const sortYear = parsed.flags['sort'] === 'year';

      let list = ctx.entries.filter((e) => e.kind === 'competition');
      if (roleFilter) {
        list = list.filter((e) => e.role === roleFilter || ctx.ui.roles[e.role as Role]?.toLowerCase() === roleFilter);
      }
      if (yearFilter) {
        list = list.filter((e) => (e.start ?? '').includes(yearFilter) || String(e.editionYear ?? '') === yearFilter);
      }
      if (sortYear) {
        list = [...list].sort((a, b) => (b.editionYear ?? 0) - (a.editionYear ?? 0));
      }
      if (list.length === 0) {
        return { lines: [line('No matching competition entries.', 'muted')] };
      }
      return {
        lines: list.map((e) => {
          const date = formatDateRange(e.start, e.end, ctx.lang) || '—';
          const roleTag = e.role ? `[${ctx.ui.roles[e.role]}]` : '';
          const selfTag = e.status === 'self-reported' ? ` (${ctx.ui.labels.selfReported})` : '';
          const row: OutputLine = [
            { text: `${date.padEnd(18)} ${roleTag.padEnd(14)} ${e.text.title}${selfTag}`, kind: 'normal' },
          ];
          if (e.resolvedEvidence[0]) {
            row.push({ text: '  ', kind: 'normal' });
            row.push(urlToken(e.resolvedEvidence[0], `[${ctx.ui.labels.certificate}]`));
          }
          return row;
        }),
      };
    },
  });

  register({
    name: 'experience',
    usage: 'experience',
    run: (_p, ctx) => {
      const list = ctx.entries.filter((e) => e.kind === 'experience');
      const out: OutputLine[] = [];
      for (const e of list) {
        const date = formatDateRange(e.start, e.end, ctx.lang);
        out.push([{ text: `${e.text.title} — ${e.org} (${date})`, kind: 'cmd' }]);
        out.push(line(`  ${e.text.summary}`, 'normal'));
      }
      return { lines: out };
    },
  });

  register({
    name: 'projects',
    usage: 'projects [--tech <name>]',
    flags: ['--tech'],
    run: (parsed, ctx) => {
      const tech = typeof parsed.flags['tech'] === 'string' ? parsed.flags['tech'].toLowerCase() : null;
      let list = ctx.entries.filter((e) => e.kind === 'project' && e.featured);
      if (tech) {
        list = list.filter((e) => e.tags?.some((t) => t.toLowerCase().includes(tech)));
      }
      if (list.length === 0) {
        return { lines: [line('No matching projects.', 'muted')] };
      }
      const out: OutputLine[] = [];
      for (const p of list) {
        const hi = p.text.highlight ? ` — ${p.text.highlight}` : '';
        out.push([cmdToken(`cat ~/projects/${p.id}.md`, `${p.text.title}${hi}`)]);
        if (p.tags?.length) {
          out.push(line(`  [${p.tags.join(' · ')}]`, 'muted'));
        }
      }
      return { lines: out };
    },
  });

  register({
    name: 'skills',
    usage: 'skills',
    run: (_p, ctx) => {
      const s = ctx.identity.skills;
      const g = ctx.ui.labels.skillGroups;
      return {
        lines: [
          line(`${g.languages}: ${s.languages.join(', ')}`),
          line(`${g.mobileAndBackend}: ${s.mobileAndBackend.join(', ')}`),
          line(`${g.tools}: ${s.tools.join(', ')}`),
          line(`${g.systems}: ${s.systems.join(', ')}`),
          line(`${g.familiar}: ${s.familiar.join(', ')}`, 'muted'),
        ],
      };
    },
  });

  register({
    name: 'contact',
    usage: 'contact [--copy]',
    flags: ['--copy'],
    run: async (parsed, ctx) => {
      if (parsed.flags['copy']) {
        await ctx.actions.copyText(ctx.identity.email);
        return {
          lines: [
            line(ctx.ui.shell.copiedEmail.replace('{email}', ctx.identity.email), 'ok'),
            line(`${ctx.ui.labels.phoneLabel}: ${ctx.phoneDecoded}`, 'normal'),
          ],
        };
      }
      return {
        lines: [
          line(`${ctx.identity.name} (${ctx.identity.nameAr})`),
          line(`${ctx.ui.labels.locationLabel}: ${ctx.identity.location[ctx.lang]}`),
          [{ text: `${ctx.ui.labels.emailLabel}: `, kind: 'normal' }, urlToken(`mailto:${ctx.identity.email}`, ctx.identity.email)],
          line(`${ctx.ui.labels.phoneLabel}: ${ctx.phoneDecoded}`),
          [{ text: 'GitHub: ', kind: 'normal' }, urlToken(ctx.identity.github)],
          [{ text: 'LinkedIn: ', kind: 'normal' }, urlToken(ctx.identity.linkedin)],
        ],
      };
    },
  });

  register({
    name: 'cv',
    usage: 'cv [--download] [--lang en|fr]',
    flags: ['--download', '--lang'],
    run: (parsed, ctx) => {
      const targetLang = parsed.flags['lang'] === 'fr' || parsed.flags['lang'] === 'en' ? parsed.flags['lang'] : ctx.lang;
      const url = `/Mohamed_Boukra_CV_${targetLang}.pdf`;
      if (parsed.flags['download'] || true) {
        ctx.actions.openUrl(url);
      }
      return {
        lines: [
          line(ctx.ui.shell.downloadingCv.replace('{lang}', targetLang.toUpperCase()), 'ok'),
          [urlToken(url, url)],
        ],
      };
    },
  });

  register({
    name: 'open',
    usage: 'open <cert|url>',
    run: (parsed, ctx) => {
      const target = parsed.args[0];
      if (!target) {
        return { lines: [line(ctx.ui.shell.missingArg.replace('{usage}', 'open <cert|url>'), 'warn')] };
      }
      if (/^https?:\/\//i.test(target)) {
        ctx.actions.openUrl(target);
        return { lines: [line(ctx.ui.shell.opening.replace('{target}', target), 'ok')] };
      }
      const candidate = target.startsWith('certs/') ? target : `certs/${target}`;
      const { node } = resolveVfsPath(ctx.vfsRoot, '~', candidate);
      if (node?.openUrl) {
        ctx.actions.openUrl(node.openUrl);
        return { lines: [line(ctx.ui.shell.opening.replace('{target}', node.openUrl), 'ok')] };
      }
      return { lines: [line(ctx.ui.shell.notFound.replace('{path}', target), 'err')] };
    },
  });

  register({
    name: 'theme',
    usage: 'theme <paper|ink|list>',
    run: (parsed, ctx) => {
      const arg = (parsed.args[0] ?? 'list').toLowerCase();
      if (arg === 'list') {
        return { lines: [line(ctx.ui.shell.themeList.replace('{current}', ctx.actions.getTheme()), 'muted')] };
      }
      if (arg === 'paper' || arg === 'ink') {
        ctx.actions.setTheme(arg);
        ctx.actions.recordDiscovery('theme');
        return { lines: [line(ctx.ui.shell.themeChanged.replace('{theme}', arg), 'ok')] };
      }
      return { lines: [line(ctx.ui.shell.themeList.replace('{current}', ctx.actions.getTheme()), 'warn')] };
    },
  });

  register({
    name: 'lang',
    usage: 'lang <en|fr>',
    run: (parsed, ctx) => {
      const arg = (parsed.args[0] ?? '').toLowerCase();
      if (arg === 'en' || arg === 'fr') {
        ctx.actions.switchLang(arg);
        return { lines: [line(ctx.ui.shell.langSwitching.replace('{lang}', arg.toUpperCase()), 'ok')] };
      }
      return { lines: [line(ctx.ui.shell.missingArg.replace('{usage}', 'lang <en|fr>'), 'warn')] };
    },
  });

  register({
    name: 'gui',
    usage: 'gui',
    run: (_p, ctx) => {
      ctx.actions.closeShell();
      return { lines: [] };
    },
  });

  register({
    name: 'exit',
    usage: 'exit',
    run: (_p, ctx) => ({ lines: [line(ctx.ui.shell.exitHint, 'muted')] }),
  });

  register({
    name: 'geo',
    usage: 'geo',
    run: (_p, ctx) => {
      ctx.actions.openGeo();
      ctx.actions.recordDiscovery('geo');
      return { lines: [line(ctx.ui.shell.geoHint, 'ok')] };
    },
  });

  register({
    name: 'neofetch',
    usage: 'neofetch',
    run: (_p, ctx) => {
      ctx.actions.recordDiscovery('neofetch');
      const artLines = ctx.neofetchArt.split('\n');
      const uptime = computeUptime(ctx.identity.olympiadStart, ctx.lang);
      const infoLines = [
        `${ctx.identity.handle}@ensia`,
        '------------------------',
        ctx.lang === 'fr'
          ? 'Formation : ENSIA, Ingénierie IA (3e année)'
          : 'Edu: ENSIA, AI Engineering (3rd year)',
        ctx.lang === 'fr'
          ? `Équipe olympique depuis : fév. 2023 (${uptime})`
          : `Olympiad team since: Feb 2023 (${uptime})`,
        ctx.lang === 'fr'
          ? `Rôles : entraîneur · organisateur · comité (${ctx.stats.rolesCount} vérifiés)`
          : `Roles: coach · organizer · committee (${ctx.stats.rolesCount} verified)`,
        ctx.lang === 'fr'
          ? `Attestations : ${ctx.stats.certsCount}`
          : `Certificates: ${ctx.stats.certsCount}`,
        'Langs: ar · fr · en',
        `Stack: ${ctx.identity.skills.languages.slice(0, 4).join(' · ')} · Flutter · FastAPI`,
      ];
      const maxRows = Math.max(artLines.length, infoLines.length);
      const out: OutputLine[] = [];
      for (let i = 0; i < maxRows; i++) {
        const left = (artLines[i] ?? '').padEnd(32);
        const right = infoLines[i] ?? '';
        out.push([
          { text: left, kind: 'cmd' },
          { text: right, kind: i === 0 ? 'ok' : 'normal' },
        ]);
      }
      return { lines: out };
    },
  });

  register({
    name: 'git',
    usage: 'git log --career',
    flags: ['--career'],
    run: (parsed, ctx) => {
      if (parsed.args[0] === 'log' && parsed.flags['career']) {
        ctx.actions.recordDiscovery('git-log');
        const graph = buildCareerGitLog(ctx.entries, ctx.lang);
        return { lines: graph.map((l) => line(l)) };
      }
      return { lines: [line('Usage: git log --career', 'muted')] };
    },
  });

  register({
    name: 'solve',
    usage: 'solve [1|2|3]',
    run: (parsed, ctx) => {
      const n = Number(parsed.args[0]);
      if (!n) {
        const out: OutputLine[] = [line(ctx.ui.shell.puzzle.listHeader, 'muted')];
        for (const p of ctx.puzzles) {
          out.push([cmdToken(`solve ${p.id}`, `  [${p.id}] ${p[ctx.lang].title}`)]);
        }
        return { lines: out };
      }
      const puzzle = ctx.puzzles.find((p) => p.id === n);
      if (!puzzle) {
        return { lines: [line(`Puzzle #${parsed.args[0]} not found (1..${ctx.puzzles.length}).`, 'err')] };
      }
      ctx.state.activePuzzleId = puzzle.id;
      ctx.state.hintIndex = 0;
      const loc = puzzle[ctx.lang];
      return {
        lines: [
          line(ctx.ui.shell.puzzle.started.replace('{id}', String(puzzle.id)).replace('{title}', loc.title), 'cmd'),
          line(loc.statement),
          [cmdToken('hint', '[hint]'), { text: '  ', kind: 'normal' }, cmdToken('reveal', '[reveal]')],
        ],
      };
    },
  });

  register({
    name: 'hint',
    usage: 'hint',
    run: (_p, ctx) => {
      if (!ctx.state.activePuzzleId) {
        return { lines: [line(ctx.ui.shell.puzzle.noActive, 'warn')] };
      }
      const puzzle = ctx.puzzles.find((p) => p.id === ctx.state.activePuzzleId)!;
      if (ctx.state.hintIndex >= 3) {
        return { lines: [line(ctx.ui.shell.puzzle.noMoreHints, 'muted')] };
      }
      const idx = ctx.state.hintIndex;
      ctx.state.hintIndex++;
      const label = ctx.ui.shell.puzzle.hintLabel.replace('{n}', String(idx + 1));
      return {
        lines: [
          line(`${label} ${puzzle[ctx.lang].hints[idx]}`, 'ok'),
        ],
      };
    },
  });

  register({
    name: 'answer',
    usage: 'answer <value>',
    run: (parsed, ctx) => {
      if (!ctx.state.activePuzzleId) {
        return { lines: [line(ctx.ui.shell.puzzle.noActive, 'warn')] };
      }
      const val = parsed.args[0];
      if (!val) {
        return { lines: [line(ctx.ui.shell.missingArg.replace('{usage}', 'answer <value>'), 'warn')] };
      }
      const puzzle = ctx.puzzles.find((p) => p.id === ctx.state.activePuzzleId)!;
      if (val.trim() === puzzle.answer) {
        ctx.actions.recordDiscovery('puzzle');
        const loc = puzzle[ctx.lang];
        return {
          lines: [
            line(ctx.ui.shell.puzzle.correct.replace('{answer}', puzzle.answer), 'ok'),
            line(`${ctx.ui.shell.puzzle.coachNoteLabel} ${loc.coachNote}`, 'muted'),
          ],
        };
      }
      return {
        lines: [line(ctx.ui.shell.puzzle.incorrect.replace('{value}', val), 'warn')],
      };
    },
  });

  register({
    name: 'reveal',
    usage: 'reveal',
    run: (_p, ctx) => {
      if (!ctx.state.activePuzzleId) {
        return { lines: [line(ctx.ui.shell.puzzle.noActive, 'warn')] };
      }
      const puzzle = ctx.puzzles.find((p) => p.id === ctx.state.activePuzzleId)!;
      const loc = puzzle[ctx.lang];
      return {
        lines: [
          line(`${ctx.ui.shell.puzzle.solutionLabel} ${loc.solution}`, 'ok'),
          line(`${ctx.ui.shell.puzzle.coachNoteLabel} ${loc.coachNote}`, 'muted'),
        ],
      };
    },
  });

  register({
    name: 'sudo',
    usage: 'sudo [cmd]',
    run: (_p, ctx) => {
      ctx.actions.recordDiscovery('sudo');
      return { lines: [line(ctx.ui.shell.sudo, 'err')] };
    },
  });

  register({
    name: 'found',
    usage: 'found',
    run: (_p, ctx) => {
      const header = ctx.ui.shell.foundTitle
        .replace('{count}', String(ctx.state.discoveries.size))
        .replace('{total}', String(DISCOVERY_IDS.length));
      const out: OutputLine[] = [line(header, 'cmd')];
      for (const id of DISCOVERY_IDS) {
        const done = ctx.state.discoveries.has(id);
        const label = ctx.ui.shell.foundItems[id];
        out.push(line(`  [${done ? 'x' : ' '}] ${label}`, done ? 'ok' : 'muted'));
      }
      return { lines: out };
    },
  });

  return reg;
}

export async function executeCommand(
  rawInput: string,
  registry: Map<string, CommandSpec>,
  ctx: ShellContext
): Promise<CommandResult> {
  const parsed = parseCommand(rawInput);
  if (!parsed.cmd) return { lines: [] };

  // Special easter eggs
  if (parsed.raw.startsWith('rm -rf')) {
    return { lines: [line(ctx.ui.shell.rmRf, 'warn')] };
  }
  if (parsed.cmd === 'vim' || parsed.cmd === 'vi' || parsed.cmd === 'nvim') {
    return { lines: [line(ctx.ui.shell.easterEggs.vim, 'muted')] };
  }
  if (parsed.cmd === 'emacs') {
    return { lines: [line(ctx.ui.shell.easterEggs.emacs, 'muted')] };
  }
  if (parsed.cmd === 'coffee' || parsed.cmd === 'tea') {
    return { lines: [line(ctx.ui.shell.easterEggs.coffee, 'muted')] };
  }
  if (parsed.cmd === '42') {
    return { lines: [line(ctx.ui.shell.easterEggs['42'], 'muted')] };
  }

  const spec = registry.get(parsed.cmd);
  if (!spec) {
    const suggestion = findNearestCommand(parsed.cmd, Array.from(registry.keys()));
    if (suggestion) {
      return {
        lines: [
          line(
            ctx.ui.shell.unknownCommand.replace('{cmd}', parsed.cmd).replace('{suggestion}', suggestion),
            'err'
          ),
        ],
      };
    }
    return {
      lines: [line(ctx.ui.shell.unknownNoSuggestion.replace('{cmd}', parsed.cmd), 'err')],
    };
  }

  if (parsed.flags['help'] && parsed.cmd !== 'help') {
    const desc = ctx.ui.shell.helpCommands[spec.name as keyof typeof ctx.ui.shell.helpCommands] ?? '';
    return {
      lines: [
        line(`${spec.name} — ${desc}`, 'cmd'),
        line(`Usage: ${spec.usage}`, 'muted'),
      ],
    };
  }

  return spec.run(parsed, ctx);
}

export function completeShellInput(
  input: string,
  registry: Map<string, CommandSpec>,
  ctx: ShellContext
): string[] {
  const trimmedLeft = input.trimStart();
  const hasTrailingSpace = /\s$/.test(input);
  const parts = trimmedLeft.split(/\s+/).filter(Boolean);

  if (parts.length === 0 || (parts.length === 1 && !hasTrailingSpace)) {
    const prefix = (parts[0] ?? '').toLowerCase();
    return Array.from(registry.keys())
      .filter((c) => c.startsWith(prefix))
      .sort();
  }

  const cmd = parts[0]!.toLowerCase();
  const last = hasTrailingSpace ? '' : parts[parts.length - 1]!;

  if (last.startsWith('-')) {
    const spec = registry.get(cmd);
    return (spec?.flags ?? ['--help']).filter((f) => f.startsWith(last));
  }

  // Complete VFS paths
  const slashIdx = last.lastIndexOf('/');
  const dirPart = slashIdx >= 0 ? last.slice(0, slashIdx + 1) : '';
  const namePart = slashIdx >= 0 ? last.slice(slashIdx + 1) : last;
  const { node } = resolveVfsPath(ctx.vfsRoot, ctx.state.cwd, dirPart || '.');
  if (!node || node.type !== 'dir') return [];
  const children = listDir(node, namePart.startsWith('.'));
  return children
    .filter((c) => c.name.startsWith(namePart))
    .map((c) => `${dirPart}${c.name}${c.type === 'dir' ? '/' : ''}`);
}


=== src\shell\drawer.ts ===
import {
  createCommandRegistry,
  executeCommand,
  completeShellInput,
  type OutputLine,
  type ShellContext,
} from './commands';

const HISTORY_KEY = 'mohamed_shell_history_v1';

function loadHistory(): string[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string').slice(-50) : [];
  } catch {
    return [];
  }
}

function saveHistory(history: string[]): void {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(-50)));
  } catch {
    // ignore storage failures
  }
}

export interface ShellController {
  open: () => void;
  close: () => void;
  toggle: () => void;
  isOpen: () => boolean;
  runCommand: (cmd: string) => Promise<void>;
}

export function mountShellDrawer(ctx: ShellContext): ShellController {
  ctx.state.history = loadHistory();
  const registry = createCommandRegistry();

  const drawer = document.createElement('section');
  drawer.id = 'cli-drawer';
  drawer.className = 'cli-drawer';
  drawer.setAttribute('aria-label', 'Interactive shell');
  drawer.hidden = true;
  drawer.dataset.open = 'false';

  const logEl = document.createElement('div');
  logEl.className = 'cli-log';
  logEl.setAttribute('role', 'log');
  logEl.setAttribute('aria-live', 'polite');

  const inputRow = document.createElement('div');
  inputRow.className = 'cli-input-row';

  const promptSpan = document.createElement('span');
  promptSpan.className = 'cli-prompt';
  promptSpan.textContent = ctx.ui.shell.prompt;

  const input = document.createElement('input');
  input.id = 'cli-input';
  input.type = 'text';
  input.className = 'cli-input';
  input.setAttribute('aria-label', ctx.ui.shell.inputLabel);
  input.setAttribute('autocapitalize', 'off');
  input.setAttribute('autocorrect', 'off');
  input.setAttribute('spellcheck', 'false');
  input.setAttribute('inputmode', 'text');

  inputRow.append(promptSpan, input);

  const pillsRow = document.createElement('div');
  pillsRow.className = 'cli-pills';
  const pillCommands = ['ls', 'competitions', 'projects', 'cv', 'contact', 'gui'];
  for (const cmd of pillCommands) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cli-pill';
    btn.textContent = `[ ${cmd} ]`;
    btn.addEventListener('click', () => {
      void runCommand(cmd);
      input.focus();
    });
    pillsRow.appendChild(btn);
  }

  drawer.append(logEl, inputRow, pillsRow);
  document.body.appendChild(drawer);

  let openState = false;
  let historyIdx = ctx.state.history.length;
  let skipStream = false;

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const appendLineEl = (tokens: OutputLine): void => {
    const lineDiv = document.createElement('div');
    lineDiv.className = 'cli-line';
    for (const tok of tokens) {
      if (tok.action?.type === 'run') {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cli-token-btn';
        btn.textContent = tok.text;
        const cmdToRun = tok.action.command;
        btn.addEventListener('click', () => {
          void runCommand(cmdToRun);
        });
        lineDiv.appendChild(btn);
      } else if (tok.action?.type === 'url') {
        const a = document.createElement('a');
        a.className = 'cli-token-link';
        a.href = tok.action.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = tok.text;
        lineDiv.appendChild(a);
      } else {
        const span = document.createElement('span');
        span.className = `cli-tok-${tok.kind ?? 'normal'}`;
        span.textContent = tok.text;
        lineDiv.appendChild(span);
      }
    }
    logEl.appendChild(lineDiv);
    logEl.scrollTop = logEl.scrollHeight;
  };

  const streamLines = async (lines: OutputLine[]): Promise<void> => {
    if (lines.length === 0) return;
    if (prefersReducedMotion() || lines.length <= 2) {
      for (const l of lines) appendLineEl(l);
      return;
    }
    skipStream = false;
    const onSkip = () => {
      skipStream = true;
    };
    window.addEventListener('keydown', onSkip, { once: true });
    for (const l of lines) {
      appendLineEl(l);
      if (!skipStream) {
        const charCount = l.reduce((acc, t) => acc + t.text.length, 0);
        const delay = Math.min(45, Math.max(8, Math.round((charCount / 400) * 1000)));
        await new Promise((r) => setTimeout(r, delay));
      }
    }
    window.removeEventListener('keydown', onSkip);
  };

  ctx.actions.clearOutput = () => {
    logEl.replaceChildren();
  };

  // Welcome line
  appendLineEl([{ text: ctx.ui.shell.welcome, kind: 'muted' }]);

  const updateStatusMode = (isShell: boolean) => {
    const modeEl = document.getElementById('status-mode');
    if (modeEl) {
      modeEl.textContent = isShell ? (modeEl.dataset.shell ?? '-- SHELL --') : (modeEl.dataset.gui ?? '-- GUI --');
    }
    const toggleBtn = document.getElementById('mode-toggle');
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', isShell ? 'true' : 'false');
      toggleBtn.textContent = isShell
        ? (toggleBtn.dataset.guiLabel ?? '⊞ GUI')
        : (toggleBtn.dataset.cliLabel ?? '>_ CLI');
    }
  };

  const open = () => {
    if (openState) return;
    openState = true;
    drawer.hidden = false;
    requestAnimationFrame(() => {
      drawer.dataset.open = 'true';
    });
    updateStatusMode(true);
    try {
      sessionStorage.setItem('shellOpen', '1');
    } catch {
      // ignore
    }
    setTimeout(() => input.focus(), 40);
  };

  const close = () => {
    if (!openState) return;
    openState = false;
    drawer.dataset.open = 'false';
    updateStatusMode(false);
    try {
      sessionStorage.setItem('shellOpen', '0');
    } catch {
      // ignore
    }
    const onEnd = () => {
      if (!openState) drawer.hidden = true;
    };
    if (prefersReducedMotion()) {
      drawer.hidden = true;
    } else {
      setTimeout(onEnd, 190);
    }
  };

  ctx.actions.closeShell = close;

  const runCommand = async (raw: string): Promise<void> => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    appendLineEl([
      { text: `${ctx.ui.shell.prompt} `, kind: 'cmd' },
      { text: trimmed, kind: 'normal' },
    ]);
    if (ctx.state.history[ctx.state.history.length - 1] !== trimmed) {
      ctx.state.history.push(trimmed);
      saveHistory(ctx.state.history);
    }
    historyIdx = ctx.state.history.length;

    const result = await executeCommand(trimmed, registry, ctx);
    if (!result.clear) {
      await streamLines(result.lines);
    }
    promptSpan.textContent = ctx.state.cwd === '~'
      ? ctx.ui.shell.prompt
      : `guest@mohamed:${ctx.state.cwd}$`;
  };

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const val = input.value;
      input.value = '';
      void runCommand(val);
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIdx > 0) {
        historyIdx--;
        input.value = ctx.state.history[historyIdx] ?? '';
      }
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx < ctx.state.history.length - 1) {
        historyIdx++;
        input.value = ctx.state.history[historyIdx] ?? '';
      } else {
        historyIdx = ctx.state.history.length;
        input.value = '';
      }
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const matches = completeShellInput(input.value, registry, ctx);
      if (matches.length === 1) {
        const parts = input.value.split(/\s+/);
        if (/\s$/.test(input.value)) {
          input.value = `${input.value}${matches[0]}`;
        } else {
          parts[parts.length - 1] = matches[0]!;
          input.value = parts.join(' ');
        }
      } else if (matches.length > 1) {
        appendLineEl([{ text: matches.join('  '), kind: 'muted' }]);
      }
      return;
    }
    if (e.ctrlKey && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      ctx.actions.clearOutput();
      return;
    }
    if (e.ctrlKey && e.key.toLowerCase() === 'c') {
      e.preventDefault();
      appendLineEl([
        { text: `${ctx.ui.shell.prompt} ${input.value}^C`, kind: 'muted' },
      ]);
      input.value = '';
    }
  });

  return {
    open,
    close,
    toggle: () => (openState ? close() : open()),
    isOpen: () => openState,
    runCommand,
  };
}


=== src\shell\palette.ts ===
import type { UiStrings } from '../lib/data';
import { SECTIONS } from '../lib/career';

export interface PaletteItem {
  id: string;
  label: string;
  meta: string;
  kind: 'section' | 'command';
  run: () => void;
}

function fuzzyScore(query: string, target: string): number {
  const q = query.toLowerCase();
  const t = target.toLowerCase();
  if (!q) return 1;
  if (t.includes(q)) return 100 - t.indexOf(q);
  let qi = 0;
  let score = 0;
  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] === q[qi]) {
      qi++;
      score += 2;
    }
  }
  return qi === q.length ? score : 0;
}

export interface PaletteController {
  open: () => void;
  close: () => void;
  toggle: () => void;
}

export function mountCommandPalette(
  ui: UiStrings,
  onJumpSection: (id: string) => void,
  onRunCommand: (cmd: string) => void
): PaletteController {
  const backdrop = document.createElement('div');
  backdrop.id = 'cmd-palette';
  backdrop.className = 'palette-backdrop';
  backdrop.hidden = true;
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-label', ui.palette.placeholder);

  const box = document.createElement('div');
  box.className = 'palette-box';

  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'palette-input';
  input.placeholder = ui.palette.placeholder;
  input.setAttribute('aria-label', ui.palette.placeholder);

  const list = document.createElement('ul');
  list.className = 'palette-results';
  list.setAttribute('role', 'listbox');

  box.append(input, list);
  backdrop.appendChild(box);
  document.body.appendChild(backdrop);

  const items: PaletteItem[] = [
    ...SECTIONS.map((s) => ({
      id: `sec-${s.id}`,
      label: ui.sections[s.key],
      meta: ui.palette.sectionsGroup,
      kind: 'section' as const,
      run: () => onJumpSection(s.id),
    })),
    ...Object.entries(ui.shell.helpCommands).map(([cmd, desc]) => ({
      id: `cmd-${cmd}`,
      label: cmd,
      meta: desc,
      kind: 'command' as const,
      run: () => onRunCommand(cmd),
    })),
  ];

  let filtered: PaletteItem[] = items.slice(0, 12);
  let selectedIdx = 0;

  const render = () => {
    list.replaceChildren();
    if (filtered.length === 0) {
      const emptyLi = document.createElement('li');
      emptyLi.className = 'palette-item';
      emptyLi.textContent = ui.palette.empty;
      list.appendChild(emptyLi);
      return;
    }
    filtered.forEach((item, idx) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'palette-item';
      btn.setAttribute('role', 'option');
      btn.setAttribute('aria-selected', idx === selectedIdx ? 'true' : 'false');

      const left = document.createElement('span');
      left.textContent = item.kind === 'command' ? `>_ ${item.label}` : `# ${item.label}`;
      const right = document.createElement('span');
      right.className = 'palette-item-meta';
      right.textContent = item.meta;

      btn.append(left, right);
      btn.addEventListener('click', () => {
        close();
        item.run();
      });
      li.appendChild(btn);
      list.appendChild(li);
    });
  };

  const open = () => {
    backdrop.hidden = false;
    input.value = '';
    filtered = items.slice(0, 12);
    selectedIdx = 0;
    render();
    input.focus();
  };

  const close = () => {
    backdrop.hidden = true;
  };

  input.addEventListener('input', () => {
    const q = input.value.trim();
    if (!q) {
      filtered = items.slice(0, 12);
    } else {
      filtered = items
        .map((it) => ({ it, score: Math.max(fuzzyScore(q, it.label), fuzzyScore(q, it.meta) * 0.5) }))
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 12)
        .map((x) => x.it);
    }
    selectedIdx = 0;
    render();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length > 0) {
        selectedIdx = (selectedIdx + 1) % filtered.length;
        render();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length > 0) {
        selectedIdx = (selectedIdx - 1 + filtered.length) % filtered.length;
        render();
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const chosen = filtered[selectedIdx];
      if (chosen) {
        close();
        chosen.run();
      }
    }
  });

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close();
  });

  return {
    open,
    close,
    toggle: () => (backdrop.hidden ? open() : close()),
  };
}


=== src\shell\parser.ts ===
export interface ParsedCommand {
  raw: string;
  cmd: string;
  args: string[];
  flags: Record<string, string | boolean>;
}

export function tokenize(input: string): string[] {
  const tokens: string[] = [];
  let current = '';
  let quote: '"' | "'" | null = null;

  for (let i = 0; i < input.length; i++) {
    const ch = input.charAt(i);
    if (quote) {
      if (ch === quote) {
        quote = null;
      } else {
        current += ch;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (/\s/.test(ch)) {
      if (current.length > 0) {
        tokens.push(current);
        current = '';
      }
      continue;
    }
    current += ch;
  }

  if (current.length > 0) {
    tokens.push(current);
  }
  return tokens;
}

export function parseCommand(input: string): ParsedCommand {
  const raw = input.trim();
  const tokens = tokenize(raw);
  const cmd = (tokens[0] ?? '').toLowerCase();
  const args: string[] = [];
  const flags: Record<string, string | boolean> = {};

  for (let i = 1; i < tokens.length; i++) {
    const tok = tokens[i]!;
    if (tok.startsWith('--')) {
      const eq = tok.indexOf('=');
      if (eq !== -1) {
        flags[tok.slice(2, eq)] = tok.slice(eq + 1);
      } else {
        const key = tok.slice(2);
        const next = tokens[i + 1];
        if (next && !next.startsWith('-')) {
          flags[key] = next;
          i++;
        } else {
          flags[key] = true;
        }
      }
    } else if (tok.startsWith('-') && tok.length > 1) {
      for (const ch of tok.slice(1)) {
        flags[ch] = true;
      }
    } else {
      args.push(tok);
    }
  }

  return { raw, cmd, args, flags };
}

export function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j);

  for (let i = 1; i <= m; i++) {
    let prev = i - 1;
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j]!;
      if (a.charCodeAt(i - 1) === b.charCodeAt(j - 1)) {
        dp[j] = prev;
      } else {
        dp[j] = 1 + Math.min(prev, dp[j]!, dp[j - 1]!);
      }
      prev = temp;
    }
  }
  return dp[n]!;
}

export function findNearestCommand(input: string, candidates: string[]): string | null {
  let best: string | null = null;
  let bestDist = Infinity;
  for (const c of candidates) {
    const d = levenshtein(input, c);
    if (d < bestDist) {
      bestDist = d;
      best = c;
    }
  }
  return bestDist <= 3 ? best : null;
}


=== src\shell\runtime.ts ===
import '../styles/shell.css';
import type { Identity, Puzzle } from '../data/schema';
import type { HeroStats, Locale, ResolvedEntry, UiStrings } from '../lib/data';
import { buildVirtualFs } from './vfs';
import { mountShellDrawer, type ShellController } from './drawer';
import { mountCommandPalette, type PaletteController } from './palette';
import { mountTriangleSvg } from '../geometry/triangle';
import type { ShellContext } from './commands';

export interface ShellBootstrapPayload {
  lang: Locale;
  ui: UiStrings;
  identity: Identity;
  entries: ResolvedEntry[];
  puzzles: Puzzle[];
  stats: HeroStats;
  neofetchArt: string;
}

export interface RuntimeHooks {
  discoveries: Set<string>;
  recordDiscovery: (id: string) => void;
  setTheme: (theme: 'paper' | 'ink') => void;
  getTheme: () => 'paper' | 'ink';
  decodeBase64: (b64: string) => string;
}

export interface RuntimeInstance {
  shell: ShellController;
  palette: PaletteController;
  openGeoModal: () => void;
  closeGeoModal: () => void;
}

export function initShellRuntime(hooks: RuntimeHooks): RuntimeInstance {
  const dataEl = document.getElementById('shell-data');
  if (!dataEl || !dataEl.textContent) {
    throw new Error('Missing #shell-data payload');
  }
  const payload = JSON.parse(dataEl.textContent) as ShellBootstrapPayload;
  const phoneDecoded = hooks.decodeBase64(payload.identity.phoneB64);

  const vfsRoot = buildVirtualFs({
    lang: payload.lang,
    ui: payload.ui,
    identity: payload.identity,
    entries: payload.entries,
    puzzles: payload.puzzles,
    phoneDecoded,
  });

  // Fullscreen geometry modal
  const geoModal = document.createElement('div');
  geoModal.id = 'geo-modal';
  geoModal.className = 'geo-modal';
  geoModal.hidden = true;
  geoModal.setAttribute('role', 'dialog');
  geoModal.setAttribute('aria-modal', 'true');
  geoModal.setAttribute('aria-label', payload.ui.hero.geometry.title);

  const geoBar = document.createElement('div');
  geoBar.className = 'geo-modal-bar';
  const geoTitle = document.createElement('span');
  geoTitle.textContent = payload.ui.hero.geometry.title;
  const geoReadout = document.createElement('span');
  const geoBtns = document.createElement('div');
  geoBtns.style.display = 'flex';
  geoBtns.style.gap = '8px';

  const geoReset = document.createElement('button');
  geoReset.type = 'button';
  geoReset.className = 'chrome-btn';
  geoReset.textContent = payload.ui.hero.geometry.reset;

  const geoClose = document.createElement('button');
  geoClose.type = 'button';
  geoClose.className = 'chrome-btn';
  geoClose.textContent = `[ ${payload.ui.header.guiToggle} ]`;

  geoBtns.append(geoReset, geoClose);
  geoBar.append(geoTitle, geoReadout, geoBtns);

  const geoStage = document.createElement('div');
  geoStage.className = 'geo-modal-stage';
  const geoSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  geoSvg.setAttribute('viewBox', '0 0 360 270');
  geoSvg.setAttribute('role', 'group');
  geoSvg.setAttribute('aria-label', payload.ui.hero.geometry.ariaLabel);
  geoStage.appendChild(geoSvg);

  geoModal.append(geoBar, geoStage);
  document.body.appendChild(geoModal);

  let geoMounted = false;
  const openGeoModal = () => {
    geoModal.hidden = false;
    if (!geoMounted) {
      geoMounted = true;
      mountTriangleSvg({
        svg: geoSvg,
        readoutEl: geoReadout,
        resetBtn: geoReset,
        prefixR: payload.ui.hero.geometry.readoutPrefix,
        midLabel: payload.ui.hero.geometry.readoutMid,
        animate: false,
        onInteract: () => hooks.recordDiscovery('geo'),
      });
    }
    geoClose.focus();
  };

  const closeGeoModal = () => {
    geoModal.hidden = true;
  };

  geoClose.addEventListener('click', closeGeoModal);

  const ctx: ShellContext = {
    lang: payload.lang,
    ui: payload.ui,
    identity: payload.identity,
    entries: payload.entries,
    puzzles: payload.puzzles,
    stats: payload.stats,
    neofetchArt: payload.neofetchArt,
    phoneDecoded,
    vfsRoot,
    state: {
      cwd: '~',
      history: [],
      activePuzzleId: null,
      hintIndex: 0,
      discoveries: hooks.discoveries,
    },
    actions: {
      closeShell: () => {},
      clearOutput: () => {},
      setTheme: hooks.setTheme,
      getTheme: hooks.getTheme,
      switchLang: (targetLang) => {
        try {
          localStorage.setItem('lang', targetLang);
        } catch {
          // ignore
        }
        const hash = window.location.hash || '';
        window.location.href = `/${targetLang}/${hash}`;
      },
      jumpToSection: (id) => {
        window.location.hash = `#/${id}`;
        const el = document.getElementById(id);
        el?.scrollIntoView({ block: 'start' });
      },
      openUrl: (url) => {
        window.open(url, '_blank', 'noopener,noreferrer');
      },
      copyText: async (text) => {
        try {
          await navigator.clipboard.writeText(text);
          return true;
        } catch {
          return false;
        }
      },
      openGeo: openGeoModal,
      recordDiscovery: hooks.recordDiscovery,
    },
  };

  const shell = mountShellDrawer(ctx);
  const palette = mountCommandPalette(
    payload.ui,
    (secId) => {
      ctx.actions.jumpToSection(secId);
    },
    (cmd) => {
      shell.open();
      void shell.runCommand(cmd);
    }
  );

  return {
    shell,
    palette,
    openGeoModal,
    closeGeoModal,
  };
}


=== src\shell\vfs.ts ===
import type { Identity, Puzzle, Role } from '../data/schema';
import type { Locale, ResolvedEntry, UiStrings } from '../lib/data';
import { formatDateRange } from '../lib/format';

export interface VfsNode {
  name: string;
  type: 'dir' | 'file';
  hidden?: boolean;
  content?: string;
  openUrl?: string;
  children?: Map<string, VfsNode>;
}

export interface VfsDataInput {
  lang: Locale;
  ui: UiStrings;
  identity: Identity;
  entries: ResolvedEntry[];
  puzzles: Puzzle[];
  phoneDecoded: string;
}

function makeDir(name: string, hidden = false): VfsNode {
  return { name, type: 'dir', hidden, children: new Map() };
}

function makeFile(name: string, content: string, openUrl?: string, hidden = false): VfsNode {
  return { name, type: 'file', hidden, content, openUrl };
}

function formatEntryMd(entry: ResolvedEntry, ui: UiStrings, lang: Locale): string {
  const lines: string[] = [];
  const date = formatDateRange(entry.start, entry.end, lang);
  lines.push(`# ${entry.text.title}`);
  if (entry.org) lines.push(`${entry.org}${entry.location ? ` · ${entry.location}` : ''}`);
  if (date) lines.push(`Date: ${date}`);
  if (entry.role) lines.push(`Role: [${ui.roles[entry.role]}]`);
  if (entry.status === 'self-reported') lines.push(`Status: [${ui.labels.selfReported}]`);
  if (entry.text.highlight) {
    lines.push(
      `Highlight: ${entry.text.highlight}${entry.highlightStatus === 'self-reported' ? ` [${ui.labels.selfReported}]` : ''}`
    );
  }
  lines.push('');
  lines.push(entry.text.summary);
  if (entry.text.bullets?.length) {
    lines.push('');
    for (const b of entry.text.bullets) {
      if (typeof b === 'string') {
        lines.push(`- ${b}`);
      } else {
        const tag = b.status === 'self-reported' ? ` [${ui.labels.selfReported}]` : '';
        lines.push(`- ${b.text}${tag}`);
      }
    }
  }
  if (entry.tags?.length) {
    lines.push('');
    lines.push(`Tags: ${entry.tags.join(', ')}`);
  }
  if (entry.resolvedEvidence.length) {
    lines.push('');
    lines.push(`Certificates: ${entry.resolvedEvidence.join(', ')}`);
  }
  if (entry.links?.length) {
    lines.push('');
    for (const l of entry.links) {
      lines.push(`${l.label}: ${l.url}`);
    }
  }
  return lines.join('\n');
}

export function buildVirtualFs(data: VfsDataInput): VfsNode {
  const { lang, ui, identity, entries, puzzles, phoneDecoded } = data;
  const root = makeDir('~');

  // about.md
  const aboutContent = [
    `# ${ui.hero.tagline}`,
    `${identity.name} (${identity.nameAr}) — ${identity.location[lang]}`,
    '',
    ...ui.description,
  ].join('\n');
  root.children!.set('about.md', makeFile('about.md', aboutContent));

  // education/
  const eduDir = makeDir('education');
  for (const e of entries.filter((x) => x.kind === 'education')) {
    eduDir.children!.set(`${e.id}.md`, makeFile(`${e.id}.md`, formatEntryMd(e, ui, lang)));
  }
  root.children!.set('education', eduDir);

  // experience/
  const expDir = makeDir('experience');
  for (const e of entries.filter((x) => x.kind === 'experience')) {
    expDir.children!.set(`${e.id}.md`, makeFile(`${e.id}.md`, formatEntryMd(e, ui, lang)));
  }
  root.children!.set('experience', expDir);

  // competitions/ grouped by role
  const compDir = makeDir('competitions');
  for (const e of entries.filter((x) => x.kind === 'competition')) {
    const roleName: Role = e.role ?? 'contestant';
    let roleDir = compDir.children!.get(roleName);
    if (!roleDir) {
      roleDir = makeDir(roleName);
      compDir.children!.set(roleName, roleDir);
    }
    roleDir.children!.set(`${e.id}.md`, makeFile(`${e.id}.md`, formatEntryMd(e, ui, lang)));
  }
  root.children!.set('competitions', compDir);

  // projects/
  const projDir = makeDir('projects');
  for (const e of entries.filter((x) => x.kind === 'project' && x.featured)) {
    projDir.children!.set(`${e.id}.md`, makeFile(`${e.id}.md`, formatEntryMd(e, ui, lang)));
  }
  root.children!.set('projects', projDir);

  // skills.md
  const skillsContent = [
    `# ${ui.sections.skills}`,
    `${ui.labels.skillGroups.languages}: ${identity.skills.languages.join(', ')}`,
    `${ui.labels.skillGroups.mobileAndBackend}: ${identity.skills.mobileAndBackend.join(', ')}`,
    `${ui.labels.skillGroups.tools}: ${identity.skills.tools.join(', ')}`,
    `${ui.labels.skillGroups.systems}: ${identity.skills.systems.join(', ')}`,
    `${ui.labels.skillGroups.familiar}: ${identity.skills.familiar.join(', ')}`,
  ].join('\n');
  root.children!.set('skills.md', makeFile('skills.md', skillsContent));

  // interests.md
  const interestsContent = [`# ${ui.sections.interests}`, ...identity.interests[lang].map((i) => `- ${i}`)].join('\n');
  root.children!.set('interests.md', makeFile('interests.md', interestsContent));

  // contact.txt
  const contactContent = [
    `${identity.name} (${identity.nameAr})`,
    `${ui.labels.locationLabel}: ${identity.location[lang]}`,
    `${ui.labels.emailLabel}: ${identity.email}`,
    `${ui.labels.phoneLabel}: ${phoneDecoded}`,
    `GitHub: ${identity.github}`,
    `LinkedIn: ${identity.linkedin}`,
  ].join('\n');
  root.children!.set('contact.txt', makeFile('contact.txt', contactContent));

  // certs/
  const certsDir = makeDir('certs');
  for (const e of entries) {
    for (const url of e.resolvedEvidence) {
      const fileName = url.replace(/^\/certs\//, '');
      if (!certsDir.children!.has(fileName)) {
        certsDir.children!.set(
          fileName,
          makeFile(fileName, `${e.text.title}\nFile: ${url}\nRun: open ${fileName}`, url)
        );
      }
    }
  }
  root.children!.set('certs', certsDir);

  // puzzles/
  const puzzlesDir = makeDir('puzzles');
  for (const p of puzzles) {
    const loc = p[lang];
    const pName = `puzzle-${p.id}.md`;
    puzzlesDir.children!.set(
      pName,
      makeFile(pName, `# ${loc.title} (source: ${p.source})\n\n${loc.statement}\n\nRun: solve ${p.id}`)
    );
  }
  root.children!.set('puzzles', puzzlesDir);

  // .secrets/
  const secretsDir = makeDir('.secrets', true);
  secretsDir.children!.set('.man-man', makeFile('.man-man', ui.shell.easterEggs.manMan, undefined, true));
  secretsDir.children!.set(
    '.coach-note',
    makeFile(
      '.coach-note',
      lang === 'fr'
        ? 'Note secrète : essayez `solve 1`, `solve 2`, `solve 3`, `neofetch`, `git log --career`, et `geo`.'
        : 'Secret note: try `solve 1`, `solve 2`, `solve 3`, `neofetch`, `git log --career`, and `geo`.',
      undefined,
      true
    )
  );
  root.children!.set('.secrets', secretsDir);

  return root;
}

export function normalizePath(cwd: string, target: string): string[] {
  const base = target.startsWith('~') || target.startsWith('/')
    ? []
    : cwd === '~'
      ? []
      : cwd.replace(/^~\/?/, '').split('/').filter(Boolean);

  const raw = target.replace(/^~\/?/, '').replace(/^\/+/, '');
  const parts = raw.split('/').filter(Boolean);

  for (const part of parts) {
    if (part === '.') continue;
    if (part === '..') {
      base.pop();
    } else {
      base.push(part);
    }
  }
  return base;
}

export function resolveVfsPath(root: VfsNode, cwd: string, target = '.'): { node: VfsNode | null; pathStr: string } {
  if (target === '~' || target === '/') {
    return { node: root, pathStr: '~' };
  }
  const segments = normalizePath(cwd, target);
  let curr: VfsNode = root;
  for (const seg of segments) {
    if (curr.type !== 'dir' || !curr.children) {
      return { node: null, pathStr: `~/${segments.join('/')}` };
    }
    const next = curr.children.get(seg);
    if (!next) {
      return { node: null, pathStr: `~/${segments.join('/')}` };
    }
    curr = next;
  }
  const pathStr = segments.length === 0 ? '~' : `~/${segments.join('/')}`;
  return { node: curr, pathStr };
}

export function listDir(node: VfsNode, showHidden: boolean): VfsNode[] {
  if (node.type !== 'dir' || !node.children) return [];
  return Array.from(node.children.values())
    .filter((child) => showHidden || !child.hidden)
    .sort((a, b) => {
      if (a.type !== b.type) return a.type === 'dir' ? -1 : 1;
      return a.name.localeCompare(b.name);
    });
}

export function renderTree(node: VfsNode, prefix = '', showHidden = false): string[] {
  const children = listDir(node, showHidden);
  const lines: string[] = [];
  children.forEach((child, idx) => {
    const isLast = idx === children.length - 1;
    const branch = isLast ? '└── ' : '├── ';
    const label = child.type === 'dir' ? `${child.name}/` : child.name;
    lines.push(`${prefix}${branch}${label}`);
    if (child.type === 'dir') {
      const nextPrefix = prefix + (isLast ? '    ' : '│   ');
      lines.push(...renderTree(child, nextPrefix, showHidden));
    }
  });
  return lines;
}


=== src\shell\__tests__\shell.test.ts ===
import { describe, it, expect, vi } from 'vitest';
import { parseCommand, findNearestCommand } from '../parser';
import { buildVirtualFs, resolveVfsPath, listDir } from '../vfs';
import {
  createCommandRegistry,
  executeCommand,
  completeShellInput,
  type ShellContext,
} from '../commands';
import {
  getIdentity,
  getResolvedEntries,
  getUi,
  getPuzzles,
  computeHeroStats,
} from '../../lib/data';

function makeTestContext(lang: 'en' | 'fr' = 'en'): ShellContext {
  const ui = getUi(lang);
  const identity = getIdentity();
  const entries = getResolvedEntries(lang);
  const puzzles = getPuzzles();
  const stats = computeHeroStats();
  const phoneDecoded = '[phone removed]';
  const vfsRoot = buildVirtualFs({ lang, ui, identity, entries, puzzles, phoneDecoded });

  const discoveries = new Set<string>();

  return {
    lang,
    ui,
    identity,
    entries,
    puzzles,
    stats,
    neofetchArt: 'ART',
    phoneDecoded,
    vfsRoot,
    state: {
      cwd: '~',
      history: [],
      activePuzzleId: null,
      hintIndex: 0,
      discoveries,
    },
    actions: {
      closeShell: vi.fn(),
      clearOutput: vi.fn(),
      setTheme: vi.fn(),
      getTheme: () => 'paper',
      switchLang: vi.fn(),
      jumpToSection: vi.fn(),
      openUrl: vi.fn(),
      copyText: vi.fn(async () => true),
      openGeo: vi.fn(),
      recordDiscovery: (id) => discoveries.add(id),
    },
  };
}

describe('Shell parser, VFS, and commands', () => {
  it('parses quoted arguments and flags', () => {
    const p = parseCommand('competitions --role coach --year 2025');
    expect(p.cmd).toBe('competitions');
    expect(p.flags['role']).toBe('coach');
    expect(p.flags['year']).toBe('2025');
  });

  it('suggests nearest command on typo', () => {
    expect(findNearestCommand('proejcts', ['projects', 'competitions', 'skills'])).toBe('projects');
  });

  it('hides .secrets unless ls -a is used', async () => {
    const ctx = makeTestContext('en');
    const reg = createCommandRegistry();
    const { node } = resolveVfsPath(ctx.vfsRoot, '~', '.');
    expect(listDir(node!, false).some((n) => n.name === '.secrets')).toBe(false);
    expect(listDir(node!, true).some((n) => n.name === '.secrets')).toBe(true);

    await executeCommand('ls -a', reg, ctx);
    expect(ctx.state.discoveries.has('secrets')).toBe(true);
  });

  it('autocompletes commands and paths', () => {
    const ctx = makeTestContext('en');
    const reg = createCommandRegistry();
    expect(completeShellInput('comp', reg, ctx)).toContain('competitions');
    expect(completeShellInput('cat educ', reg, ctx)).toEqual(['education/']);
  });

  it('runs solve 1 -> hint -> answer 45 flow', async () => {
    const ctx = makeTestContext('en');
    const reg = createCommandRegistry();

    const s = await executeCommand('solve 1', reg, ctx);
    expect(s.lines[0]?.[0]?.text).toContain('Puzzle #1');

    const h1 = await executeCommand('hint', reg, ctx);
    expect(h1.lines[0]?.[0]?.text).toContain('Hint 1/3');

    const ans = await executeCommand('answer 45', reg, ctx);
    expect(ans.lines[0]?.[0]?.text).toContain('Correct');
    expect(ctx.state.discoveries.has('puzzle')).toBe(true);
  });

  it('triggers sudo and man man easter eggs', async () => {
    const ctx = makeTestContext('en');
    const reg = createCommandRegistry();

    const sudoRes = await executeCommand('sudo rm -rf /', reg, ctx);
    expect(sudoRes.lines[0]?.[0]?.text).toContain('Problem Selection Committee');
    expect(ctx.state.discoveries.has('sudo')).toBe(true);

    const manRes = await executeCommand('man man', reg, ctx);
    expect(manRes.lines[0]?.[0]?.text).toContain('MAN(1)');
    expect(ctx.state.discoveries.has('man-man')).toBe(true);
  });
});


=== src\styles\manpage.css ===
*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: calc(var(--header-h) + 20px);
  background-color: var(--bg);
  color: var(--ink);
  font-size: 16px;
  -webkit-text-size-adjust: 100%;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

body {
  margin: 0;
  min-height: 100dvh;
  background-color: var(--bg);
  background-image:
    linear-gradient(to right, var(--grid) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid) 1px, transparent 1px);
  background-size: 24px 24px;
  color: var(--ink);
  font-family: var(--font-serif);
  font-size: clamp(1.0625rem, 1.02rem + 0.2vw, 1.125rem);
  line-height: 1.65;
  padding-block-end: var(--statusbar-h);
}

.mono {
  font-family: var(--font-mono);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.skip-link {
  position: fixed;
  inset-block-start: -100px;
  inset-inline-start: 12px;
  z-index: 200;
  background: var(--accent);
  color: var(--accent-ink);
  font-family: var(--font-mono);
  font-size: 0.875rem;
  padding: 10px 14px;
  border-radius: var(--radius);
  text-decoration: none;
}

.skip-link:focus {
  inset-block-start: 12px;
}

:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

a {
  color: var(--accent);
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
}

a:hover {
  text-decoration-thickness: 2px;
}

/* Top chrome bar */
.top-bar {
  position: sticky;
  inset-block-start: 0;
  z-index: 60;
  height: var(--header-h);
  background: var(--bg);
  border-block-end: 1px solid var(--line);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-inline: clamp(12px, 3vw, 28px);
  font-family: var(--font-mono);
  font-size: 0.8125rem;
}

.top-bar-left {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.man-id {
  font-weight: 600;
  color: var(--ink);
  white-space: nowrap;
}

.man-center-label {
  color: var(--muted);
  letter-spacing: 0.08em;
  display: none;
}

@media (min-width: 760px) {
  .man-center-label {
    display: inline;
  }
}

.top-bar-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.chrome-btn,
.chrome-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  min-width: 44px;
  padding-inline: 10px;
  background: var(--surface);
  color: var(--ink);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  line-height: 1;
  text-decoration: none;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color var(--dur-fast) var(--ease), color var(--dur-fast) var(--ease);
}

.chrome-btn:hover,
.chrome-link:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.chrome-btn[aria-pressed='true'] {
  background: var(--accent);
  color: var(--accent-ink);
  border-color: var(--accent);
}

.palette-trigger {
  display: none;
  color: var(--muted);
}

@media (min-width: 760px) {
  .palette-trigger {
    display: inline-flex;
  }
}

/* Main man-page grid */
.man-shell-layout {
  max-width: 1180px;
  margin-inline: auto;
  display: grid;
  grid-template-columns: 1fr;
  gap: 0;
}

@media (min-width: 960px) {
  .man-shell-layout {
    grid-template-columns: 180px 1fr;
    padding-inline: 24px;
    gap: 24px;
  }
}

/* Sticky TOC */
.toc-rail {
  border-block-end: 1px solid var(--line);
  background: var(--bg);
  position: sticky;
  inset-block-start: var(--header-h);
  z-index: 40;
  overflow-x: auto;
  scrollbar-width: none;
}

.toc-rail::-webkit-scrollbar {
  display: none;
}

.toc-title {
  display: none;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  color: var(--muted);
  margin: 0 0 10px 0;
}

.toc-list {
  list-style: none;
  margin: 0;
  padding: 6px 12px;
  display: flex;
  flex-direction: row;
  gap: 4px;
}

.toc-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding-inline: 8px;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.04em;
  color: var(--muted);
  text-decoration: none;
  border-radius: var(--radius);
  white-space: nowrap;
}

.toc-link:hover,
.toc-link[aria-current='true'] {
  color: var(--accent);
}

@media (min-width: 960px) {
  .toc-rail {
    border-block-end: 0;
    background: transparent;
    align-self: start;
    inset-block-start: calc(var(--header-h) + 24px);
    padding-block: 24px;
    overflow-x: visible;
  }

  .toc-title {
    display: block;
  }

  .toc-list {
    flex-direction: column;
    padding: 0;
    gap: 2px;
    border-inline-start: 1px solid var(--line);
    padding-inline-start: 10px;
  }

  .toc-link {
    min-height: 36px;
    padding-inline: 6px;
  }
}

/* Man page document with gutter */
.man-doc {
  padding-block: 24px 64px;
  padding-inline: clamp(12px, 3vw, 24px);
  min-width: 0;
}

.man-section {
  display: grid;
  grid-template-columns: 34px 1fr;
  gap: 12px;
  padding-block: 18px;
  border-block-end: 1px dashed var(--line);
}

.man-section:last-of-type {
  border-block-end: 0;
}

@media (min-width: 640px) {
  .man-section {
    grid-template-columns: 44px 1fr;
    gap: 18px;
  }
}

.gutter-col {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--muted);
  text-align: end;
  user-select: none;
  padding-block-start: 4px;
  border-inline-end: 1px solid var(--line);
  padding-inline-end: 8px;
  opacity: 0.75;
}

.section-body {
  min-width: 0;
}

.section-heading {
  font-family: var(--font-mono);
  font-size: 0.9375rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ink);
  margin: 0 0 14px 0;
  display: flex;
  align-items: center;
  gap: 10px;
}

.section-heading::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--line);
}

/* Hero / NAME */
.hero-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  align-items: start;
}

@media (min-width: 800px) {
  .hero-grid {
    grid-template-columns: 1.25fr 1fr;
  }
}

.hero-h1 {
  font-family: var(--font-mono);
  font-size: clamp(1.25rem, 1.05rem + 0.9vw, 1.75rem);
  line-height: 1.3;
  margin: 0 0 8px 0;
  font-weight: 700;
}

.hero-ar {
  font-size: 0.95rem;
  color: var(--muted);
  margin: 0 0 12px 0;
}

.hero-subtitle {
  margin: 0 0 16px 0;
  color: var(--ink);
}

.stats-strip {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  margin-block-start: 12px;
}

@media (min-width: 540px) {
  .stats-strip {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.stat-card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 10px;
}

.stat-num {
  display: block;
  font-family: var(--font-mono);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--accent);
  line-height: 1.2;
}

.stat-label {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--muted);
  margin-block-start: 4px;
  line-height: 1.3;
}

/* Geometry frame */
.geo-box {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 10px;
}

.geo-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--muted);
  margin-block-end: 6px;
}

.geo-canvas-wrap {
  width: 100%;
  aspect-ratio: 4 / 3;
  background: var(--bg);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
  position: relative;
}

.geo-readout {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--ink);
  margin-block-start: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.geo-reset-btn {
  background: transparent;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  min-height: 32px;
  padding-inline: 8px;
  cursor: pointer;
}

.geo-reset-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

/* SYNOPSIS */
.synopsis-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  font-family: var(--font-mono);
  font-size: 0.875rem;
}

.synopsis-cmd {
  font-weight: 700;
  color: var(--ink);
  margin-inline-end: 4px;
}

.flag-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding-inline: 12px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  color: var(--ink);
  text-decoration: none;
}

.flag-link:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.flag-link.primary {
  background: var(--accent);
  color: var(--accent-ink);
  border-color: var(--accent);
}

.flag-link.primary:hover {
  opacity: 0.92;
  color: var(--accent-ink);
}

/* Entries & cards */
.entry-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.entry-item {
  border-inline-start: 2px solid var(--line);
  padding-inline-start: 14px;
}

.entry-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;
}

.entry-title {
  font-family: var(--font-mono);
  font-size: 0.95rem;
  font-weight: 600;
  margin: 0;
  color: var(--ink);
}

.entry-meta {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--muted);
}

.entry-org {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  color: var(--accent);
  margin: 2px 0 6px 0;
}

.entry-summary {
  margin: 0 0 8px 0;
}

.entry-bullets {
  margin: 6px 0 0 0;
  padding-inline-start: 18px;
}

.entry-bullets li {
  margin-block-end: 4px;
}

/* Badges & tags */
.badge {
  display: inline-flex;
  align-items: center;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  padding: 1px 6px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  color: var(--muted);
  background: var(--surface);
  vertical-align: middle;
}

.badge-role {
  color: var(--accent);
  border-color: var(--accent);
  background: transparent;
}

.badge-highlight {
  color: var(--accent);
  border-color: var(--accent);
  font-weight: 600;
}

.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-block-start: 8px;
}

.tech-tag {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  padding: 2px 7px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  color: var(--muted);
}

/* Competition Ledger */
.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-block-end: 14px;
}

.filter-pill {
  min-height: 44px;
  padding-inline: 10px;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  background: var(--surface);
  color: var(--ink);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  cursor: pointer;
}

.filter-pill[aria-pressed='true'] {
  background: var(--accent);
  color: var(--accent-ink);
  border-color: var(--accent);
}

.ledger-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9375rem;
}

.ledger-row {
  border-block-end: 1px solid var(--line);
  display: grid;
  grid-template-columns: 1fr;
  gap: 6px;
  padding-block: 10px;
}

@media (min-width: 700px) {
  .ledger-row {
    grid-template-columns: 110px 1fr auto;
    align-items: baseline;
    gap: 14px;
  }
}

.ledger-row[hidden] {
  display: none;
}

.ledger-date {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--muted);
}

.ledger-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 0.78rem;
}

/* Subgroups in Projects / Skills */
.subgroup-title {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--muted);
  margin: 22px 0 10px 0;
}

.repo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 8px;
}

.repo-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 12px;
  min-height: 44px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  text-decoration: none;
  color: var(--ink);
}

.repo-card:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.skills-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}

@media (min-width: 640px) {
  .skills-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.skill-group {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 12px;
}

.skill-group-title {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--accent);
  margin: 0 0 8px 0;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

/* Author / Contact */
.contact-grid {
  display: grid;
  gap: 10px;
  font-family: var(--font-mono);
  font-size: 0.875rem;
}

.contact-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.inline-action-btn {
  min-height: 44px;
  padding-inline: 10px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  color: var(--ink);
  font-family: var(--font-mono);
  font-size: 0.78rem;
  cursor: pointer;
}

.inline-action-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

/* Status bar */
.status-bar {
  position: fixed;
  inset-block-end: 0;
  inset-inline: 0;
  z-index: 70;
  height: var(--statusbar-h);
  background: var(--surface);
  border-block-start: 1px solid var(--line);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-inline: clamp(12px, 3vw, 24px);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--muted);
}

.status-mode {
  color: var(--accent);
  font-weight: 700;
}

.status-right {
  display: flex;
  align-items: center;
  gap: 14px;
}

.status-hide-sm {
  display: none;
}

@media (min-width: 600px) {
  .status-hide-sm {
    display: inline;
  }
}

/* Career git timeline in GUI */
.timeline-details {
  margin-block-start: 18px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  padding: 10px 14px;
}

.timeline-details summary {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  cursor: pointer;
  color: var(--accent);
  min-height: 36px;
  display: flex;
  align-items: center;
}

.git-graph-pre {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  line-height: 1.5;
  overflow-x: auto;
  margin: 10px 0 0 0;
  color: var(--ink);
}


=== src\styles\print.css ===
@media print {
  .top-bar,
  .toc-rail,
  .status-bar,
  .filter-bar,
  .inline-action-btn,
  .geo-reset-btn,
  #cli-drawer,
  #cmd-palette,
  #geo-modal {
    display: none !important;
  }

  body {
    background: #ffffff !important;
    background-image: none !important;
    color: #000000 !important;
    padding: 0 !important;
    font-size: 10.5pt;
    line-height: 1.45;
  }

  .man-shell-layout {
    display: block !important;
    max-width: 100% !important;
    padding: 0 !important;
  }

  .man-section {
    grid-template-columns: 1fr !important;
    border-block-end: 1px solid #cccccc !important;
    page-break-inside: avoid;
    padding-block: 10px !important;
  }

  .gutter-col {
    display: none !important;
  }

  a {
    color: #000000 !important;
    text-decoration: none !important;
  }
}


=== src\styles\shell.css ===
.cli-drawer {
  position: fixed;
  inset-inline: 0;
  inset-block-end: var(--statusbar-h);
  height: 68dvh;
  z-index: 80;
  background: var(--bg);
  border-block-start: 1px solid var(--line);
  display: flex;
  flex-direction: column;
  font-family: var(--font-mono);
  font-size: 0.875rem;
  line-height: 1.5;
  transform: translateY(100%);
  transition: transform var(--dur-shell) var(--ease);
}

.cli-drawer[data-open='true'] {
  transform: translateY(0);
}

.cli-drawer[hidden] {
  display: none;
}

@media (min-width: 760px) {
  .cli-drawer {
    inset-block-start: var(--header-h);
    inset-block-end: auto;
    height: 60vh;
    border-block-start: 0;
    border-block-end: 1px solid var(--line);
    transform: translateY(-100%);
  }

  .cli-drawer[data-open='true'] {
    transform: translateY(0);
  }
}

.cli-log {
  flex: 1;
  overflow-y: auto;
  padding: 14px clamp(12px, 3vw, 24px);
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.cli-line {
  white-space: pre-wrap;
  word-break: break-word;
}

.cli-tok-normal { color: var(--ink); }
.cli-tok-cmd { color: var(--term-cmd); }
.cli-tok-ok { color: var(--term-ok); }
.cli-tok-warn { color: var(--term-warn); }
.cli-tok-err { color: var(--term-err); }
.cli-tok-muted { color: var(--muted); }

.cli-token-btn {
  background: transparent;
  border: 0;
  padding: 0;
  font: inherit;
  color: var(--term-cmd);
  text-decoration: underline;
  text-underline-offset: 2px;
  cursor: pointer;
}

.cli-token-link {
  color: var(--term-cmd);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.cli-input-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px clamp(12px, 3vw, 24px);
  border-block-start: 1px solid var(--line);
  background: var(--surface);
}

.cli-prompt {
  color: var(--accent);
  font-weight: 600;
  white-space: nowrap;
}

.cli-input {
  flex: 1;
  min-width: 0;
  min-height: 44px;
  background: transparent;
  border: 0;
  color: var(--ink);
  font-family: var(--font-mono);
  font-size: 0.9375rem;
  outline: none;
}

.cli-pills {
  display: flex;
  align-items: center;
  gap: 6px;
  overflow-x: auto;
  padding: 6px clamp(12px, 3vw, 24px);
  border-block-start: 1px solid var(--line);
  background: var(--bg);
  scrollbar-width: none;
}

.cli-pills::-webkit-scrollbar {
  display: none;
}

.cli-pill {
  min-height: 44px;
  padding-inline: 10px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  color: var(--ink);
  font-family: var(--font-mono);
  font-size: 0.78rem;
  white-space: nowrap;
  cursor: pointer;
}

.cli-pill:hover {
  border-color: var(--accent);
  color: var(--accent);
}

/* Command Palette */
.palette-backdrop {
  position: fixed;
  inset: 0;
  z-index: 120;
  background: rgba(11, 16, 24, 0.45);
  display: grid;
  place-items: start center;
  padding-block-start: 14vh;
  padding-inline: 16px;
}

.palette-backdrop[hidden] {
  display: none;
}

.palette-box {
  width: min(560px, 100%);
  background: var(--bg);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  font-family: var(--font-mono);
  overflow: hidden;
}

.palette-input {
  width: 100%;
  min-height: 48px;
  padding-inline: 14px;
  border: 0;
  border-block-end: 1px solid var(--line);
  background: var(--surface);
  color: var(--ink);
  font-family: var(--font-mono);
  font-size: 0.9375rem;
  outline: none;
}

.palette-results {
  max-height: 320px;
  overflow-y: auto;
  list-style: none;
  margin: 0;
  padding: 6px;
}

.palette-item {
  width: 100%;
  min-height: 44px;
  padding: 8px 10px;
  background: transparent;
  border: 0;
  border-radius: var(--radius);
  color: var(--ink);
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  text-align: start;
  cursor: pointer;
}

.palette-item:hover,
.palette-item[aria-selected='true'] {
  background: var(--surface);
  color: var(--accent);
}

.palette-item-meta {
  color: var(--muted);
  font-size: 0.72rem;
}

/* Fullscreen Geometry Modal */
.geo-modal {
  position: fixed;
  inset: 0;
  z-index: 110;
  background: var(--bg);
  display: flex;
  flex-direction: column;
  padding: 16px clamp(12px, 3vw, 24px);
  font-family: var(--font-mono);
}

.geo-modal[hidden] {
  display: none;
}

.geo-modal-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-block-end: 12px;
}

.geo-modal-stage {
  flex: 1;
  min-height: 0;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  display: grid;
  place-items: center;
  padding: 12px;
}

.geo-modal-stage svg {
  width: 100%;
  height: 100%;
  max-height: 76vh;
}


=== src\styles\tokens.css ===
:root,
[data-theme='paper'] {
  --bg: #F4F2EC;
  --surface: #ECE9E1;
  --ink: #16181C;
  --muted: #5B606A;
  --line: #CFCABD;
  --accent: #0B6E55;
  --accent-ink: #F4F2EC;
  --grid: rgba(22, 24, 28, 0.06);

  /* Terminal & status tokens (WCAG AA on paper) */
  --term-cmd: #0B6E55;
  --term-path: #16181C;
  --term-ok: #0E6B47;
  --term-warn: #8A5300;
  --term-err: #A12622;
}

[data-theme='ink'] {
  --bg: #0B1018;
  --surface: #121925;
  --ink: #E7EAF0;
  --muted: #8B93A3;
  --line: #243044;
  --accent: #F2B33D;
  --accent-ink: #0B1018;
  --grid: rgba(231, 234, 240, 0.07);

  /* Terminal & status tokens (WCAG AA on blueprint ink) */
  --term-cmd: #F2B33D;
  --term-path: #E7EAF0;
  --term-ok: #4ADE80;
  --term-warn: #F2B33D;
  --term-err: #F87171;
}

:root {
  --font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  --font-serif: 'Newsreader Variable', 'Newsreader', Georgia, 'Times New Roman', serif;
  --radius: 2px;
  --ease: cubic-bezier(0.2, 0.8, 0.2, 1);
  --dur-fast: 140ms;
  --dur-shell: 180ms;
  --header-h: 52px;
  --statusbar-h: 34px;
}


=== test-results\.last-run.json ===
{
  "status": "passed",
  "failedTests": []
}

=== tests\e2e\smoke.spec.ts ===
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
import path from 'node:path';

test.describe('No-JS rendering', () => {
  test.use({ javaScriptEnabled: false });

  test('loads /en/ and /fr/ with JS disabled and hides plain-text phone', async ({ page }) => {
    for (const lang of ['en', 'fr']) {
      const res = await page.goto(`/${lang}/`);
      expect(res?.status()).toBe(200);
      await expect(page.locator('h1')).toBeVisible();
      const html = await page.content();
      expect(html).not.toContain('[phone removed]');
      expect(html).not.toContain('[phone removed]');
      expect(html.toLowerCase()).not.toContain('gcpc');
    }
  });
});

test.describe('Interactive GUI, Shell, i18n, Theme, CV, and Accessibility', () => {
  test('EN/FR toggle preserves hash and shell mode', async ({ page }) => {
    await page.goto('/en/#/projects');
    await page.keyboard.press('~');
    await expect(page.locator('#cli-drawer')).toBeVisible();

    await page.click('#lang-toggle');
    await page.waitForURL('**/fr/#/projects');
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    await expect(page.locator('#cli-drawer')).toBeVisible();
  });

  test('~ opens shell, ls runs, Tab completes, solve 1 -> hint -> answer 45 succeeds', async ({ page }) => {
    await page.goto('/en/');
    await page.keyboard.press('~');
    const input = page.locator('#cli-input');
    await expect(input).toBeVisible();

    await input.fill('ls');
    await input.press('Enter');
    await expect(page.locator('.cli-log')).toContainText('about.md');

    await input.fill('comp');
    await input.press('Tab');
    await expect(input).toHaveValue('competitions');

    await input.fill('solve 1');
    await input.press('Enter');
    await expect(page.locator('.cli-log')).toContainText('Puzzle #1');

    await input.fill('hint');
    await input.press('Enter');
    await expect(page.locator('.cli-log')).toContainText('Hint 1/3');

    await input.fill('answer 45');
    await input.press('Enter');
    await expect(page.locator('.cli-log')).toContainText('Correct!');
  });

  test('GUI/CLI toggle and theme persist across reload', async ({ page }) => {
    await page.goto('/en/');
    await page.click('#mode-toggle');
    await expect(page.locator('#cli-drawer')).toBeVisible();
    await page.click('#mode-toggle');
    await expect(page.locator('#cli-drawer')).toBeHidden();

    await page.click('#theme-toggle');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'ink');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'ink');
  });

  test('CV links return valid PDFs', async ({ request }) => {
    for (const lang of ['en', 'fr']) {
      const res = await request.get(`/Mohamed_Boukra_CV_${lang}.pdf`);
      expect(res.status()).toBe(200);
      const body = await res.body();
      expect(body.subarray(0, 4).toString()).toBe('%PDF');
    }
  });

  test('passes axe accessibility audit on /en/ and /fr/ with zero serious/critical violations', async ({ page }) => {
    for (const lang of ['en', 'fr']) {
      await page.goto(`/${lang}/`);
      const results = await new AxeBuilder({ page }).analyze();
      const serious = results.violations.filter(
        (v) => v.impact === 'serious' || v.impact === 'critical'
      );
      expect(serious, `Axe violations on /${lang}/`).toEqual([]);
    }
  });

  test('captures 390px and 1440px screenshots in paper and ink themes', async ({ page }) => {
    const outDir = path.resolve(process.cwd(), 'docs/screenshots');
    fs.mkdirSync(outDir, { recursive: true });

    for (const vp of [
      { name: 'mobile-390', width: 390, height: 844 },
      { name: 'desktop-1440', width: 1440, height: 900 },
    ]) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/en/');
      await page.waitForTimeout(200);
      await page.screenshot({ path: path.join(outDir, `${vp.name}-paper.png`) });

      await page.click('#theme-toggle');
      await page.waitForTimeout(100);
      await page.screenshot({ path: path.join(outDir, `${vp.name}-ink.png`) });

      // Reset to paper
      await page.click('#theme-toggle');
    }
  });
});


=== tsconfig.json ===
{
  "extends": "astro/tsconfigs/strict",
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "exactOptionalPropertyTypes": false,
    "resolveJsonModule": true,
    "types": ["node"],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": [".astro/types.d.ts", "src/**/*", "scripts/**/*", "tests/**/*"],
  "exclude": ["dist", "node_modules"]
}


=== vitest.config.ts ===
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['src/**/*.test.ts', 'tests/unit/**/*.test.ts'],
    environment: 'node',
  },
  resolve: {
    alias: {
      '@': new URL('./src', import.meta.url).pathname,
    },
  },
});

