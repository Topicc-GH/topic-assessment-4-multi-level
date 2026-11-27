# Multi-Page Accessible Build (20%)

In this assessment, you will build a small accessible website from a provided High-Fidelity Figma Mock-up. Working from the visual reference and starter files, you will write the HTML and CSS to produce a four-page website that demonstrate
the accessibility and performance principles. 

Your site must bring together consistent page structure, semantic headings and landmark regions, accessible navigation, meaningful link text, readable typography, sufficient colour contrast, visible focus indicators, appropriately sized touch targets, and responsiveness to user preferences for reduced motion and colour scheme. The navigation implements a hamburger / disclosure pattern at narrow viewports and a mega menu pattern at wide viewports, both fully keyboard operable with correct semantic structure, ARIA state communication, and focus management. Pages must also reflow correctly at 200% zoom and remain fully functional on narrow viewports.

As evidence of your work, you will provide axe DevTools and/or Accessibility insights screenshots confirming your completed site passes automated accessibility checks on every page. Automated tools do not catch every issue, but they establish a baseline requirement, and clean results, combined with correct implementation, are expected.


## Requirements

The Figma File is available on Brightspace and the starter files are available GitHub. Please fork the starter file from this link provided in Brightspace Assessment.

Page Structure & Content
- Each page must be well-structured and navigable. This includes page-level structure, heading organization, and the quality of written content such as link text and labels.

Navigation
- Implement a hamburger / disclosure pattern at narrow viewports and a mega menu at wide viewports. Both must be fully accessible

Typography & Readability:
- Type choices, sizing, and spacing must support a readable presentation that supports user customisation across all four pages.

Colour Contrast & Focus
- All text, meaningful non-text elements, and focus indicators must meet WCAG 2.2 AA requirements in both light and dark modes, with a logical focus order across all four pages.

Touch and pointer support
- All interactive elements must meet accessibility requirements for touch and pointer users across all viewports. If your design includes any swipe or drag interaction, it must also be operable with a simple tap or click that produces the same result.

User Preferences:
- The site must respond to user preferences for motion and colour scheme at the system level.

Zoom & Reflow
- All pages must remain fully functional and readable under zoom and on narrow viewports and in both orientations.

Audit Evidence
- Run axe DevTools or Accessibility Insights on all four completed pages and include screenshots of the results. Any remaining flagged items must be explained in your submission notes.

### Things to Consider:
- Your Lighthouse performance score is not graded here but apply the image and resource optimization practices from Module 1 - they remain an expectation of any site you build.
- Images and page resources should be optimized for delivery.
- Images include an alt attribute that has meaningful descriptive text for informational images.


## SUBMISSION

You must submit the following to Brightspace by the due date and time:

1. A completed zip file of your assessment, Multi-Page Accessible Build, following the naming conventions: lastname-multipage-build.zip 

*Note: If Markis amends this - please follow how he wants this submitted.*

Late submissions will **not** be accepted. See Digital Design’s Assessment Extension Guidelines


## ACADEMIC INTEGRITY

### Use of Generative AI Tools
For this assessment, the use of any Generative Artificial Intelligence (AI) tools is not permitted. This assessment is intended to measure your ability to generate your own work. Your unique comprehension and interpretation of the course content must be demonstrated in order to be successful. Using prohibited resources will be considered academic misconduct and addressed following SR 1.3 Academic Integrity Procedure.

### Incremental Development
You must demonstrate incremental development of your solution. This means you must begin work as soon as possible and commit often to the assignment repository. Each commit must demonstrate functional improvements to the solution. Just like in a professional environment, leaving a task untouched until right before the deadline is not acceptable — start early and make consistent progress.

Ensure all required code comments have been included.

Push your completed assessment to GitHub repository (this repo should be forked from the original) and the link submitted to Brightspace before the due date and time. Late pushes will be counted as late submissions and will not be accepted unless prior arrangements have been made. See Digital Design's Assessment Extension Guideline.

