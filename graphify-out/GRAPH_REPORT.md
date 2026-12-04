# Graph Report - 1bit.kr  (2026-12-05)

## Corpus Check
- 52 files · ~465,644 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: .css 6, (none) 5, .pptx 1)

## Summary
- 396 nodes · 581 edges · 29 communities (14 shown, 15 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 22 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0d2df5d7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Quiz
- viewer.test.cjs
- engine.test.cjs
- import_questions.py
- main.tsx
- contact.js
- motion.js
- viewer.js
- quiz.js
- _config.yml
- QuizAccount
- package.json
- compilerOptions
- compilerOptions
- .oxlintrc.json
- steps
- Quiz.tsx
- onebit.variants.d.ts
- tsconfig.json
- engine.d.ts
- Profile.tsx
- server.mjs

## God Nodes (most connected - your core abstractions)
1. `Quiz()` - 22 edges
2. `QuizAccount` - 18 edges
3. `compilerOptions` - 18 edges
4. `compilerOptions` - 15 edges
5. `QuizAccount` - 15 edges
6. `@astryxdesign/core` - 12 edges
7. `api()` - 10 edges
8. `keepDots()` - 10 edges
9. `react` - 9 edges
10. `createGameServer()` - 9 edges

## Surprising Connections (you probably didn't know these)
- `rows()` --indirect_call--> `keepDots()`  [INFERRED]
  app/src/pages/Profile.tsx → app/src/text.ts
- `submit()` --calls--> `api()`  [EXTRACTED]
  app/src/pages/Signup.tsx → app/src/quiz/account.ts
- `metrics` --calls--> `keepDots()`  [EXTRACTED]
  app/src/pages/Home.tsx → app/src/text.ts
- `Signup()` --calls--> `api()`  [EXTRACTED]
  app/src/pages/Signup.tsx → app/src/quiz/account.ts
- `App()` --calls--> `Shell()`  [EXTRACTED]
  app/src/main.tsx → app/src/Shell.tsx

## Import Cycles
- None detected.

## Communities (29 total, 15 thin omitted)

### Community 0 - "Quiz"
Cohesion: 0.17
Nodes (13): celebrate(), Quiz(), leaveReview(), next(), pick(), reset(), restore(), saveGoal() (+5 more)

### Community 1 - "viewer.test.cjs"
Cohesion: 0.06
Nodes (27): code, a, b, cachedGif, cachedLoaded, cachedPng, code, emptyReduced (+19 more)

### Community 2 - "engine.test.cjs"
Cohesion: 0.08
Nodes (22): before, full, other, s, answer(), claimGoal(), daily(), recoverNavigation() (+14 more)

### Community 4 - "main.tsx"
Cohesion: 0.07
Nodes (32): dependencies, @astryxdesign/core@^0.7.15, @astryxdesign/theme-neutral@^0.7.15, @heroicons/react@^2.2.0, react@^19.3.1, react-dom@^19.3.1, @stylexjs/stylex@^0.19.2, defaultThemeSlug (+24 more)

### Community 8 - "quiz.js"
Cohesion: 0.54
Nodes (7): celebrateGoal(), checkDay(), clearConfetti(), render(), save(), updateDaily(), updateNumbers()

### Community 14 - "package.json"
Cohesion: 0.09
Nodes (27): devDependencies, @astryxdesign/cli@^0.7.15, oxlint@^1.90.0, @types/node@^24.19.2, @types/react@^19.3.0, @types/react-dom@^19.3.0, typescript@~7.0.2, vite@^8.3.6 (+19 more)

### Community 15 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+11 more)

### Community 16 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 17 - ".oxlintrc.json"
Cohesion: 0.33
Nodes (5): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema

### Community 18 - "steps"
Cohesion: 0.07
Nodes (29): concurrency, cancel-in-progress, group, environment, runs-on, steps, name, url (+21 more)

### Community 19 - "Quiz.tsx"
Cohesion: 0.10
Nodes (17): cardColumn, confettiColors, hiddenInput, Loaded, Result, ApiError, Cached, E (+9 more)

### Community 26 - "engine.d.ts"
Cohesion: 0.14
Nodes (4): Daily, Question, QuizRecord, QuizState

### Community 27 - "Profile.tsx"
Cohesion: 0.10
Nodes (28): fix(), Project, projects, raw, cover, featured, heroImage, Home() (+20 more)

### Community 28 - "server.mjs"
Cohesion: 0.15
Nodes (11): allowedOrigins, classifyHints(), createGameServer(), embedWord(), normalizeWord(), openRound(), readAttempt(), sealRound() (+3 more)

## Knowledge Gaps
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@astryxdesign/core` connect `main.tsx` to `Quiz.tsx`, `Profile.tsx`, `package.json`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Are the 9 inferred relationships involving `Quiz()` (e.g. with `backup()` and `.importGuest()`) actually correct?**
  _`Quiz()` has 9 INFERRED edges - model-reasoned connections that need verification._
- **Should `viewer.test.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.05758582502768549 - nodes in this community are weakly interconnected._
- **Why does `react` connect `main.tsx` to `Quiz.tsx`, `Profile.tsx`, `package.json`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Should `engine.test.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.08465608465608465 - nodes in this community are weakly interconnected._
- **Why does `Quiz()` connect `Quiz` to `Quiz.tsx`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `main.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06976744186046512 - nodes in this community are weakly interconnected._