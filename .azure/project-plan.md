# Portfolio ALAMA BALLONDONA SHALOM

**Status**: Approved
**Created**: 2026-12-12
**Mode**: Interactive

## 1. Project Overview

| Key | Value |
| --- | --- |
| App Type | Frontend only |
| User | Recruteurs, collaborateurs et personnes intéressées |
| Primary Goal | Présenter le profil, les compétences, les formations, les expériences et les projets d'ALAMA BALLONDONA SHALOM |
| Language | Français |
| Privacy | Aucun téléphone ni email public sans autorisation explicite |

## 2. Requirements

| Key | Value |
| --- | --- |
| Candidate | ALAMA BALLONDONA SHALOM |
| Role | Ingénieur de Travaux Informatiques en Génie Logiciel |
| Navigation | Nom, Accueil, À propos, Design, Application, Site web, Contact, Se connecter |
| Framework | Next.js with TypeScript |
| Data Stores | No datastore required |
| Authentication | No |

## 3. Architecture

| Key | Value |
| --- | --- |
| Architecture | Application Next.js statique côté client |
| Routing | Une page unique avec sections ancrées |
| Rendering | App Router avec composants React |
| Assets | SVG/iconographie légère, aucune image CV sensible publiée par défaut |
| Integrations | Aucun service externe requis |

## 4. Data Model

| Key | Value |
| --- | --- |
| Content | Données locales TypeScript pour le profil, les compétences, les formations, les expériences et les projets |
| Storage | Aucun stockage persistant |
| Contact | Formulaire de démonstration non connecté; coordonnées masquées |

## 5. API

| Key | Value |
| --- | --- |
| API | Aucun endpoint requis |
| Form Contact | Non connecté tant qu'un service de formulaire ou email n'est pas fourni |

## 6. Design System & UI

| Key | Value |
| --- | --- |
| **Component Library** | Fluent UI v9 |
| Palette | Bleu dominant inspiré du CV, complété par des fonds clairs et des accents pastel |
| Typography | Geist via les polices Next.js |
| Layout | Navigation fixe, héros asymétrique, cartes structurées, sections bien espacées |
| Responsive | Mobile, tablette et bureau |
| Accessibility | Contraste, navigation au clavier, libellés accessibles, éléments sémantiques |

## 7. Implementation

| Key | Value |
| --- | --- |
| Hero | Nom, titre professionnel, texte de présentation et appels à l'action |
| About | Parcours, approche du travail, centres d'intérêt et chiffres clés |
| Design | Galerie de disciplines de design et outils Photoshop, Illustrator, Figma, InDesign |
| Application | Compétences et projets applicatifs avec Next.js, React Native, JavaScript, Node.js, Python |
| Website | Sites web réalisés avec HTML/CSS, Laravel, PHP |
| Experience | MINEFOP, budget municipal jeunesse, Collège Intac Bependa, Centre de Santé Baleng Grace |
| Education | Ingénieur de travaux 2025-2026, DUT 2024-2025, Baccalauréat F8 2023-2024, Probatoire F8 2022-2023, BEPC 2019-2020 |
| Contact | Section finale sans données privées publiques |

## 8. Testing

| Key | Value |
| --- | --- |
| Build | Vérifier `npm run build` |
| Lint | Vérifier `npm run lint` |
| Responsive | Vérifier les largeurs mobile, tablette et bureau |
| Navigation | Vérifier tous les liens d'ancrage et le menu mobile |
| Privacy | Vérifier qu'aucune coordonnée sensible n'est affichée |

## 9. Deployment

| Key | Value |
| --- | --- |
| Target | Hébergement statique compatible Next.js |
| Environment | Variables d'environnement uniquement si un formulaire externe est ajouté |
| Security | Ne pas publier téléphone ou email sans confirmation |
