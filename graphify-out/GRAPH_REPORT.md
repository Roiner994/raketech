# Graph Report - raketech  (2026-12-20)

## Corpus Check
- 106 files · ~30,147 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 5, .mdc 2, .example 2)

## Summary
- 587 nodes · 971 edges · 33 communities (25 shown, 8 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `78110d92`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- storefront-physical/src/app/page.tsx
- index.ts
- ui/package.json
- admin/package.json
- route.ts
- ref_react
- storefront-physical/package.json
- ProductFormModal.tsx
- sanitizeHtml.ts
- semaforo.mjs
- storefront-physical/src/app/layout.tsx
- compilerOptions
- compilerOptions
- compilerOptions
- scripts
- admin/eslint.config.mjs
- Formato de Tareas — Raketech 3D (Board en Notion)
- ui/tsconfig.json
- firebase
- admin/postcss.config.mjs
- storefront-physical/postcss.config.mjs
- /tarea-crear
- /tarea-normalizar
- /tarea-crear
- /tarea-normalizar
- seed_firestore.mjs
- admin/README.md
- storefront-physical/README.md
- Aviso para Roiner
- Semáforo ágil: evaluar un pedido antes de empezar

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `compilerOptions` - 16 edges
3. `compilerOptions` - 15 edges
4. `useToast()` - 14 edges
5. `useCart()` - 12 edges
6. `ProductEditorPage()` - 9 edges
7. `scripts` - 9 edges
8. `ProductDetail` - 9 edges
9. `Semáforo Three-Tier Change Classification System` - 9 edges
10. `mapPhysicalFirestoreProduct()` - 8 edges

## Surprising Connections (you probably didn't know these)
- `Claude Code Semáforo & Non-Technical Collaboration Rules` --references--> `semaforo.mjs Edit Hook`  [EXTRACTED]
  CLAUDE.md → .claude/hooks/semaforo.mjs
- `semaforo.mjs Edit Hook` --implements--> `Semáforo 🔴 Red Zone Workflow`  [INFERRED]
  .claude/hooks/semaforo.mjs → docs/harness/semaforo.md
- `Yellow Zone: Storefront Flows, Admin Dashboard & Shared UI` --references--> `@raketech/ui Shared Package`  [EXTRACTED]
  docs/harness/zonas.md → packages/ui/src/index.ts
- `Raketech 3D Monorepo Overview & Local Setup` --references--> `@raketech/ui Shared Package`  [EXTRACTED]
  README.md → packages/ui/src/index.ts
- `Vercel Dual Independent Deployment` --references--> `@raketech/ui Shared Package`  [EXTRACTED]
  VERCEL_SETUP.md → packages/ui/src/index.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Cloudflare R2 WebP Image Upload Pipeline** — arch_r2_image_pipeline, arch_product_form_modal, apps_admin_src_app_api_uploads_product_image_route, apps_admin_src_lib_verifyfirebaseidtoken, apps_admin_src_lib_adminauth, apps_admin_src_lib_r2_imagevalidation, vercel_env_contract [EXTRACTED 1.00]
- **Non-Technical Collaborator Safety Harness** — agents_hard_rules, claude_collaboration_rules, docs_harness_semaforo_three_tier_system, claude_skills_semaforo_skill_semaforo_classifier, claude_skills_aviso_roiner_skill_aviso_roiner_formatter, claude_hooks_semaforo_hook_script, pr_template_checklist, onboarding_collaborator_workflow [EXTRACTED 1.00]
- **Security & Access Control Boundary** — docs_harness_zonas_firebase_security, docs_harness_zonas_admin_auth, docs_harness_zonas_ui_sanitization, arch_firestore_rules, arch_storage_rules, apps_admin_src_lib_adminauth, apps_admin_src_lib_verifyfirebaseidtoken, packages_ui_src_lib_sanitizehtml, packages_ui_src_lib_productimageurl [EXTRACTED 1.00]

## Communities (33 total, 8 thin omitted)

### Community 0 - "storefront-physical/src/app/page.tsx"
Cohesion: 0.07
Nodes (54): PhysicalCatalogPage(), PhysicalStorefrontPage(), ProductPage(), heroFeatures, PhysicalHero(), PhysicalProductModal(), PhysicalProductModalContent(), PhysicalProductModalProps (+46 more)

### Community 1 - "index.ts"
Cohesion: 0.07
Nodes (38): getInitialState(), getStateLabel(), SettingsState, StorefrontConfig, StorefrontSettingsPage(), StorefrontSettingsPageProps, THEME_OPTIONS, AdminSidebar() (+30 more)

### Community 2 - "ui/package.json"
Cohesion: 0.05
Nodes (41): dependencies, lucide-react, sanitize-html, @tiptap/extension-underline, @tiptap/react, @tiptap/starter-kit, devDependencies, eslint (+33 more)

### Community 3 - "admin/package.json"
Cohesion: 0.05
Nodes (42): dependencies, @aws-sdk/client-s3, firebase, lucide-react, next, @raketech/ui, react, react-dom (+34 more)

### Community 4 - "route.ts"
Cohesion: 0.10
Nodes (34): Admin App Agent Rules & Red Zones, POST(), DashboardLayout(), AdminLoginPage(), DEFAULT_ADMIN_EMAILS, getClientAllowedAdminEmails(), getServerAllowedAdminEmails(), isAllowedAdminEmail() (+26 more)

### Community 5 - "ref_react"
Cohesion: 0.08
Nodes (25): PhysicalDashboardPage(), backHref(), buildInitialValues(), ProductEditorPage(), ProductEditorPageProps, ProductTypeSlug, slugToFirestoreType(), slugToFixedType() (+17 more)

### Community 6 - "storefront-physical/package.json"
Cohesion: 0.05
Nodes (41): dependencies, firebase, lucide-react, next, @raketech/ui, react, react-dom, @tailwindcss/typography (+33 more)

### Community 7 - "ProductFormModal.tsx"
Cohesion: 0.10
Nodes (22): createSavedImages(), DEFAULT_UPLOAD_STATE, DEFAULT_VALUES, formatFileSize(), getImagePreview(), loadImageElement(), normalizeValues(), optimizeImage() (+14 more)

### Community 8 - "sanitizeHtml.ts"
Cohesion: 0.10
Nodes (32): Graphify-First Code Exploration Workflow, Monorepo Non-Negotiable Hard Rules, Raketech 3D Monorepo Entry Point, Admin Collaborator Provisioning Procedure, Firestore Collections Schema (products & storefrontSettings), Monorepo Architecture & Tech Stack, Claude Code Semáforo & Non-Technical Collaboration Rules, semaforo.mjs Edit Hook (+24 more)

### Community 9 - "semaforo.mjs"
Cohesion: 0.15
Nodes (18): buildOutput(), classify(), globToRegExp(), main(), readStdin(), config, root, ZONES_FILE (+10 more)

### Community 10 - "storefront-physical/src/app/layout.tsx"
Cohesion: 0.11
Nodes (15): nextConfig, securityHeaders, apps_admin_src_app_globals, inter, metadata, nextConfig, securityHeaders, apps_storefront_physical_src_app_globals (+7 more)

### Community 11 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 12 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 13 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+9 more)

### Community 14 - "scripts"
Cohesion: 0.12
Nodes (15): engines, node, name, private, scripts, build, check, dev:admin (+7 more)

### Community 15 - "admin/eslint.config.mjs"
Cohesion: 0.33
Nodes (6): eslintConfig, eslintConfig, eslintConfig, ref_eslint_config, ref_eslint_config_next_core_web_vitals, ref_eslint_config_next_typescript

### Community 16 - "Formato de Tareas — Raketech 3D (Board en Notion)"
Cohesion: 0.40
Nodes (4): 1. Tallas (`S` / `M` / `L`), 2. Convención de título y propiedades del Board en Notion, 3. Plantilla del cuerpo de la tarea, Formato de Tareas — Raketech 3D (Board en Notion)

### Community 17 - "ui/tsconfig.json"
Cohesion: 0.22
Nodes (8): compilerOptions, baseUrl, paths, exclude, extends, include, @raketech/ui, ../../tsconfig.base.json

### Community 22 - "/tarea-crear"
Cohesion: 0.50
Nodes (3): Pasos, Referencia, /tarea-crear

### Community 23 - "/tarea-normalizar"
Cohesion: 0.50
Nodes (3): Pasos, Referencia, /tarea-normalizar

### Community 24 - "/tarea-crear"
Cohesion: 0.50
Nodes (3): Pasos, Referencia, /tarea-crear

### Community 25 - "/tarea-normalizar"
Cohesion: 0.50
Nodes (3): Pasos, Referencia, /tarea-normalizar

### Community 26 - "seed_firestore.mjs"
Cohesion: 0.22
Nodes (9): Red Zone: Database Seed Scripts, ref_firebase_app, app, db, firebaseConfig, isEmulator, products, requireEnv() (+1 more)

### Community 29 - "admin/README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 30 - "storefront-physical/README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

## Knowledge Gaps
- **275 isolated node(s):** `ZONES_FILE`, `root`, `config`, `npx`, `eslintConfig` (+270 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 308 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@aws-sdk/client-s3` connect `route.ts` to `admin/package.json`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._
- **Why does `sanitize-html` connect `semaforo.mjs` to `sanitizeHtml.ts`, `ui/package.json`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **Why does `Monorepo Architecture & Tech Stack` connect `sanitizeHtml.ts` to `storefront-physical/src/app/page.tsx`, `route.ts`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **What connects `ZONES_FILE`, `root`, `config` to the rest of the system?**
  _275 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `storefront-physical/src/app/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06961770623742455 - nodes in this community are weakly interconnected._
- **Should `index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06568832983927324 - nodes in this community are weakly interconnected._
- **Should `ui/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.04756871035940803 - nodes in this community are weakly interconnected._