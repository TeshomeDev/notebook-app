## Folder Structure

```bash
notebook-app
├── docs
│   └── ARCHITECTURE.md
├── src
│   ├── assets
│   │
│   ├── design-system
│   │   ├── components
│   │   ├── layout
│   │   ├── tokens
│   │   ├── base.css
│   │   └── index.css
│   ├── domain
│   ├── events
│   ├── features
│   ├── services
│   ├── side-effects
│   ├── state
│   ├── ui
│   ├── use-cases
│   ├── utilities
│   └── app.js
├── tests
├── README.md
├── index.html
├── package-lock.json
├── package.json
└── vitest.config.js
```

## Modules

| Folder          | Responsibility                                        |
| --------------- | ----------------------------------------------------- |
| `state/`        | Centeralized state, single source of truth            |
| `domain/`       | Pure business rules - doesn't depend on other modules |
| `use-cases/`    | Orchestrate domain and state for user actions         |
| `services/`     | External boundaries (storage and APIs)                |
| `side-effects/` | React to state changes (auto-save, timers)            |
| `ui/`           | Render state                                          |
| `events/`       | Attach event listeners, wire DOM events to use cases  |

## Communication

- UI **never** mutates states directly - calls use cases
- Use cases **never** touch states directly - go through a single mutation gateway
- Services **never** know about UI - only expose an API
- Domain **never** imports - pure logic
- Side effects **subscribe** to state changes - don't get called
- UI too **subscribe** to state changes - don't know about how it changed

## Why this architecture

- **Testable** - each module can be tested in isolation
- **Framework-agnostic** - UI can be swapped without touching logic
- **Storage-agnostic**
- **Predictable** - one direction data flow
