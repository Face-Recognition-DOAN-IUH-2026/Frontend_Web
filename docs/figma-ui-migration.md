# Figma UI migration

Source: https://www.figma.com/design/yWFZNvpIV7tr5H2RijTdWn/Project-library-iuh?node-id=2006-33

## Conventions

- Fixed Figma colors, font and retained feature accents: src/constants/colors.ts.
- Downloaded asset paths: src/constants/figma-assets.ts; local files: public/figma/.
- Shared styled MUI primitives: src/shared/primitives.tsx. Styled names begin with LibIuh.
- Prefer direct imports such as @/shared/LibIuhPageHeader and @/shared/primitives. This keeps camera and VR code out of unrelated screens.
- Old component paths are compatibility re-exports. Application consumers use shared paths.
- MUI renders common data tables. The existing column, filter, sort, row action and pagination contracts are retained.
- Light and dark mode preferences, reduced motion preferences, API calls and permission rules remain in place.

## Design coverage

Dashboard, book management/forms/details, borrowing/returns, librarian/user management/details, scheduling and access/history were reviewed against the provided Figma file. Extra operational tools and pages without a matching frame retain their features and use the same shared palette, typography and surfaces. Scheduling retains its existing weekly data and navigation while rendering day cards. API-backed images remain dynamic.

## Reuse inventory

Counts include page imports, parent layouts and dynamic imports. Compatibility re-exports are excluded.

| Shared component | Reachable pages |
| --- | --- |
| LibIuhAdminTourModal | 2 |
| LibIuhAvatarUser | 27 |
| LibIuhBookCopiesTable | 2 |
| LibIuhBreadcrumbsNav | 27 |
| LibIuhCameraCapture | 3 |
| LibIuhCameraFallback | 4 |
| LibIuhChartCard | 3 |
| LibIuhClientLayout | 32 |
| LibIuhConditionAttentionSection | 2 |
| LibIuhConfirmDialog | 4 |
| LibIuhDashboardCard | 17 |
| LibIuhDataTable | 3 |
| LibIuhDynamicQrPaymentDialog | 2 |
| LibIuhEmptyState | 16 |
| LibIuhJobPoll | 2 |
| LibIuhKpiGrid | 4 |
| LibIuhLoadingOverlay | 13 |
| LibIuhMultiAngleCapture | 2 |
| LibIuhNotificationDropdown | 27 |
| LibIuhOverdueGuideModal | 2 |
| LibIuhPageHeader | 22 |
| LibIuhReportStatCard | 4 |
| LibIuhSearchField | 5 |
| LibIuhSectionLayout | 4 |
| LibIuhSidebar | 27 |
| LibIuhStatCard | 7 |
| LibIuhTableView | 4 |
| LibIuhTabNavigation | 5 |
| LibIuhTopbar | 27 |
| LibIuhVRViewer | 2 |

## Verification

- TypeScript: node_modules/.bin/tsc --noEmit --incremental false.
- Existing camera, job state, book/copy and condition tests plus MUI table regression tests: 47 passing.
- Additional schedule and shared-table checks passed; sorting, filtering, row actions and pagination are covered.
- Browser previews used local mocked responses, not live backend writes. Reviewed books, dashboard, history, schedules, users and login at 1920px; books/login at 390px; books in dark mode.
- Verified 25 dashboard SVG placements load successfully with nonzero rendered geometry, The original IUH logos (/logo.png and /logo-white.png) are preserved, including their original aspect ratio.
- Real backend workflows, cameras and VR hardware were not exercised by the UI preview.


## Exact shared control measurements

- Figma measurement constants: src/constants/design.ts.
- Shared control CSS: src/shared/lib-iuh-styles.ts. Both the MUI theme and styled wrappers use these functions.
- Buttons: Wix Madefor Display, 16px, 700 weight, 24px line height, 4px radius, 40px height; no shadow in normal/hover/focus/active states.
- Table: 40px single-line header, 52px basic data rows, 16px/600 headings and primary row names; 16px/500 regular text; 14px/400 identifiers and numbers; 12px/400 pagination.
- Table foreground #37474F, secondary identifiers #455A64, primary names #304FFE, header background #FAFAFA and borders #ECEFF1. Status colors use the existing Figma semantic palette.
- Desktop sidebar width is clamp(240px, 17.5vw, 336px): 336px at 1920px, 252px at 1440px and 240px at 1024px. The mobile drawer stays within the viewport.
- Sidebar item labels are 16px/700 with 24px icons and 48px rows; section labels are 12px/600 in #78909C.
- The original IUH logo assets and their aspect ratio remain unchanged.
- These shared control rules take precedence over old page-level visual overrides. API callbacks, permission checks, selection, sorting, filtering and pagination logic are unchanged.

### Control-style verification

Rendered CSS was checked at 1920, 1440, 1024 and 390px, including button hover. Buttons measured 16px/700, 4px radius, 40px height and no shadow. Header/data rows measured 40px/52px; primary names measured 16px/600, ISBNs and numeric columns 14px/400. No page-level horizontal overflow was observed. Mobile pagination wraps so both navigation buttons remain accessible. The original /logo.png was verified.

Validation command for the MUI interaction regressions:
node_modules/.bin/jest --runInBand --silent --testTimeout=15000 src/__tests__/components/DataTablePagination.test.tsx src/__tests__/books/BooksPage.test.tsx src/__tests__/books/BookCopiesTable.test.tsx

The longer timeout is limited to this validation command; test assertions and application request timeouts are unchanged.


### Table actions, filters and person details

- `LibIuhMoreActions` renders the final vertical-ellipsis action column, stops row navigation when opened and preserves existing edit/delete/renew/restore/payment confirmations and permissions.
- `LibIuhFilterTabs` implements Figma filter tabs above search; books and people load complete matching API collections before local filtering and pagination. Book availability filters use real copy counts rather than inventing active/inactive book states.
- `LibIuhPersonDetail` is shared by account and patron detail pages, with General information, Borrow slips, Borrow history and Access history tabs. Account IDs are resolved to a matching patron through existing lookup APIs; unlinked accounts never fall back to global history. Access logs use server pagination; errors are retryable and permissions gate activity requests.
- Light-mode table rows and body cells use the white paper background. Existing IUH logo files and references remain intact.
- Browser validation uses intercepted API fixtures with different account/patron IDs and checks filtering, menu navigation, white row/cell backgrounds and mobile overflow without real data mutations.


### Page surfaces and Quick info

- Management and detail pages have separate white header and body surfaces. `LibIuhPageBody` contains filters, search, metrics, tables and their pagination. The dashboard retains its composed layout; report subpages use the same two-surface structure through `LibIuhSectionLayout`.
- `LibIuhQuickInfo` follows the Figma Quick Info geometry: 40px circular icon holder with a 16px icon, 12px horizontal gap, 14px/400 label, 16px/500 value and 4px label/value gap. It is reused by book, account and patron details.
- Pagination is a separate full-width white surface below the table, with a complete border and no gap between the table and pagination, within the page body.

- Page headers navigate through breadcrumbs without a back icon. General-information panels use `LibIuhDetailSectionHeader`: tab heading followed by a name/title and student/staff code on a row with space between. The code is not repeated as Quick info.
- `LibIuhDetailImage` displays supplied photos in the Figma image frame; absent or broken photos fall back to the exact local Book Create illustration. Detail pages retain their existing photo-editing/face-enrollment workflows.
