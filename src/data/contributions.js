// S&AI Open-Source Contributions Data
// S-AI-Projects repository: Web-Dev-For-Beginners

export const saiRepo = {
  name: "S&AI-Projects",
  repoName: "Web-Dev-For-Beginners",
  url: "https://github.com/S-AI-Projects/Web-Dev-For-Beginners",
  orgUrl: "https://github.com/S-AI-Projects",
  description: "Official S&AI open-source project repository for engineering contributions, curriculum labs, and accessible web systems."
};

export const pullRequests = [
  {
    taskId: "Task R59-T001",
    prNumber: 61,
    title: "Keyboard Support & Regression Test for Terrarium Plants",
    url: "https://github.com/S-AI-Projects/Web-Dev-For-Beginners/pull/61",
    branch: "student/e26b07f0785/R59-T001",
    category: "Accessibility & Testing",
    codeModifications: "Added skip-to-content link, tabindex='0', and role='button' with distinct alt text on all 14 plants in index.html; added closure-based keyboard handlers in script.js (Enter/Space to grab/drop, arrow keys to move 10px, Escape/blur cleanup, aria-pressed state); styled focus rings and active dashed outlines in style.css; built automated Playwright test suite (39 checks) in tests/course/r59-t001.mjs.",
    technicalRationale: "Terrarium plants previously required pointer/mouse dragging, completely blocking keyboard-only and assistive technology users. Implementing standardized keyboard event listeners, visible focus outlines, and ARIA attributes achieves WCAG 2.1 accessibility compliance."
  },
  {
    taskId: "Task R59-T002",
    prNumber: 62,
    title: "Dependency-Plan Validation & Deterministic Topological Ordering",
    url: "https://github.com/S-AI-Projects/Web-Dev-For-Beginners/pull/62",
    branch: "student/e26b07f0785/R59-T002",
    category: "Algorithms & Python",
    codeModifications: "Implemented an applied lab in 1-getting-started-lessons/3-accessibility/applied-labs/r59-t002/: wrote example.py featuring deterministic topological sorting, CircularDependencyError cycle detection, and MissingDependencyError validation; authored 8 comprehensive test cases in test_example.py.",
    technicalRationale: "Accessibility remediation workflows have strict prerequisites (e.g. semantic landmark hierarchy must be established before live regions). Graph validation and topological ordering ensure execution plans are acyclic and dependencies resolve deterministically."
  },
  {
    taskId: "Task R59-T003",
    prNumber: 63,
    title: "Empty & Error Fallback Display for Extension Starter",
    url: "https://github.com/S-AI-Projects/Web-Dev-For-Beginners/pull/63",
    branch: "student/e26b07f0785/R59-T003",
    category: "Browser Extension UI",
    codeModifications: "Added #empty-state guidance message and #image-fallback container in 5-browser-extension/start/dist/index.html; styled fallback badge in styles.css; added image error listener and restoreImage() recovery function in main.js; created automated Playwright test in tests/course/r59-t003.mjs.",
    technicalRationale: "Prevents confusing blank viewports and broken image icons when browser extension assets fail to load or data is empty, providing resilient user guidance and graceful recovery without uncaught JavaScript runtime errors."
  },
  {
    taskId: "Task R59-T004",
    prNumber: 64,
    title: "Repeat Initialization Check & 404 Not-Found View in Bank Project",
    url: "https://github.com/S-AI-Projects/Web-Dev-For-Beginners/pull/64",
    branch: "student/e26b07f0785/R59-T004",
    category: "SPA Architecture",
    codeModifications: "Implemented accessible 404 Not Found template #error-404 and fallback route handling in 7-bank-project/solution/app.js and index.html; added idempotent initialization safeguards preventing duplicate event listeners upon repeated route changes; verified via tests/course/r59-t004.mjs.",
    technicalRationale: "Single-page applications must cleanly handle invalid route states and prevent memory leaks or duplicate event handlers triggered by repeated component mounting cycles."
  },
  {
    taskId: "Task R59-T005",
    prNumber: 65,
    title: "Security-Scenario Rubric Checker with Offline Service Adapter",
    url: "https://github.com/S-AI-Projects/Web-Dev-For-Beginners/pull/65",
    branch: "student/e26b07f0785/R59-T005",
    category: "Security & Python",
    codeModifications: "Created applied lab in 2-js-basics/2-functions-methods/applied-labs/r59-t005/: built SecurityRubricChecker evaluation engine with mock offline service adapter in example.py; created automated test suite with 8 unit tests in test_example.py.",
    technicalRationale: "Enables automated verification of student code against security rubrics in offline or sandboxed continuous integration environments without external network dependencies."
  },
  {
    taskId: "Task R59-T006",
    prNumber: 66,
    title: "Typed Tool Dispatch & Schema Validation Refactor",
    url: "https://github.com/S-AI-Projects/Web-Dev-For-Beginners/pull/66",
    branch: "student/e26b07f0785/R59-T006",
    category: "Type Safety & Python",
    codeModifications: "Built a typed tool registry, parameter schema validator, and invocation dispatcher in 1-getting-started-lessons/1-intro-to-programming-languages/applied-labs/r59-t006/example.py; wrote 8 unit tests in test_example.py.",
    technicalRationale: "Replaces fragile untyped dynamic dispatch with structured type checking, schema enforcement, and clear diagnostic error boundaries for teaching core programming fundamentals."
  },
  {
    taskId: "Task R59-T007",
    prNumber: 67,
    title: "Tested Walkthrough for Space Game Scoring and Lives",
    url: "https://github.com/S-AI-Projects/Web-Dev-For-Beginners/pull/67",
    branch: "student/e26b07f0785/R59-T007",
    category: "Game Dev & Testing",
    codeModifications: "Added non-invasive lifecycle inspection hooks to 6-space-game/5-keeping-score/solution/app.js; authored step-by-step scoring walkthrough in README.md; created Playwright test suite in tests/course/r59-t007.mjs verifying score increments and lives decrements.",
    technicalRationale: "Exposes testable game loop state hooks so that scoring logic, player life deductions, and enemy collisions can be validated via reproducible automated regression tests."
  },
  {
    taskId: "Task R59-T008",
    prNumber: 68,
    title: "Keep Fixture Text as Text in Bank State Management",
    url: "https://github.com/S-AI-Projects/Web-Dev-For-Beginners/pull/68",
    branch: "student/e26b07f0785/R59-T008",
    category: "App Security & DOM",
    codeModifications: "Secured client-side state rendering in 7-bank-project/solution/app.js by replacing innerHTML assignments with safe textContent and explicit DOM element creation; created automated test suite tests/course/r59-t008.mjs.",
    technicalRationale: "Injecting unescaped transaction descriptions directly into innerHTML exposes applications to Cross-Site Scripting (XSS). Enforcing safe text node insertion protects user account data from injection attacks."
  },
  {
    taskId: "Task R59-T009",
    prNumber: 69,
    title: "Respect Motion & Focus Preferences in Space Game End Condition",
    url: "https://github.com/S-AI-Projects/Web-Dev-For-Beginners/pull/69",
    branch: "student/e26b07f0785/R59-T009",
    category: "Accessibility & Canvas",
    codeModifications: "Configured <canvas id='canvas'> with tabindex='0', role='application', and high-contrast focus styling in 6-space-game/6-end-condition/solution/index.html; added @media (prefers-reduced-motion: reduce) rules; refined Space key event handlers in app.js; added tests in tests/course/r59-t009.mjs.",
    technicalRationale: "HTML5 Canvas elements lack keyboard focus by default. Adding tabindex, accessible focus indicators, and respecting operating system reduced-motion preferences ensures accessibility for players with motor or vestibular sensitivities."
  },
  {
    taskId: "Task R59-T010",
    prNumber: 70,
    title: "Catch a Plausible UI Regression in Browser Extension",
    url: "https://github.com/S-AI-Projects/Web-Dev-For-Beginners/pull/70",
    branch: "student/e26b07f0785/R59-T010",
    category: "UI Regression Testing",
    codeModifications: "Constructed automated Playwright test tests/course/r59-t010.mjs verifying extension popup layout, positive bounding box, and natural image dimensions; tested against a mutated fixture to guarantee regressions are caught by test assertions; documented in README.md.",
    technicalRationale: "Visual UI regressions frequently bypass unit tests. Automated browser assertions verifying rendered bounding boxes and asset dimensions prevent broken extension popups from reaching end users."
  }
];
