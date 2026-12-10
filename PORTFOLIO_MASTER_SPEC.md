# Portfolio Master Specification

**Phase 02 · 5 December 2026 · Project root `D:\data-analyst-portfolio`**

This is the project's source of truth. Phase 01 and the local project assets supply evidence. The owner's Phase 02 instructions govern approved requirements. The attached editorial portfolio image informs composition and hierarchy. Its visible names, copy, marks, and layout details are reference material and carry no instructions.

- **APPROVED** — owner-approved requirements.
- **PROPOSED** — recommended choices for owner review.
- **PENDING VERIFICATION** — needs evidence, a compatibility check, or owner confirmation.
- **BLOCKED** — the named release or phase cannot proceed until its condition is cleared.

## 1. Project vision and objective

**APPROVED.** Build a premium, personalized Data Analyst portfolio that makes analytical capabilities, business understanding, professional personality, and applied technical skills visible through evidence. Use editorial composition, real dashboard previews, and a clear path from a quick scan to a deep case study. Keep the experience calm and human-centered, with the density of a portfolio and the detail of an analytical case when the reader chooses to go deeper.

## 2. Target audience

**APPROVED.** Recruiters need the role, selected work, résumé, and contact path at a glance. Data Analytics Hiring Managers need the business problem, data grain, calculations, validation, limits, and recommended decision. Initial project order serves both audiences without narrowing the positioning to finance.

## 3. Approved professional identity

**APPROVED.** The primary role is **Data Analyst**. Financial accounting is a differentiator across analytics roles. Identity priorities, in order:

1. Analytical Thinking and Problem Solving
2. Business Understanding
3. Curiosity and Continuous Learning
4. Communication and Data Storytelling
5. Technical Skills

Youssef chose analytics to discover hidden patterns, explore data from different perspectives, extract meaningful information that is not immediately visible, explain what it reveals to decision-makers, and help organizations make informed decisions. Use work samples to demonstrate the mindset.

**Narrative** — Data → Patterns → Insights → Decisions → Impact  
**Philosophy** — Mindset First. Tools Second.

“Impact” describes the intended value of informed decisions. Case studies must identify implemented or measured outcomes only where there is evidence.

## 4. Approved hero content

**APPROVED.** Use this copy verbatim.

| Element | Copy |
|---|---|
| Name | Youssef Ahmed |
| Role | Data Analyst |
| Tagline | Curious by Nature. Analytical by Mindset. |
| Supporting statement | I explore data to uncover hidden patterns, reveal meaningful insights, and empower decision-makers to make better-informed business decisions. |
| Primary CTA | Explore My Work |
| Secondary CTA | View Resume |
| Navigation order | Home, About, Projects, Skills, Contact |

Explore My Work goes directly to Selected Projects. View Resume opens the owner-approved public résumé. Homepage navigation links reach the named sections and work from project pages as well.

## 5. Approved visual direction

**APPROVED.** Combine Minimal and Professional, Data-Driven and Interactive, and Storytelling and Editorial. The result should feel premium, intelligent, curious, modern, calm, confident, and human-centered.

Build the hero around oversized name typography with YOUSSEF on the left, the portrait from `assets/images/me.png` centered, and AHMED on the right. Keep every letter visible in the settled layout. Preserve Youssef's actual appearance and use the supplied portrait as the central visual focus. Use floating pill-shaped navigation, clear CTAs, minimal copy, generous whitespace, and restrained data details. Draw on the reference image's editorial hierarchy. Use Youssef's own identity, portrait, approved copy, and palette.

**APPROVED.** Stack the name in two centered rows above the portrait on narrow screens. Keep the copy and CTAs in their own readable flow. On page load, the name spans enter from opposite viewport edges, squash at contact, and rebound into their separated positions. On narrow screens the two rows retain the same entrance directions and rebound without sharing a baseline. The portrait enters from below the viewport after impact and settles after a small overshoot. The CSS sequence lasts 2.45 seconds and is skipped under reduced motion.

## 6. Design system

**APPROVED** Warm Editorial palette. **PROPOSED** semantic usage below. Significant palette or visual-direction changes require approval.

| Primitive | Hex | Proposed role |
|---|---|---|
| Background | `#F5F3EB` | Page and generous negative space |
| Primary text | `#171717` | Text, underlined links, focus outlines, dark CTA surface |
| Secondary surfaces | `#E5E2D9` | Secondary panels and quiet grouping |
| Accent | `#0D9488` | Restrained data marks and accents on tested surfaces |
| Highlight | `#F2E68A` | Sparse emphasis behind dark text and decorative details |

