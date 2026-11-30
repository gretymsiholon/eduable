# EduAble

**Every child learns differently. Education should adapt to the learner, not the other way around.**

EduAble is an inclusive digital learning platform designed for students in Grades 1–9. It provides an adaptable learning experience that accommodates different learning preferences and accessibility needs.

The platform aims to make digital education more accessible, engaging, and enjoyable for every child.

## Project Overview

EduAble brings learning materials, interactive activities, quizzes, and progress tracking into one platform. Its accessibility features allow learners to customize the interface according to their individual needs.

EduAble is designed for all learners, including children who may benefit from additional accessibility support.

## Key Features

- **Learning Dashboard** – Provides an overview of learning activities, progress, and achievements.
- **Explore Subjects** – Browse learning subjects and grade levels from Grade 1 to Grade 9.
- **Learning Materials** – Access structured lessons and educational content.
- **Interactive Quizzes** – Complete assessments with immediate feedback and explanations.
- **Learning Progress** – Track quiz results, completed chapters, and learning activities.
- **Achievements and Gamification** – Encourage learning through XP, milestones, and achievements.
- **User Profile** – Customize profile information and avatar.
- **Learning Preferences** – Configure personal learning and application preferences.

## Accessibility Features

EduAble integrates accessibility options to support different learning needs:

- Adjustable text size.
- High contrast mode.
- Dyslexia-friendly text presentation.
- Adjustable line spacing.
- Focus mode.
- Reduced motion preferences.
- Text-to-speech support.
- Keyboard-friendly navigation and interface design.

The goal is to provide a more flexible learning environment without restricting the platform to a specific group of learners.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | React framework and application routing |
| React | User interface development |
| TypeScript | Type-safe development |
| Tailwind CSS | Styling and responsive layouts |
| Browser Local Storage | Local persistence for user preferences and learning data |

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/gretymsiholon/eduable.git
```

Navigate to the project directory:

```bash
cd eduable
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

## Project Structure

```text
eduable/
├── app/              # Application pages and routing
├── components/       # Reusable UI components
├── lib/              # Utility functions and application logic
├── public/           # Static assets
├── README.md
├── package.json
└── tsconfig.json
```

## Development Status

EduAble is currently under active development as a competition project.

The current implementation focuses on the frontend experience and uses browser local storage for selected user data and learning progress.

Backend integration, centralized data storage, and authentication are planned for future development.

## Future Development

- Supabase authentication and database integration.
- Cross-device learning progress synchronization.
- Expanded learning materials and interactive activities.
- Further accessibility improvements.
- Parent and teacher support features.

## License

This project is developed as part of a competition. All rights and licensing terms are subject to the competition requirements.