## Rubric (total 92)
- Pages Submitted (2)
- Semantic Structure & Content (12)
- Navigation - Hamburger/Disclosure (8)
- Navigation - Mega Menu (6)
- Menu Styling (hamburger to Mega) (4)
- Keyboard & Focus (12)
- Touch & Pointer (8)
- Colour Contrast (8)
- User Preferences (6)
- Zoom & Reflow (4)
- Visual Implemenation (8)
- Images (2)
- Audit Evidence (4)
- Code Formatting & Validation/Best Practices (8)

### Pages Submitted

| Criterion | Complete (2 pts) | Satisfactory (1 pt) | Incomplete (0 pts) | Score |
|---|---|---|---|---|
| Pages Submitted | All four pages submitted and complete. | Two or three pages submitted and complete; remaining pages absent or placeholder only. | Fewer than two pages submitted. | / 2 |

### Semantic Structure & Content

| Criterion | Complete (2 pts) | Satisfactory (1 pt) | Incomplete (0 pts) | Score |
|---|---|---|---|---|
| Skip Link | Skip link is the first focusable element on every page; correctly targets the main content area via a matching id; becomes visible when focused; accessible name clearly describes its purpose. | Skip link is present and functions on most pages; one minor issue such as inconsistent visibility on focus, a mismatched id on one page, or an unclear accessible name. | Skip link absent, broken, or never visible on focus on any page; does not target the correct element. | / 2 |
| Landmark Regions | All four pages use the correct HTML5 landmark elements throughout. | Most pages use the correct HTML5 landmark elements; one page has a minor omission or an incorrect landmark choice. | Landmark regions are missing or incorrectly applied on more than one page, or a page is missing more than one required region. | / 2 |
| Landmark Labelling | Where the same landmark type appears more than once on a page, each instance has a distinct and meaningful label; the nav element has a descriptive accessible name on every page. | Most repeated landmarks are distinctly labelled and the nav element is named on most pages; one page has a minor labelling gap or a less descriptive name. | Landmark labelling or nav accessible names are missing or incorrect on more than one page, or a page has multiple unlabelled or identically labelled landmark instances; any page contains unlabelled or identically labelled instances of the same landmark type; nav element missing an accessible name on any page. | / 2 |
| Heading Hierarchy | Every page has exactly one top-level heading that describes the page content; heading levels form a logical hierarchy with no skipped levels; headings used to organise content, not to achieve a visual style. | Most pages have a correct heading hierarchy; one page has a minor issue such as a single skipped level or one heading used partly for visual styling. | Heading hierarchy issues occur on more than one page, or a page is missing a top-level heading entirely, has multiple top-level headings, or uses headings solely for visual styling; any page missing a top-level heading, has more than one, or skips heading levels; headings used for visual styling on any page. | / 2 |
| Link Text | All links have descriptive text that makes clear sense when read out of context; no generic phrases used without a supplementary accessible label; linked images have descriptive accessible names. | Most link text is descriptive; one or two links use generic phrasing without a supplementary label, or one linked image has a minor accessible name issue. | Generic or uninformative link text present on any link without a supplementary label; linked images missing accessible names. | / 2 |

### Semantic Structure & Content - continued

| Criterion | Excellent (2 pts) | Satisfactory (1 pt) | Incomplete (0 pts) | Score |
|---|---|---|---|---|
| Typeface, Size & Spacing | Body text uses a readable typeface at an appropriate size; line length falls within a comfortable readable range; spacing values do not prevent user overrides; type choices consistent across all pages. | Generally readable; one minor issue with line length, spacing, or type consistency. | Typeface difficult to read; text size too small; spacing prevents user overrides; type choices inconsistent. | / 2 |

### Navigation - Hamburger/Disclosure