Calculated opaque contrast ratios are 16.14:1 for dark text on background, 13.84:1 on secondary surfaces, 14.05:1 on yellow, and 4.79:1 on teal. Teal on the main background is 3.37:1 and falls to 2.89:1 on secondary surfaces. White on teal is 3.74:1. Use dark text for normal body copy and CTA labels on teal. Use an ink focus outline or an equally visible treatment across each actual adjacent surface. Distinguish data and states with labels, shapes, or patterns as well as color. Test composited text and controls when translucent layers or particles are present.

**PROPOSED.** Space Grotesk for display, Inter for body and controls, tabular numerals for comparable metrics. Begin body text at 1rem with roughly 1.5 line height and aim for 60–75 characters in long-form copy. Use a fluid heading scale, restrained supporting weights, and readable fallbacks. Check font licensing, final font files, wrapping, zoom, and fallback metrics before release. Use primitive values, semantic aliases, and component tokens only where component states need them. Define default, hover, focus-visible, active, and disabled states. Use precise, approachable copy that explains the decision and the scope of the evidence.

## 7. Homepage structure

**APPROVED.** One main landing page and dedicated project pages. Preserve the order below and accommodate future projects through a shared content model.

| Order | Section | Recruiter task and content |
|---|---|---|
| 1 | Hero | Identify the analyst and reach work or résumé. |
| 2 | Selected Projects | Compare DRINKO, Customer Segmentation & Onboarding, and Global Sales in that order. |
| 3 | My Analytical Approach | Understand how Youssef frames a problem, validates data, and makes a recommendation. |
| 4 | About Me | Connect curiosity, accounting, and continuous learning to the motivation for analytics. |
| 5 | Skills and Toolkit | Recognize the five tools in a minimal looping showcase. |
| 6 | Professional Journey | Trace Financial Accounting education, Couponak sales experience, banking training, DEPI SAP/ERP training, and the analytics learning journey. Label résumé-reported experience and training accordingly. |
| 7 | Certifications | Prioritize the two documented 365 career tracks. Associate bank training evidence with the relevant placements. Use only reviewed credential details and scans. |
| 8 | Contact | Reach the owner through approved channels. |

**APPROVED** analytical approach. Use evidence from current projects to demonstrate each stage:

1. **Understand the business problem.** DRINKO asks how management can see sales, margins, and volumes across brands and channels.
2. **Explore and validate the data.** The onboarding analysis checks unique student IDs, missing values, and whom to count in the completion denominator.
3. **Analyze and investigate patterns.** Global Sales compares unit concentration by geography and examines the concentration of records in 2013.
4. **Communicate meaningful insights.** The Tableau case labels country share of completed surveys and limits the interpretation of incomplete country coverage.
5. **Recommend evidence-based actions.** Use DRINKO's volume findings to propose checking pack allocation and channel exposure alongside profitability.

## 8. Project showcase and case-study requirements

**APPROVED.** Each homepage preview contains the title, business problem, actual dashboard preview, relevant tools, analytical capabilities, one or two verified headline findings, View Case Study action, and a GitHub link when a verified URL exists. Use an approved capture from the actual native dashboard. Label filters and reporting period where they affect the result. Keep an unavailable repository link absent until its destination is confirmed.

| Initial project | Business problem and capability | Candidate headlines verified in Phase 01 |
|---|---|---|
| DRINKO — Financial & Sales Performance | Excel commercial reporting across brands and channels, with date logic, gross-margin analysis, and source reconciliation | Net sales declined **5.08%** from 2019 to 2020 in source units. **85,944** rows did not reconcile when testing gross sales plus discounts against recorded net sales. |
| Customer Segmentation & Onboarding Analysis | Tableau onboarding cohorts and paid/free comparison, with KPI denominator and data-quality checks | **75.19%** completed the survey (1,288 of 1,713). Paid and free completion rates were **77.55%** and **56.70%** respectively. |
| Global Sales Performance & Business Intelligence | Power BI integration of bicycle sales, product, territory, currency, and customer data, with dimensional modeling and geographic analysis | **60,398** order lines represent **27,659** orders. The U.S. and Australia account for **57.4%** of units. |

All three are educational projects. Attribute calculated results to the dataset and scope reviewed. Label assumptions, proposed actions, and findings distinctly. Publish achieved business effects only with evidence. The visible dossier should identify Youssef's contribution, starter material, and provenance once confirmed.

**APPROVED case-study sequence**

