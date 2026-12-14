

# Hidda

[![Tests](https://github.com/teshomedev/notebook-app/actions/workflows/test.yml/badge.svg)](https://github.com/teshomedev/notebook-app/actions)

A teacher productivity app built with vanilla JavaScript - no frameworks, no dependencies.

Hidda will ultimately give teachers a single, fast, organized workspace for thier daily tasks.

**Live Demo:**  [Notebook app](https://teshomedev.github.io/notebook-app/)

The goal of this project is:
- to learn the architectural patterns that modern frameworks and libraries hide.
- to develop engineering judgement, trade-offs and execution workflow.
- to build a real product for real teachers.

<p align="center">
  <img src="./src/assets/images/Hidda-desktop-v1.png" width="600">
  <img src="./src/assets/images/Hidda-mobile-v1.png" width="250">
</p>

## Features

### Implemented
- **Multi-feature shell** - Home dashboard, feature routing and collapsible sidebar
- **Notes** - create, edit, delete and persist across reloads
- **Mobile-first layout** - master-detail on mobile, two columns on desktop
- **Auto-save** - debounced persistence to localStorage
- **Editor state machine** - welcome, no selection and editing states
- **Accessible** - semantic HTML, ARIA labels and keyboard navigation
- **Placeholders** - for `Attendance`, `Timetable`, `Grades` and `Students`

### In progress
- Search
- Rich text toolbar

## Testing
**Unit tests** - 70+ tests for domain, state, use cases ans side effects
**Integration tests** - 6 tests for note workflows
**E2E tests** - 3 playwright tests for real browser user actions

```bash
npm test                   # unit and integration
npx playwright test        # e2e (real chromium)
```

## CI/CD
Every push runs:

1. Unit + Integration tests (vitest)
2. E2E tests (playwright + chromium)
3. Deployment (GitHub Pages)

See [.github/workflows/test.yml](./.github/workflows/test.yml)

## Architecture
Hidda uses a **feature-based architecture**. The app shell handles global concerns (routing, layout, icons), while each feature is a self-contained module.

## Structure
```bash
scr/
├── app.js # Launches the shell and router
├── state/ # Single source of truth (global state)
├── domain/ # Pure business logic (reducers, rules)
├── use-cases/ # State commands
├── ui/ # Shared UI (routers, icons, helpers) - to be finished(not organized well)
├── design-systems/ # Tokens, shared components, features CSS
└── features/
      ├── notes/ # Notes feature (facade, events, UI)
      ├── home/ # Dashboard
      ├── attendance/ # placeholder
      ├── timetable/ # placeholder
      ├── grades/ # placeholder
      └── students/ # placeholder
```

### Core patterns
- **Facade pattern** - Features expose `mountFeature()`, `unmountFeature()` to the router.
- **Unidirectional data flow** - State drives the UI. Actions → Use-cases → Reducers → Subscribers.
- **State machine** - UI modes (editor states) are drived from state not stored as flags.
- **Cleanup contract** - Every subscription and listener is removed on  unmount.
- **Declarative state** - UI responds to `data-*` attributes, some implementations are still imperative which need to be moved into declarative state.

## Tech
HTML • CSS3 • Vanilla JavaScript(ES6+) •  localStorage • vitest • playwright

## Roadmap

### Architecture
- [x] Single gatetway mutation (state dispatch)
- [x] Subscription model (state → UI)
- [x] Decoupled modules
- [x] Accessibility
- [x] Unit + integration + E2E tests
- [x] CI/CD pipeline
- [x] Feature-based architecture
- [x] Feature routing
- [x] State machine for editor
- [ ] Centralized overlay manager

### Features
- [x] Notes (create, edit, delete and persist)
- [ ] Search
- [ ] Filter
- [ ] Undo
- [ ] Rich text toolbar
- [ ] Attendance
- [ ] Timetable
- [ ] Grades
- [ ] Students

## What I learned
- Three categories of data in a software system - *constant*, *state* and *derived*
- Boundaries between modules
- Single responsibility of components and modules
- State ownership - no state mutations outside state module
- Folder organization - separating source codes, documentation and dependencies
- How to make a web accessible to all
- Working with vitest and node to add unit and integration tests
- Automated workflow tests
- E2E tests using playwright
- State Machine pattern (finite, mutually exclusive states)
- Facade pattern (hiding feature complexity behind a single interface)
- Cleanup contract (unmounting features without leaking memory)
- Strangler Fig migration (replacing an old feature piece-by-piece to a new one)
- Debugging by tracing the chain (not guessing)


## Who can use it
- Being built for **teachers** but anyone who wants to take notes can use the Note feature now.

## How to run
**Option 1: Live demo**
\
Live Demo:  [Hidda app](https://teshomedev.github.io/notebook-app/)
\
\
**Option 2: Locally**
```bash
git clone https://github.com/teshomedev/notebook-app.git

cd notebook-app

npx serve .
```

Run tests:
```bash
npm install
npm test
```
## My Goal
 To become a software engineer by understanding the engineering principles behind modern frameworks and tools instead of relying on their abstractions.

&ensp;
&ensp;

 ### Contact
 [LinkedIn](http://www.linkedin.com/in/teshome-bekele-833a412aa)
\
\
[Email](mailto:teshomebf@gmail.com)