| Criterion | Complete (2 pts) | Satisfactory (1 pt) | Incomplete (0 pts) | Score |
|---|---|---|---|---|
| Toggle Element, Name & Icon | The toggle uses the correct semantic interactive element; it has a descriptive accessible name accurate in both open and closed states; any icon within the toggle is accessible to assistive technology with decorative icons hidden and meaningful icons labelled. | Toggle uses the correct interactive element with a descriptive accessible name; one minor issue such as the name not updating between states or a decorative icon not fully hidden. | Toggle does not use the correct interactive element; accessible name absent, generic, or inaccurate; icon not accessible or decorative icon exposed. | / 2 |
| State Communication | Open and closed states of the navigation panel are correctly communicated to assistive technology; the state value is accurate and updates on every interaction. | State is communicated to assistive technology in most interactions; one minor inconsistency where the value updates late or is briefly inaccurate. | State not communicated; state value absent, incorrect, or does not update. | / 2 |
| Current Page | The current page is identified programmatically within the navigation on all four pages. | The current page is identified programmatically on most pages; one page has a minor inconsistency. | Current page not identified or identified inconsistently across pages. | / 2 |
| Scroll Preservation | Page scroll is not locked or disabled while the navigation panel is open. | Page scroll is mostly preserved while the navigation panel is open; a minor scroll issue occurs on one page or viewport. | Page scroll is locked or disabled while the navigation panel is open. | / 2 |

### Navigation - Mega Menu

| Criterion | Complete (2 pts) | Satisfactory (1 pt) | Incomplete (0 pts) | Score |
|---|---|---|---|---|
| Semantic Grouping | Sub-navigation panels are grouped semantically; content within each panel is organised with appropriate headings or labels meaningful to assistive technology; grouping consistent across all panels. | Panels are grouped semantically with appropriate headings or labels; one panel has a minor inconsistency in structure. | Panels not semantically grouped; content within panels has no labels or structure accessible to assistive technology. | / 2 |
| State Communication | Open and closed states of mega menu panels are correctly communicated to assistive technology; state values are accurate and update on every interaction. | Panel state is communicated to assistive technology for most panels; one panel has a minor inconsistency in the state value. | Panel state not communicated; state values absent, incorrect, or static. | / 2 |
| Breadcrumbs | Breadcrumb navigation is present on interior pages and correctly identifies the current location. | Breadcrumb navigation is present on most interior pages; one page has a minor structural issue or an inaccurate current location. | Breadcrumbs absent on interior pages or incorrectly structured. | / 2 |

### Navigation Styling: Hamburger to Mega Menu

| Criterion | Excellent (4 pts) | Good (3 pts) | Satisfactory (2 pts) | Developing (1 pt) | Incomplete (0 pts) | Score |
|---|---|---|---|---|---|---|
| Navigation Styling (hamburger to mega menu) | Navigation styling, from the hamburger toggle through the open mega menu panels, matches the Figma design system to a high level of detail across all breakpoints, including layout, colours, spacing, typography, and hover/focus states, consistently applied across all three menus. | Navigation styling closely matches the Figma design system across most breakpoints; one minor deviation in colour, spacing, or typography in a single menu that does not affect usability. | Navigation styling mostly matches the Figma design system; one or two minor deviations in colour, spacing, or typography in the hamburger menu or a mega menu panel that do not significantly depart from the design intent. | Navigation styling partially matches the Figma design system; multiple deviations in colour, spacing, or typography across the hamburger menu and mega menu panels. | Navigation styling differs significantly from the Figma design system; deviations in layout, colour, spacing, or typography in the hamburger menu or mega menu panels. | / 4 |

### Keyboard & Focus

| Criterion | Complete (2 pts) | Satisfactory (1 pt) | Incomplete (0 pts) | Score |
|---|---|---|---|---|
| Focus Indicators | All focusable elements across all pages have a clearly visible custom focus indicator meeting WCAG 2.2 AA minimum requirements for area and contrast; the default browser focus style is not removed without a deliberate equivalent replacement. | Most focusable elements have a clearly visible custom focus indicator meeting WCAG 2.2 AA requirements; one element has a minor area or contrast shortfall. | Any focusable element lacks a visible focus indicator; WCAG 2.2 AA area or contrast requirements not met on any element; default style removed without replacement. | / 2 |
| Focus Management | Focus is managed correctly when page state changes, including when navigation panels open and close and when dynamic content appears or is dismissed; focus does not become lost or stranded. | Focus is managed correctly for most state changes; one minor instance where focus lands in a slightly unexpected but still usable location. | Focus lost or stranded on any state change; placed in an unexpected location; user must re-navigate from the top. | / 2 |