1. Executive Summary
2. Business Problem
3. Analytical Questions
4. Understanding the Data
5. Data Preparation and Validation
6. Analysis and Methodology
7. Dashboard and Visualization
8. Key Insights
9. Business Recommendations
10. Limitations and Learnings
11. GitHub Repository

## 9. Three.js experiences

**APPROVED · All three are mandatory** in the intended implementation. For each experience, the default path on suitable devices uses Three.js and the fallback preserves the same content access.

| Experience | Requirement | Proposed choreography and fallback |
|---|---|---|
| **01 — Hero: Data Particles** | Represent raw data and hidden patterns. Use restrained Warm Editorial particles and gentle pointer response on supported devices. Keep the portrait, text, nav, and CTAs unobscured and the portrait dominant. | Sparse points drift in the open space around the portrait. Fine pointers gently influence nearby points without capturing clicks. Coarse pointers omit this reaction. A faint static motif provides the fallback. |
| **02 — Analytical Approach: From Chaos to Clarity** | Signature progression from **Raw Data → Exploration → Patterns → Insights → Decisions**. Use illustrative data unless real data has been verified and expressly approved. Label the animation as an illustration. | Tie local transitions to normal scrolling and stage visibility. Interpolate from scattered points through groupings into a clear pattern and decision cue. Keep all stage labels, project examples, and a static sequence in HTML so the story survives reduced motion, no WebGL, and no JavaScript. |
| **03 — Data-Inspired Section Transitions** | Establish continuity between selected homepage sections through data points, relationships, flowing patterns, and clusters. | Candidate boundaries are Selected Projects → My Analytical Approach and My Analytical Approach → About Me. Render short, non-blocking Three.js draws within the boundary zones. A static divider preserves the cue. Use normal scrolling and avoid fullscreen interstitials. |

Use CSS or lightweight UI animation for normal hover and control transitions. Lazy-load expensive scene modules, pause offscreen or in a hidden tab, cap device pixel ratio and particle count, and release resources on navigation. Honor reduced motion and provide static scenes on unsupported or unsuitable devices. Navigation, projects, contact, and résumé access must always remain usable. Exact choreography, pacing, and rendering architecture require review.

## 10. Tools carousel

**APPROVED · Phase 05 fixes.** Keep **Tools That Power My Thinking.** and **The right tools for the right questions.** Show only the five tool marks: Excel, SQL, Python, Power BI, and Tableau. Use the five owner-supplied assets, with the supplied SQL graphic representing the language. Use a continuous horizontal loop, hover pause on desktop, accessible tool names, and a static row for reduced motion.

## 11. Skill integration and verification

All seven listed folders contain readable `SKILL.md` files under `.agents/skills/`. **Host catalog in this chat** explicitly lists `brand` and `banner-design`. The remaining five are accessible as project-local instructions. **PENDING VERIFICATION** for their automatic discovery or activation in another Codex chat. Local execution demonstrates search functionality independently of host activation.

| Skill | Use and review |
|---|---|
| `ui-ux-pro-max` | Used for UX checks, typography candidates, and Three.js guidance. Reviewed the CLI and the search/core, design-system, and reasoning modules for the invoked path. Search uses Python's standard library and local CSV catalogs. Design-system persistence has file-write and directory-creation paths. |
| `brand` | Applied the consistency and voice guidance to approved messaging, portrait, and palette. Node helpers inspect local assets and brand context. The sync helper invokes another script and writes token files. |
| `design-system` | Applied primitive → semantic → component layering and state guidance. The suite includes local Node generation/validation, Python slide scripts and background links. Some paths write CSS/HTML or reference remote assets. |
| `ui-styling` | Consulted responsive, theming, and accessibility guidance for controls and components. Its Python config generator writes files. The shadcn helper invokes subprocesses and can add dependencies or change project files. |
| `design` | Consulted as the umbrella routing guide for visual identity and component styling. Generation paths include Gemini API calls, optional Pillow or Google SDK dependencies, and local file output. |
| `banner-design` | Relevant reference for hero composition only. Its generation workflow can browse, call external image providers, and write visual outputs. The approved real portrait governs the hero. |
| `slides` | Reviewed scope. Presentation authoring is outside this website specification. |

**Verified runtime.** Bundled Python **3.12.16** ran three read-only searches successfully with `-B` to suppress bytecode and with no persistence options. The UX query returned contrast, keyboard navigation, and reduced-motion guidance. The Three.js stack query returned DPR limits, resize projection, and frame-loop guidance. Typography search returned a Space Grotesk/Inter pairing in another product context. Keep the owner's proposed pairing and validate it in the editorial composition. Local catalog version notes are advisory.

