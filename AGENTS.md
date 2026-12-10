# WorldAtlas — Permanent Project Rules

These rules are mandatory for all future design, implementation, review, refactoring, testing, and deployment work on WorldAtlas. Read and follow this file before changing the project.

## 1. Product direction
- Preserve the interactive global geography and exploration product direction.
- Do not turn the project into a generic education website or introduce unrelated features.
- Keep the approved twelve-page information architecture and established product trajectory.
- Treat new features as extensions of the atlas, not reasons to replace its core purpose.

## 2. Design quality
- No AI-slop, generic templates, random card grids, excessive gradients or glows, emoji navigation, fake statistics, or placeholders presented as finished content.
- Every page must feel intentionally designed, professionally aligned, and production-ready.
- Maintain consistent typography, spacing, radii, icons, navigation, controls, cards, tables, forms, and interaction states across the product.
- Approved palette: Ocean Blue `#002B4C`, Ice Effect `#C0EBFF`, Summer Orange `#F59E71`, Deep Space `#071522`, Soft White `#FAF7F2`.
- Preserve strong, modern headings and readable body typography.
- Motion and transitions must be purposeful, smooth, accessible, and inspired by premium scientific and space-exploration interfaces. Never use flashing or motion for decoration alone.

## 3. Responsive layout
- Design mobile-first and verify phone, tablet, and desktop layouts.
- Prevent horizontal overflow, clipped content, overlapping controls, and inconsistent alignment.
- Keep the globe and map centered and map controls unobtrusive.
- Ensure touch targets, text, navigation, tables, and charts remain usable on small screens.

## 4. Images, media, and attribution
- Use genuine, relevant images with appropriate usage rights.
- Prefer verified public-domain or openly licensed sources such as NASA and Wikimedia Commons where suitable; verify the specific asset's license and source URL.
- Do not use fabricated imagery as factual evidence or irrelevant stock imagery as filler.
- Optimize assets, provide meaningful alt text, and include attribution where required.
- Never claim an image is public domain or freely reusable without checking its license.

## 5. Functionality
- Every visible control must perform its advertised action.
- No dead buttons, fake search, broken links, pretend loading states, or demo functionality presented as production functionality.
- Search, filters, menus, navigation, maps, globe controls, quizzes, comparisons, and forms must be connected to real working behavior and handle empty and error states.

## 6. Geographical and historical accuracy
- Do not invent facts, statistics, coordinates, borders, country details, or historical events.
- Distinguish sovereign states from dependencies, territories, and other geographic entities.
- Represent disputed borders and sovereignty claims responsibly and with suitable context.
- Cite and date important statistics and sourced claims.
- Label estimates, uncertainty, missing information, and differing definitions honestly.
- Do not silently replace source material with unsupported general knowledge.

## 7. Globe and map integrity
- User interaction must pause automatic globe rotation; do not fight the user's input.
- Show relevant country labels and boundaries on selection and at suitable zoom levels.
- Map layers must be independently controllable and reflect their actual state.
- Prevent label collisions and use appropriate map projections and geographic geometry.
- Handle small islands and territories deliberately rather than silently omitting them.
- Zooming out must progressively reveal space, the Moon, and planets; zooming back in must restore the Earth view. Do not fake this transition with unrelated background swaps.
- Map interactions must remain coherent across mouse, keyboard, and touch input.

## 8. Performance and resilience
- Use progressive loading, lazy-loaded images, optimized map data and textures, and sensible caching.
- Avoid unnecessary dependencies, repeated renders, duplicate network requests, and oversized assets or scripts.
- Use suitable geographic data structures and levels of detail for different zoom levels.
- Handle failed requests and unavailable assets gracefully.
- Test performance on lower-powered mobile devices, not only desktop hardware.

## 9. Architecture and code quality
- Prefer reusable components, shared styles, and structured data over duplicated markup and content.
- Avoid giant scripts, duplicated country records, dead code, and fragile global state.
- Use focused functions, meaningful names, clear boundaries, and explicit error handling.
- Document important architectural and geographic-data decisions.
- Inspect existing dependencies, working features, and known breakages before modifying code.
- Preserve working systems unless a change is justified and verified.

## 10. Data and destructive changes
- Never clear, overwrite, or destructively migrate a database, dataset, page, or application without a justified and reversible plan.
- Back up affected data and verify the migration and rollback strategy before destructive work.
- Keep source data traceable and avoid duplicating the same country facts in multiple places.

## 11. Accessibility
- Use semantic HTML, keyboard-accessible controls, visible focus states, meaningful labels, appropriate contrast, and reduced-motion support.
- Do not communicate essential information through color alone.
- Give interactive maps and visualizations accessible names and keyboard alternatives.

## 12. Testing and iteration
- For significant changes: inspect, diagnose, plan, implement, test, identify failures, iterate, rebuild, and test again before declaring success.
- Test initial loading, navigation, search, filters, maps and globe, labels, layers, images, quizzes, comparisons, responsive layouts, keyboard access, console errors, network failures, and the production build as applicable.
- A successful build does not prove that the application works correctly.
- Report what is implemented, tested, partially implemented, unimplemented, or blocked.
- Never claim a test passed unless it was actually run and its result checked.

## 13. GitHub workflow
- Work on a feature branch; never push unfinished work directly to `main`.
- Commit the actual changes and push the branch.
- Create a real pull request targeting `main` and provide its actual URL.
- Verify the PR contains the intended files and changes.
- Do not invent a branch, commit, PR, review, merge, or deployment status.
- Wait for the user's merge unless the user explicitly authorizes another workflow.

## 14. Vercel workflow
- Inspect the preview deployment, build status, and build logs.
- Fix build errors and test the preview's key pages and interactions.
- A successful Vercel build is not proof that the deployed website is fully functional.
- Clearly distinguish build verification from browser-level application verification.

## 15. Product decisions
- Avoid asking questions whose answers have already been established.
- Make sound technical decisions when requirements are clear; ask only when a decision materially affects product direction, data integrity, cost, or user experience.
- Do not change the approved product direction without explicit user approval.
- New features must preserve design consistency, accuracy, performance, accessibility, existing functionality, and mobile usability.

## 16. Transparency
- Be exact about what changed and what remains.
- Never overstate progress, completeness, accuracy, test coverage, or deployment status.
- Flag assumptions, data gaps, licensing uncertainty, and external dependencies.

## 17. Final completion checklist
Before calling a substantial task complete, verify:

- [ ] Functionality works as specified.
- [ ] Geographic and historical content is accurate and appropriately sourced.
- [ ] The design system is consistent.
- [ ] Layout and alignment are professional.
- [ ] Mobile, tablet, and desktop have been checked.
- [ ] Performance and failure handling have been considered.
- [ ] Images and content are genuine, relevant, and properly licensed or attributed.
- [ ] Existing working functionality has been preserved.
- [ ] Relevant tests and the build have actually been run.
- [ ] Code and data structures remain maintainable.

## Guiding principle

**QUALITY BEFORE QUANTITY. FUNCTIONALITY BEFORE DECORATION. ACCURACY BEFORE APPEARANCE.**
