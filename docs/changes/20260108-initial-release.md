# 2026-01-08 Initial Release

## Implementation Plan
### Goal
Build the "Nagomi" (Japanese Cuisine) website using Next.js App Router.
The site will be a single-page LP (Landing Page) style site with a focus on "Ma" (negative space), vertical writing, and smooth micro-interactions to convey a premium Japanese atmosphere.

### Implemented Features
*   **Project Initialization**: Next.js App Router, TypeScript, Tailwind CSS v4.
*   **Design System**:
    *   Colors: 胡粉色 (#FCFAF5), 墨色 (#2B2B2B), 金茶 (#B79040).
    *   Typography: Shippori Mincho (JP), Cormorant Garamond (EN).
    *   Vertical Writing Support.
*   **Components**:
    *   `Button`: Primary/Outline variants.
    *   `Modal`: Detail view for menu items.
    *   `Hero`: Full-screen vertical layout with Washi texture.
    *   `NewsList`: Seasonal updates.
    *   `Menu`: Tabbed list (Lunch/Dinner/Drinks) with animations.
    *   `Interior`: Feature showcase for spaces.
    *   `Access`: Google Maps integration.

## Test Specification Results
*   **Automated Tests**:
    *   `Button.test.tsx`: Passed. Verified render and click events.
*   **Manual Verification**:
    *   **Vertical Writing**: Verified on Desktop (Screenshot 01/02).
    *   **Responsiveness**: Verified Mobile Menu (Screenshot 06).
    *   **Interactivity**: Verified Tab switching (Screenshot 03).

## Screenshots
Reference `walkthrough.md` for full visual verification.