### Keyboard & Focus - continued

| Criterion | Excellent (8 pts) | Proficient (6 pts) | Satisfactory (4 pts) | Developing (2 pts) | Incomplete (0 pts) | Score |
|---|---|---|---|---|---|---|
| Keyboard Operability | Every interactive element across all four pages is reachable and fully operable by keyboard alone; navigation panels open, dismiss, and return focus correctly; focus order is logical and predictable on every page; no keyboard traps present. | All interactive elements keyboard accessible; navigation panels broadly functional by keyboard; one minor keyboard behaviour missing, such as focus not returning correctly after panel dismissal; focus order has one minor deviation on one page. | Most interactive elements keyboard accessible; keyboard panel operations mostly functional; two or three keyboard behaviours missing or inconsistent; focus order has multiple minor deviations across pages. | Keyboard access partially implemented; several interactive elements unreachable or non-functional by keyboard; panel keyboard behaviour significantly incomplete; focus order irregular. | Site is not meaningfully keyboard operable; multiple interactive elements inaccessible; navigation panels keyboard-inaccessible; keyboard traps present. | / 8 |

### Touch & Pointer

| Criterion | Complete (2 pts) | Satisfactory (1 pt) | Incomplete (0 pts) | Score |
|---|---|---|---|---|
| Target Size | All interactive targets across the site meet the WCAG 2.5.8 minimum target size requirement across all pages and viewports. | Most interactive targets meet the WCAG 2.5.8 minimum size; one or two targets fall marginally short on one page or viewport. | Any interactive target falls below the WCAG 2.5.8 minimum on any page or viewport. | / 2 |
| Target Spacing | Adjacent interactive targets are sufficiently spaced so each can be activated independently without triggering a neighbour. | Most adjacent interactive targets are sufficiently spaced; one pair of targets is marginally close but still usable. | Any adjacent targets are too closely spaced to activate independently. | / 2 |
| Pointer Independence | Every interaction that responds to hover also responds to a pointer-press or tap; no behaviour is exclusively hover-triggered anywhere on the site. | Most hover interactions also respond to a pointer-press or tap; one interaction has a minor inconsistency in the alternative. | Any interaction requires sustained hover with no pointer-press or tap alternative. | / 2 |
| Gesture Alternative (Swipe/Drag) | Any swipe or drag interaction (e.g. the dismissible banner) has an equivalent tap or click control that produces the exact same outcome; the gesture is never the only way to complete that action. Sites with no swipe or drag interaction automatically meet this criterion. | A tap or click alternative exists for swipe or drag interactions; the alternative works but has a minor inconsistency with the gesture outcome. | A swipe or drag interaction exists with no equivalent tap alternative, or the tap alternative does not produce the same outcome as the gesture. | / 2 |

### Colour Contrast

| Criterion | Complete (2 pts) | Satisfactory (1 pt) | Incomplete (0 pts) | Score |
|---|---|---|---|---|
| Text Contrast, Light Mode (WCAG 1.4.3) | All body, heading, placeholder, and UI label text in light mode meets the applicable ratio on every page: 4.5:1 for normal text, 3:1 for large text. | Most text and background combinations in light mode meet the applicable ratio; one combination on one page falls marginally short. | Any text and background combination in light mode falls below the applicable threshold on any page. | / 2 |
| Text Contrast, Dark Mode (WCAG 1.4.3) | All body, heading, placeholder, and UI label text in dark mode meets the applicable ratio on every page: 4.5:1 for normal text, 3:1 for large text. | Most text and background combinations in dark mode meet the applicable ratio; one combination on one page falls marginally short. | Any text and background combination in dark mode falls below the applicable threshold on any page. | / 2 |
| Non-text Contrast, Light Mode (WCAG 1.4.11) | All meaningful non-text elements in light mode, including icons that convey information and interactive state boundaries, meet 3:1 against adjacent colours; maintained across hover, focus, and visited states. | Most meaningful non-text elements in light mode meet the 3:1 ratio; one element or state falls marginally short. | Any meaningful non-text element or interactive state in light mode fails the 3:1 ratio. | / 2 |
| Non-text Contrast, Dark Mode (WCAG 1.4.11) | All meaningful non-text elements in dark mode meet 3:1 against adjacent colours; maintained across hover, focus, and visited states. | Most meaningful non-text elements in dark mode meet the 3:1 ratio; one element or state falls marginally short. | Any meaningful non-text element or interactive state in dark mode fails the 3:1 ratio. | / 2 |

