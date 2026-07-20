# Project Rules

1. **Form Validation & State:** All form components must utilize strict TypeScript interfaces for state and validation payloads; untyped ny or loose JavaScript objects are strictly prohibited.
2. **Accessibility Compliance:** Every form input must have an explicitly associated <label> element and include dynamic ria-invalid and ria-describedby attributes linked directly to error states.
3. **Test-Driven Verification:** No UI feature branch is eligible for merge or review without corresponding verification covering success paths, validation error states, and asynchronous failure recovery.