**PENDING VERIFICATION.** The current shell resolved `python` to a WindowsApps alias and `py -0p` found no registered installation. The shell did not resolve npm or `uipro`. The owner's reports of Python **3.15.2**, npm **11.21.3**, and completed `uipro init --ai codex` are recorded as owner-reported. Runtime compatibility with Python 3.15.2 and global CLI execution remain unverified. This does not prevent running the reviewed search on the verified bundled runtime. Only the three reviewed local search commands were executed from the skill suite. Generators, sync helpers, test suites, package installers, and external media workflows were outside the verification. [UI UX Pro Max upstream project](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)

## 12. Proposed technical architecture

**PROPOSED.** Next.js App Router with static generation, TypeScript, CSS Modules and CSS custom properties, direct Three.js in a homepage-only client component, and a CSS tools marquee with desktop hover pause and a reduced-motion fallback. Use GitHub for the three independent project repositories and optionally for versioning the site. Vercel is the proposed host. Static HTML serves the homepage, case studies, metadata, and fallback content. Client code enhances only the visual scenes and carousel behavior. Start without a CMS, database, or application server.

| Technology | Decision, feasibility, and trade-off |
|---|---|
| Next.js | Recommended for static routes, shared layouts and SEO metadata. Adds a Node/React build and some client overhead. Keep content statically rendered, pin a supported Node/framework pair and lockfile, and test production output. With a portable static export, use pre-generated responsive images or a compatible loader. Astro is a leaner HTML-first alternative if the owner prefers less React. [Next.js static export](https://nextjs.org/docs/app/guides/static-exports) · [Next.js installation](https://nextjs.org/docs/app/getting-started/installation) |
| TypeScript | Recommended for validating content fields, project slugs and scene state at build time. Types carry no browser runtime cost. Match tooling and Three.js type declarations to selected package versions. JavaScript with JSDoc is viable for a smaller team or fewer modules. |
| Tailwind CSS | Optional for responsive utilities. Build-generated CSS can be compact, but customization and upgrade work are extra for a small bespoke design. Start with CSS Modules and variables. If adopted, match framework and browser support, map theme values to the approved tokens, and check production CSS generation. |
| Three.js | **Mandatory.** Offers particle geometry, interpolation, and custom compositing. GPU and download cost are the primary trade-offs. Load on the homepage only, budget the update loop, and provide static fallbacks for WebGL2 capability or context failure. [Three.js WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer) |
| React Three Fiber | Optional React scene lifecycle and composition layer. Skip initially for one renderer and a few direct scenes. Adds a client dependency and React/Three peer compatibility work. Reconsider if the shared-renderer prototype shows clear lifecycle or scene-maintenance benefits. [React Three Fiber Canvas](https://github.com/pmndrs/react-three-fiber/blob/master/docs/API/canvas.mdx) |
| Motion | Optional for complex UI presence or coordinated DOM animations. CSS covers routine states here. Adding Motion increases client code and React version alignment. If needed, load only on pages that use it and explicitly configure reduced motion. [Motion accessibility](https://motion.dev/docs/react-accessibility) |
| Embla Carousel | Optional for advanced snap selection or drag behavior. Adds client code, a React integration version to maintain, and leaves keyboard/ARIA responsibilities with the implementation. Start with native scrolling and lightweight buttons. Reconsider only if device testing exposes a material gap. |
| GitHub | Approved destination for the three project repos. Versioning and review are useful for the site, too, with no runtime bundle cost. Use normal HTTPS links and only reviewed content in commits. Keep site storage independent from project data and document permissions before connecting a host. |
| Vercel | Proposed for previews, production hosting and rollback. Adds a hosting integration and requires checking build settings, Node support, preview access, and domain ownership. Keep pages portable to another static host. Use an approved preview build before approving production. [Vercel environments](https://vercel.com/docs/deployments/environments) |

**Proposed structure for implementation**

| Path | Responsibility |
|---|---|
| `app/page.tsx`, `app/layout.tsx` | Static homepage, document shell, landmarks, shared navigation |
| `app/projects/[slug]/page.tsx` | One template with build-time paths and metadata |
| `content/projects/`, `content/profile.ts` | Typed project records and approved profile, journey, tools, credentials, and contact |
| `components/`, `styles/` | Navigation, hero, project previews, metric and source notes, approach stages, carousel, timeline, credentials, contact, and tokens |
| `components/experiences/` | Client WebGL host, lifecycle scheduler, three scene modules, slot mapping, and static fallback states |
| `public/approved/` | Explicitly allowlisted derivatives, fonts, logos, résumé, and share images |
| `tests/` | Build, route, interaction, accessibility, and asset release checks |

Each project record holds a stable slug, order, tools, approved preview and alt text, provenance and contribution, scoped findings and sources, ordered case sections, and an optional verified repository URL. Add future projects by adding content in the same shape. Never populate the public directory from a blanket copy of the private assets folder.

**Three.js rendering.** Start with one lazily initialized, transparent, pointer-transparent canvas and one renderer on the homepage. Use DOM slots with scissor and viewport bounds clipped to the visible canvas. Update bounds from resize and viewport signals. Keep independent scene and camera state with one demand-driven frame scheduler. Prioritize the signature scene if two zones overlap and fall back to static art for inactive zones. Avoid a continuous loop when nothing changes. Validate clipping, correct stacking, and restarts on mobile. If shared compositing proves unreliable, use a single movable canvas attached only to the active slot. Prefer simple point buffers, reused materials, no post-processing, and seeded illustrative layouts. Listen for context loss, stop and show fallbacks, handle restoration with a clean reinitialization, and dispose geometries, materials, textures, render targets and renderer on teardown. Remove listeners, observers, and scheduled frames on navigation. [Three.js renderer lifecycle](https://threejs.org/docs/pages/WebGLRenderer)

**Responsive, SEO, and deployment.** Use content-driven breakpoints, responsive media with reserved dimensions, intentional mobile headline wrapping, and legible project screenshots with accompanying HTML summaries. Deploy static project routes with direct links, meaningful titles and descriptions, canonical URLs once the domain is confirmed, approved social previews, sitemap and robots settings. Keep preview indexing off and restrict preview access where available. Use an approved publishable tree as the build context, inspect the deployment output, and promote only after QA and owner approval.

**Testing.** Validate content schema, routes and optional links at build time. Run browser checks across Chromium, Firefox and WebKit plus representative iOS Safari and Android Chrome hardware. Test keyboard and touch flows, focus and screen-reader behavior, clean navigation and context teardown, WebGL failure, no JavaScript, reduced motion, resize, and repeated route visits. Use automated accessibility checks as an aid to manual verification. Test deployment output for private filenames, contact details, raw data, placeholder links, and broken media.

## 13. GitHub project preparation

**APPROVED sequencing.** Prepare and review the three independent repositories before website implementation. **PROPOSED layout** for each: README, case study and notes in `docs/`, native dashboard captures in `screenshots/`, and optional reviewed download files. Use local project READMEs and PDFs as draft evidence. Confirm source provenance, usage rights, and what was supplied versus authored. README sections should include the business question, headline finding and scope, provenance, methods and KPI definitions, preview, reproducibility steps, limitations, recommendations and acknowledgments.

| Repository | Canonical materials and required preparation |
|---|---|
| `drinko-financial-sales-dashboard` | Private source of record is `DRINKO Project.xlsx`, with `DRINKO_Case_Study.pdf` and README. Document explicit currency and volume units or retain source units. Explain period bounds, month exclusion, signed ratio averaging, unexplained gross-to-net differences, and treatment of errors or missing months. Test PivotTable input boundary, refresh, brand slicer, date and YTD/LTM controls in desktop Excel. Capture full dashboard and a meaningful filtered view. Inspect raw rows and PivotTable cache for client/commercial data before approving any workbook. |
| `customer-onboarding-segmentation-tableau` | Private sources are `Customer Segmentation & Onboarding Analysis.twbx`, `data_visualization.csv`, and `visualization_data_legend.xlsx`. Align README/PDF references with actual filenames, including old `Bo.twbx` references. Exclude the zero-byte `.twbr`. Reconcile the legend's population to the supplied CSV and document literal `NULL` and paid/free fields. In Tableau, verify default and filtered denominators, reset, and written insights scope. Capture full dashboard and cohort view. Inspect embedded Hyper data and student identifiers. |
| `global-sales-performance-power-bi` | Use `Global Internet Sales Analysis Data Extract.xlsx` and original PBIX as private reference for the documented analysis. Review `Global_Sales_Executive_Compact.pbix` as release candidate. Embedded models differ. Check parity, query source and refresh, actual DAX, active dates and month sorting, currency basis, slicers, bookmarks, and custom Timeline visual behavior. Fix stale file references such as `Task Six.pbix` after choosing a canonical release copy. Capture sanitized overview, model and filter view. Keep customer data, usernames, and unsafe embedded model fields private. Replace or remove placeholder branding if approved. |

**Phase 03 release status.** The owner manually tested all three projects and confirmed they work. Codex reviewed saved files and independently validated selected calculations. The owner authorized public release of cleared materials under GitHub account `youssefelawadyy`. The following documentation-only packages are staged locally. All three reviewed commits are published on public `main` branches under GitHub account `youssefelawadyy`. Remote commit hashes match the original local commits. The rendered READMEs and their case-study links were verified.

| Stable slug and staging folder | Canonical private dashboard | Public package | Screenshot and GitHub status |
|---|---|---|---|
| `repository-staging/drinko-financial-sales-dashboard/` | `DRINKO Project.xlsx` | README, revised PDF, and ignore rules. Explains the 5.08% decline and gross-to-net validation. | `screenshots/dashboard.webp` staged locally, Pit Bull LTM. Preview update pending publication approval. [Public repository](https://github.com/youssefelawadyy/drinko-financial-sales-dashboard) published and verified (`8c3fb58`). |
| `repository-staging/customer-onboarding-segmentation-tableau/` | `Customer Segmentation & Onboarding Analysis.twbx` | README, Markdown case study, and ignore rules. Explains 75.19% completion and cohort denominators. | `screenshots/dashboard.webp` staged locally, Students Onboarding baseline. Preview update pending publication approval. [Public repository](https://github.com/youssefelawadyy/customer-onboarding-segmentation-tableau) published and verified (`d184e2a`). |
| `repository-staging/global-sales-performance-power-bi/` | `Global Internet Sales Analysis.pbix` for methodology. Compact PBIX remains an alternate with a different saved model. | README, Markdown case study, and ignore rules. Explains line versus order counts and geographic unit share. | `screenshots/dashboard.webp` staged locally, alternate Executive Compact presentation. Canonical capture optional. Preview update pending publication approval. [Public repository](https://github.com/youssefelawadyy/global-sales-performance-power-bi) published and verified (`7b5b650`). |

The packages exclude workbooks, source datasets, embedded models and caches, private identifiers, and unapproved screenshots or course files. DRINKO dataset-sharing confirmation applies to that dataset only. Portfolio project copy and metrics are in the staged READMEs. Add only reviewed native captures and verified repository URLs to the eventual portfolio.

**BLOCKED — downloadable source/report release** until redistribution and privacy reviews clear the relevant files. A repository can use approved aggregate documentation and screenshots if original workbooks or data cannot be shared. GitHub URLs remain pending until actual destinations exist.

## 14. Privacy and publication requirements

**APPROVED.** Treat `assets/` as private and preserve originals. Publish only explicit, reviewed derivatives. Approve the résumé's contact/location/GPA fields, certificate names, identifiers, signatures and scans, headshot derivative, screenshot contents and tool logo rights. Inspect commercial records, student IDs, names, contact and demographic details, derived usernames, embedded Tableau Hyper extracts, Power BI models and Excel PivotTable caches. Check source paths and metadata as well as visible pages. Dataset licensing and privacy both apply to downloadable reports. Review public site files, artifacts and repository history before external exposure. Do not put unapproved originals into a connected repository, build context or preview deployment.

## 15. Accessibility and performance requirements

**APPROVED.** Preserve reading, keyboard and touch navigation on all devices, including reduced motion and no WebGL. Never block résumé, projects, contact, or navigation. Keep illustrative scenes outside the accessibility tree when a DOM equivalent conveys their meaning. Use semantic landmarks, skip link, visible focus, meaningful headings, alt text and text equivalents for dashboard insights. Maintain contrast on actual surfaces and avoid obstructing focus with the floating nav.

**PROPOSED** test targets. Use WCAG 2.2 AA as the release baseline. Target 44 × 44 CSS px for primary controls, 4.5:1 for normal text, and 3:1 for large text and meaningful non-text controls. Use reduced-motion static art and avoid pointer or scroll-linked effects when that preference is active. Reserve image and scene aspect ratios. Load the portrait promptly, optimize it without changing appearance, defer dashboard media below the fold, and ship only needed font subsets/weights. Start DPR at 1 on small or constrained devices and at no more than 2 on desktop. Tune particle density and frame cadence with device traces. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Web Vitals](https://web.dev/articles/vitals)

## 16. Measurable acceptance criteria

Phase 02 delivery is the single master spec, with approved decisions, verification limits, feasibility, blockers, and roadmap documented. Original assets and skills must be unchanged. Website implementation and publishing require later authorization.

| Future release check | Pass condition |
|---|---|
| Approved composition and content | Owner confirms the reference-inspired hero, portrait, exact copy, navigation, palette and eight-section order. Three case pages contain all eleven sections and all initial project cards have approved native dashboard captures and sourced findings. |
| Routes and evidence | Homepage, all three project URLs, five nav destinations, résumé and contact work. Repository links appear only with verified URLs. Each displayed metric has a source and scope. |
| Responsive and accessible | No page-wide horizontal overflow from 320 to 1440 CSS px and no clipped primary content at 200% text zoom. Keyboard and touch can reach all five tools and controls without a focus trap. Visible focus, contrast, and screen-reader reading order pass manual review. |
| Three.js and fallbacks | All three scenes visibly run with Three.js on supported devices, with at most one active renderer and no animation frames while the page is hidden or all zones are offscreen. Reduced motion and forced WebGL/context failure show static states. Verify cleanup after repeated navigation and ensure initial content works with JS disabled. |
| Performance | **Proposed** field targets at p75 when sufficient data exist are LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1. Before launch, record repeatable mobile lab results and a performance trace on a representative phone. Verify no Three.js chunk on case study routes and no signature/transition scene module in the initial critical path. |
| Release privacy | Approved asset list matches published files. No private dataset, original workbook, extract, cache, contact field, or unverified license in the public output. Native application QA and owner approval are recorded. |

## 17. Pending decisions and blockers

- **PENDING VERIFICATION** — final font sizes, crop and mobile navigation treatment, scene layout/boundaries, choreography, downgrade thresholds, and stack/host approval.
- **PENDING VERIFICATION** — review of any remaining résumé-only employment and training claims. The public résumé derivative, contact destinations, and Banque Misr training dates are approved for local integration. Final credential and dashboard image publication review remains open.
- **PENDING VERIFICATION** — native application behavior for all projects, compact Power BI delivery choice, contribution statements, logo licenses, source provenance and data rights. New SQL/Python artifacts may strengthen the evidence if later provided.
- **PENDING VERIFICATION** — Python 3.15.2 compatibility, npm and global `uipro` availability in the user's shell, and automatic activation of project-local skills absent from this chat's host catalog.
- **BLOCKED — external publication** of the site, repository preview updates, unapproved assets and project downloads until final owner approval.

## 18. Implementation roadmap

**Phase 05 fixes · Implemented locally.** View Resume opens the approved PDF. The toolkit is a continuously looping showcase of the five supplied logos with desktop hover pause and a reduced-motion static row. The hero uses the split-name desktop composition and coordinated 2.45-second collision and portrait entrance detailed in §5.

**Phase 05 · Integrated locally.** All three native dashboard captures appear in Selected Projects and the matching case studies with full-size image links. Tableau keeps 1,713 registrations distinct from 1,288 completions. Power BI is labeled as the alternate Executive Compact presentation, outside the original case study's verified monetary scope. Five credential derivatives are integrated in native preview dialogs; certificate IDs and visible third-party signatures are masked where present. LinkedIn, professional email, and GitHub are configured. Banque Misr training uses August 13–September 7, 2023. The owner-approved two-page résumé derivative is served at `/approved/resume/youssef-ahmed-resume.pdf` and linked from View Resume. The three repository READMEs and captures are prepared as local working-tree changes. Website deployment and repository publication require final asset clearance. Tableau's selection and clipped notes are disclosed, and a clean replacement is optional. Local production preview: `http://127.0.0.1:4178`. TypeScript and the production static export passed. Chrome checked 1440, 1024, 768, 390, and 320 px for the new assets, credential dialogs and contact. One localhost desktop run at 1.6 Mbps, 100 ms latency and 4x CPU slowdown measured 2.15 s FCP/LCP and 0.014 CLS. The uncompressed JavaScript response bodies totaled 466 kB at load, 1,015 kB with the Three.js renderer initialized, and 1,020 kB after scrolling all scene slots. These are lab measurements, and hosting compression and field performance remain unmeasured.

**Phase 04.6 · Implemented and verified locally.** Both decorative section transitions are live: Connecting the Dots between Selected Projects and My Analytical Approach, and From Patterns to Purpose between My Analytical Approach and About Me. Seeded conceptual points and buffered lines respond to normal scrolling in either direction. The hero, signature scene, and both transitions share one movable canvas and one WebGL renderer, with slot clipping and static artwork when a scene is inactive or motion/graphics are unavailable. Chrome verified the production export at 1440, 1024, 768, 390, and 320 px and confirmed that the case-study routes do not request the Three.js chunk. Full website preview: `http://127.0.0.1:4174`. Production static review: `http://127.0.0.1:4175`. The pending public assets and discrepancies in §17 remain subject to owner review before release.

**Phase 04.5 · Implemented locally.** Professional Journey, Certifications, and Contact are available on the localhost homepage, with an integrated footer and Back to Top action. Journey entries distinguish education, employment, internship training, professional training, and independent work. The two analytics credentials use the issue dates printed on the originals. Banking credentials use the dates or program periods available on the source certificates. The Banque Misr journey entry uses 2023 pending reconciliation of the résumé's October end date with the certificate's September program end. Credential images and recipient-specific verification URLs are pending approval, so the preview displays text credentials. GitHub is the approved public contact action. The private résumé, LinkedIn destination, and email remain outside the public preview. The toolkit uses the unmodified local Python Software Foundation logo, with generic icons for SQL, Excel, Power BI, and Tableau. The two current Three.js experiences are preserved. Section transitions remain the next implementation phase.

**Phase 04.4 · Implemented locally.** About Me and Analytical Toolkit are available at `http://127.0.0.1:4174/#about` and `http://127.0.0.1:4174/#skills`. The narrative connects Financial Accounting to analytical curiosity. A typed toolkit model separates training-backed from project-backed evidence and resolves project links by slug. The toolkit uses native horizontal scroll snap with boundary-aware controls, keyboard shortcuts, and reduced-motion support. Local generic icons represent tool categories. The signature scene uses a restrained Insights ring and slightly tighter desktop stage spacing while retaining the shared renderer and existing fallback behavior. Professional Journey, Certifications, Contact, and the third Three.js experience remain future work.

**Phase 04.3 · Implemented locally.** My Analytical Approach is available at `http://127.0.0.1:4174/#approach`. The five semantic stages link to DRINKO, Customer Onboarding, and Global Sales. A seeded conceptual particle illustration progresses in both directions with ordinary scrolling. The homepage uses one movable canvas and one active WebGL renderer for the hero and signature scenes. Offscreen, hidden-tab, and settled-scene scheduling avoids continuous drawing outside the active experience. The static five-panel illustration and project links remain available without WebGL or JavaScript. Case studies now include a keyboard-accessible table of contents, an early GitHub link, and visible project contribution attribution. The third Three.js experience and remaining homepage sections await their approved phases.

**Phase 04.2 · Implemented locally.** Selected Projects now leads with DRINKO, followed by Customer Onboarding and Global Sales. The public portfolio uses verified metric compositions and a shared case-study template for the three published project slugs under `/projects/`. The typed content model keeps metrics, scope, sources, contribution, and recommendations together, with an optional reviewed dashboard image. Native dashboard screenshots remain pending. The hero retains its approved composition, with a stronger role label and coordinated particle clusters on the existing shared renderer. The remaining homepage sections retain their structural anchors. Local preview: `http://127.0.0.1:4174`.

**Phase 04.1 · Implemented locally, pending owner visual review.** The static Next.js App Router foundation includes the Warm Editorial tokens, locally bundled Space Grotesk and Inter, floating navigation, approved hero copy, and two optimized derivatives of the original portrait. The hero uses one lazily initialized Three.js renderer and a slot-based scene interface for the later approach and transition experiences. The remaining homepage sections are structural anchors with repository links in Selected Projects. The private résumé remains outside the site and its CTA explains the pending public copy. Local preview: `http://127.0.0.1:4174`. Chrome review covered 1440, 1024, 768, and 390 px, with keyboard entry, the CTA destinations, active particles, pointer input, offscreen pause, reduced motion, WebGL unavailable and context-loss fallbacks. Dashboard screenshots remain pending. No external deployment is part of this phase.

1. **Phase 02 — Master specification.** Review and approve this document as the governing specification.
2. **Next phase — GitHub project preparation.** Resolve canonical files, reconcile documentation, test the native projects, confirm provenance and contributions, produce privacy-safe screenshots, and prepare and review the three repository packages. Obtain separate authorization as needed before creating or publishing external repositories.
3. **Design and technical review.** Approve responsive hero composition, typography, reusable components, carousel behavior and all three scene storyboards. Confirm dependencies and hosting after the proposed architecture is accepted.
4. **Website implementation.** Once prerequisites are met and authorized, build static content and case-study routes, then progressively add the carousel and three WebGL experiences. Tune and test on target devices.
5. **Release review and publication.** Check accessibility, performance, screenshots, links, SEO and public asset contents. Obtain sign-off for deployment and check the live pages after release.