### User Preferences

| Criterion | Complete (2 pts) | Satisfactory (1 pt) | Incomplete (0 pts) | Score |
|---|---|---|---|---|
| prefers-reduced-motion | All animations and transitions across all four pages are suppressed or substantially reduced when prefers-reduced-motion: reduce is active; every instance of motion is covered; no animation plays for users who have opted out. | Most animations and transitions are suppressed or reduced when prefers-reduced-motion is active; one minor animated element is not covered. | Media query absent; motion plays on any page regardless of user preference; one or more animated elements not covered. | / 2 |
| prefers-color-scheme | Both light and dark presentations are fully implemented across all four pages; switching the OS colour preference produces a complete, functional presentation in both modes; no page missing styles for either mode. | Both light and dark presentations are implemented on most pages; one page has a minor styling gap in one mode. | prefers-color-scheme not implemented; only one mode styled; one or more pages broken or unusable in either mode. | / 2 |
| color-scheme Property | The color-scheme CSS property is declared correctly so that browser-rendered UI, including scrollbars, form controls, and input backgrounds, aligns with the active colour scheme on all four pages. | The color-scheme property is declared on most pages and aligns browser-rendered UI with the active colour scheme; one page has a minor inconsistency. | Property absent; only one mode declared; or applied to some pages and not others. | / 2 |

### Zoom & Reflow

| Criterion | Complete (2 pts) | Satisfactory (1 pt) | Incomplete (0 pts) | Score |
|---|---|---|---|---|
| 200% Zoom & 320px Reflow | All pages reflow and remain fully functional at 200% text zoom; no content is clipped, obscured, or requires horizontal scrolling at 320 CSS pixels. | Most pages reflow correctly at 200% zoom and 320 CSS pixels; one page has a minor clipping or layout issue that does not significantly affect use. | Any page clips content, breaks layout, or requires horizontal scrolling at 200% zoom or 320 CSS pixels. | / 2 |
| Orientation | Orientation is not locked; layout adapts correctly and all content remains accessible in both portrait and landscape. | Orientation is not locked and layout adapts in most cases; one minor layout issue appears in one orientation. | Orientation locked; layout breaks or content inaccessible in one orientation. | / 2 |

### Visual Implementation

| Criterion | Excellent (4 pts) | Good (3 pts) | Satisfactory (2 pts) | Developing (1 pt) | Incomplete (0 pts) | Score |
|---|---|---|---|---|---|---|
| Layout Responsiveness | Content does not overflow the browser viewport at any viewport width; at narrow viewports content stretches edge to edge; at wide viewports content is constrained within a centred maximum-width container; behaviour consistent across all four pages including the navigation. | Content is contained correctly across most viewport widths and pages; one minor overflow or containment issue that does not affect usability. | One minor overflow or containment issue on one page or viewport size that does not significantly affect the layout. | Content overflows or is inconsistently contained on multiple pages or viewport widths; maximum-width behaviour only partially implemented. | Content overflows the viewport; maximum-width container absent or not centred; edge-to-edge behaviour missing at narrow viewports. | / 4 |
| Layout Styling | All four pages and navigation match the Figma design system to a high level of detail across all breakpoints, including layout, colours, sizing, spacing, typographic styles, and hover states, consistently applied. | Pages closely match the Figma design system across most breakpoints; one minor deviation in colour, spacing, or typographic style. | Pages broadly match the Figma; one or two minor deviations in colour, spacing, or typographic style that do not significantly depart from the design intent. | Pages partially match the Figma design system; multiple deviations in layout, colour, or typography across breakpoints or pages. | Pages differ significantly from the Figma; design system not consistently applied; major deviations in layout, colour, or typography. | / 4 |

### Images

| Criterion | Excellent (2 pts) | Satisfactory (1 pt) | Incomplete (0 pts) | Score |
|---|---|---|---|---|
| Optimization & Alt Text | All images and SVGs are appropriately sized and optimized for the web, with no unnecessarily large file sizes; meaningful images have descriptive alt text; decorative images and icons are hidden from assistive technology. | Images and SVGs are mostly optimized and appropriately sized; one or two images have minor sizing or optimization issues, or a minor alt text gap that does not significantly affect accessibility or performance. | Images or SVGs are unoptimized or oversized; meaningful images are missing alt text, or decorative images and icons are exposed to assistive technology without being hidden. | / 2 |

### Audit Evidence

| Criterion | Excellent (4 pts) | Good (3 pts) | Satisfactory (2 pts) | Developing (1 pt) | Incomplete (0 pts) | Score |
|---|---|---|---|---|---|---|
| Audit Evidence | axe DevTools or Accessibility Insights screenshots provided for all four pages; each shows the full results panel, URL or filename, and zero critical or serious errors; any remaining flagged items explained in submission notes; screenshots clearly named and organised. | Screenshots provided for all four pages showing zero critical or serious errors; minor organisation or naming issue, or one remaining flag left unexplained. | Screenshots provided for most pages; one page missing or one screenshot cropped so results are partially obscured; one unexplained remaining flag. | Screenshots provided for some pages; results are incomplete, unclear, or several flagged items are unexplained. | Screenshots missing for most pages; screenshots do not show tool results or do not correspond to the submitted site; critical or serious errors present and unexplained. | / 4 |

### Code

| Criterion | Excellent (2 pts) | Satisfactory (1 pt) | Incomplete (0 pts) | Score |
|---|---|---|---|---|
| HTML Comments | HTML includes clear, purposeful comments on all pages identifying landmark regions, skip link, ARIA decisions, and non-obvious structural choices; comments add meaningful context without explaining obvious code. | Comments present in most areas; key structural or ARIA decisions identified; one or two areas uncommented where context would help. | HTML comments absent or very sparse; no structural or ARIA decisions documented. | / 2 |
| CSS Comments | CSS includes clear, purposeful comments identifying rules written to support accessibility, including focus styles, reduced-motion overrides, and colour-scheme support; comments meaningful and do not restate obvious declarations. | Comments present in most accessibility-related sections; focus styles or reduced-motion overrides identified; one or two sections uncommented where context would help. | CSS comments absent or very sparse; no accessibility decisions documented. | / 2 |

### Validation & Best Practices

| Criterion | Excellent (4 pts) | Good (3 pts) | Satisfactory (2 pts) | Developing (1 pt) | Incomplete (0 pts) | Score |
|---|---|---|---|---|---|---|
| Validation & Best Practices | All four pages pass W3C HTML and CSS validation with no errors, warnings, or informational notices; semantic HTML used correctly throughout; CSS selectors are appropriate and efficient; proper formatting applied consistently; no spelling mistakes. | All four pages pass validation with at most a minor warning or informational notice; semantic HTML and CSS best practice followed with one small inconsistency. | One or two minor validation warnings or informational notices; minor deviations from best practice in one or two areas; isolated spelling mistakes that do not significantly affect quality. | Validation warnings or minor errors present on multiple pages; semantic HTML or CSS best practice followed inconsistently; occasional spelling mistakes. | Validation errors present in HTML or CSS; semantic tags absent or incorrectly 