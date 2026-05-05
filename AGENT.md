# AGENT.md — Irminsul Archive / Teyvat Codex

## Project Summary

Build a web-first Genshin Impact-inspired archive app for character browsing, lore reading, search, favorites/bookmarks, and future relationship mapping.

The first goal is to create a polished frontend wireframe/prototype using React + Vite. Backend and mobile can come later after the UI direction feels good.

Working title: **Irminsul Archive**

Alternative names:

- Teyvat Codex
- Adventurer's Codex
- Leyline Library
- Vision Archive

## Product Vision

This is not just a database. It should feel like an in-game codex/library UI inspired by RPG archive systems.

The app should help users:

- Browse Genshin characters visually.
- Read structured lore summaries.
- Search across characters, factions, regions, and concepts.
- Bookmark favorite characters and lore entries.
- Explore relationships between characters, regions, factions, and lore topics.

The project should be portfolio-worthy by showing:

- Strong UI/UX craft.
- Game-inspired visual design.
- Clean data modeling.
- Advanced search/filtering.
- Responsive frontend architecture.
- Future-ready fullstack structure.

## Important Legal / Content Guardrails

Use only live-game, publicly available, non-leaked content.

Do not use:

- Beta/leaked content.
- Unreleased character kits.
- Unreleased icons, splash art, voice lines, story content, or assets.
- Datamined future patch content.
- Large copied wiki articles.

Do use:

- Publicly released character/game data.
- Official pages as reference.
- Fan APIs for static public data.
- Short original summaries with source attribution.
- Links back to original sources.

Add a footer disclaimer:

> This is an unofficial fan project. Genshin Impact and related assets are property of HoYoverse/Cognosphere. This project is not affiliated with or endorsed by HoYoverse.

## Recommended Source Strategy

### Primary MVP data source

Use `genshin.dev` / `genshin.jmp.blue` for static public game data.

Useful for:

- Characters
- Weapons
- Artifacts
- Elements
- Nations
- Basic images/icons if available

Notes:

- This is a fan-made API.
- It provides static data only.
- It does not interact with player game accounts.

### Official reference sources

Use HoYoverse / HoYoLAB / official Genshin pages to verify names and public information.

Use official sources for:

- Character names
- Region names
- Public promotional data
- Visual reference
- Fan content guidelines

### Lore reference

Use Genshin Impact Wiki / Fandom carefully.

Rules:

- Do not copy long article text.
- Write short original summaries.
- Store source URL per lore entry.
- Attribute Fandom content where used.
- Prefer linking to the source page for deeper reading.

### Future optional source

Use Enka.Network later for UID / player showcase features.

Possible future feature:

- Public UID showcase lookup
- Build card generator
- Character stat display

Do not include Enka in the first wireframe unless needed.

## Tech Stack

### Phase 1 — Web wireframe/prototype

Status: **In progress — initial scaffold complete**

Use:

- [x] React
- [x] Vite
- [x] TypeScript
- [x] React Router
- [x] TanStack Query
- [x] Simple React state for local favorites
- [ ] Tailwind CSS or Chakra UI
- [ ] Framer Motion / Motion for animation

Preferred recommendation:

- Use Tailwind CSS if the priority is highly custom game-like UI.
- Use Chakra UI if the priority is faster familiar component development.

Current implementation note:

- The first scaffold uses plain CSS with CSS variables for custom theme tokens instead of Tailwind or Chakra. This keeps the initial wireframe lightweight and game-inspired while preserving the option to adopt Tailwind later.

### Phase 2 — Backend

Status: **Not started**

Use:

- [ ] NestJS
- [ ] PostgreSQL
- [ ] Prisma or TypeORM
- [ ] JWT/session auth later
- [ ] Optional Meilisearch later for search

### Phase 3 — Mobile

Status: **Not started**

Use:

- [ ] React Native
- [ ] Expo
- [ ] Reuse backend and shared types

Do not start mobile until the web UI direction is stable.

## MVP Scope

Build the frontend first with local static JSON data or a lightweight API adapter.

### MVP Pages

1. Home Dashboard
2. Character Archive
3. Character Detail
4. Lore Library
5. Lore Detail
6. Search / Command Palette
7. Favorites / Bookmarks

## Page Requirements

### 1. Home Dashboard

Purpose:

Give the app a strong first impression and game-like feeling.

Sections:

- Hero panel: “Irminsul Archive”
- Featured character card
- Featured lore topic
- Recently viewed entries
- Quick filters by element
- Quick filters by region
- Continue reading / bookmarked entries

UI direction:

- Dark fantasy archive style.
- Gold/blue/green accent colors.
- Glassy panels, parchment-like cards, subtle glowing borders.
- Background texture inspired by stars, ley lines, archive/library motifs.

### 2. Character Archive

Purpose:

Browse all characters visually.

Features:

- Character card grid.
- Search input.
- Filter by element.
- Filter by weapon.
- Filter by region.
- Filter by rarity.
- Sort by name / rarity / region.

Character card fields:

- Name
- Portrait or icon
- Element badge
- Weapon icon/name
- Region
- Rarity stars
- Short description

Interactions:

- Hover/focus animation.
- Click opens character detail.
- Favorite button.
- Keyboard navigable cards.

### 3. Character Detail

Purpose:

Show a character as a full codex entry.

Sections:

- Header with portrait, name, title, element, weapon, region, rarity.
- Overview.
- Profile details.
- Story summary.
- Talents summary.
- Constellation summary.
- Related characters.
- Related factions.
- Related lore entries.
- Source links.

Avoid full wiki copying. Use short summaries and source URLs.

### 4. Lore Library

Purpose:

Browse worldbuilding/lore concepts.

Categories:

- World
- Regions
- Factions
- Gods / Archons
- Abyss
- Celestia
- Irminsul
- Historical events
- Quests
- Artifacts / books

Features:

- Category filters.
- Spoiler-level tags.
- Related character chips.
- Related region chips.
- Bookmark button.

### 5. Lore Detail

Purpose:

Readable lore article page with source attribution.

Sections:

- Title
- Category
- Spoiler level
- Short summary
- Key points
- Related characters
- Related regions
- Related factions
- Source links

Writing style:

- Concise.
- Original wording.
- Avoid copying large external text.
- Link to deeper sources.

### 6. Search / Command Palette

Purpose:

Make the app feel fast and polished.

Shortcut:

- Cmd+K on macOS
- Ctrl+K on Windows/Linux

Search across:

- Characters
- Lore entries
- Factions
- Regions
- Weapons/artifacts later

Features:

- Fuzzy search.
- Keyboard navigation.
- Result groups.
- Quick actions:
  - Open character
  - Open lore
  - Toggle favorite
  - Go to region

This is a priority portfolio feature.

### 7. Favorites / Bookmarks

Purpose:

Give the app personal utility.

MVP storage:

- localStorage

Later backend storage:

- user account
- database persistence

Features:

- Favorite characters
- Bookmarked lore entries
- Reading progress later

## Suggested Visual Direction

Keywords:

- RPG codex
- magical archive
- ancient library
- star map
- ley lines
- elemental badges
- parchment + glassmorphism hybrid
- gold accents
- subtle animated particles

Avoid directly cloning exact HoYoverse UI. Build an inspired original interface.

### Layout style

- Left sidebar navigation on desktop.
- Bottom tab navigation possible later for mobile.
- Large card grid for character archive.
- Detail pages use hero header + tabbed content.
- Command palette overlays the current page.

### Color concept

Use CSS variables:

```css
:root {
  --bg-primary: #0d1117;
  --bg-panel: #151b24;
  --bg-panel-soft: rgba(255, 255, 255, 0.06);
  --text-primary: #f4efe2;
  --text-muted: #a9a397;
  --accent-gold: #d6b56d;
  --accent-blue: #6fb7ff;
  --accent-green: #7bd88f;
  --border-soft: rgba(214, 181, 109, 0.28);
}
```

Element colors can be approximated with custom variables:

```css
--element-anemo: #68d8c1;
--element-geo: #d6aa4f;
--element-electro: #b589ff;
--element-dendro: #8fd14f;
--element-hydro: #4fa8ff;
--element-pyro: #ff715b;
--element-cryo: #9de7ff;
```

## Data Model Draft

### Character

```ts
export type ElementType =
  | 'Anemo'
  | 'Geo'
  | 'Electro'
  | 'Dendro'
  | 'Hydro'
  | 'Pyro'
  | 'Cryo';

export type WeaponType =
  | 'Sword'
  | 'Claymore'
  | 'Polearm'
  | 'Bow'
  | 'Catalyst';

export type Character = {
  id: string;
  name: string;
  title?: string;
  element: ElementType;
  weapon: WeaponType;
  rarity: 4 | 5;
  region?: string;
  affiliation?: string;
  birthday?: string;
  iconUrl?: string;
  portraitUrl?: string;
  description?: string;
  sourceUrl?: string;
  relatedCharacterIds?: string[];
  relatedLoreIds?: string[];
};
```

### Lore Entry

```ts
export type LoreCategory =
  | 'World'
  | 'Region'
  | 'Faction'
  | 'Archon'
  | 'Abyss'
  | 'Celestia'
  | 'Irminsul'
  | 'Historical Event'
  | 'Quest'
  | 'Artifact'
  | 'Book';

export type SpoilerLevel = 'Low' | 'Medium' | 'High';

export type LoreEntry = {
  id: string;
  title: string;
  category: LoreCategory;
  spoilerLevel: SpoilerLevel;
  summary: string;
  keyPoints: string[];
  sourceUrls: string[];
  relatedCharacterIds?: string[];
  relatedRegionIds?: string[];
  relatedFactionIds?: string[];
};
```

### Favorite

```ts
export type FavoriteEntityType = 'character' | 'lore';

export type Favorite = {
  entityType: FavoriteEntityType;
  entityId: string;
  createdAt: string;
};
```

### Future Relationship Graph

```ts
export type Relationship = {
  id: string;
  fromType: 'character' | 'lore' | 'region' | 'faction';
  fromId: string;
  toType: 'character' | 'lore' | 'region' | 'faction';
  toId: string;
  relationType:
    | 'belongs_to'
    | 'appears_in'
    | 'related_to'
    | 'opposes'
    | 'member_of'
    | 'rules_over'
    | 'mentioned_in';
};
```

## Initial File Structure

```txt
src/
  app/
    App.tsx
    router.tsx
    providers.tsx
  assets/
  components/
    layout/
      AppShell.tsx
      Sidebar.tsx
      TopBar.tsx
    characters/
      CharacterCard.tsx
      CharacterGrid.tsx
      CharacterFilters.tsx
      CharacterHeader.tsx
    lore/
      LoreCard.tsx
      LoreFilters.tsx
      LoreArticle.tsx
    search/
      CommandPalette.tsx
      SearchResultItem.tsx
    ui/
      Badge.tsx
      Card.tsx
      IconButton.tsx
      SectionHeader.tsx
  data/
    characters.sample.ts
    lore.sample.ts
  features/
    favorites/
      favorites.store.ts
      favorites.types.ts
    search/
      search.utils.ts
  pages/
    HomePage.tsx
    CharacterArchivePage.tsx
    CharacterDetailPage.tsx
    LoreLibraryPage.tsx
    LoreDetailPage.tsx
    FavoritesPage.tsx
  styles/
    globals.css
    tokens.css
  types/
    character.ts
    lore.ts
```

## First Wireframe Tasks

Start with visual scaffolding, not backend.

### Task 1 — Create app shell

Build:

- [x] Full-page dark background.
- [x] Left sidebar.
- [x] Top bar.
- [x] Main content panel.
- [x] Responsive layout.

Navigation items:

- [x] Home
- [x] Characters
- [x] Lore
- [x] Favorites

### Task 2 — Create home dashboard wireframe

Build placeholder panels:

- [x] Hero title: Irminsul Archive
- [x] Featured Character
- [x] Featured Lore
- [x] Element quick filters
- [x] Recently Viewed

- [x] Use fake placeholder data.

### Task 3 — Create character archive wireframe

Build:

- [x] Filter bar.
- [x] Character card grid.
- [x] 8–12 sample character cards.
- [x] Element badges.
- [x] Rarity stars.

- [x] No API yet.

### Task 4 — Create character detail wireframe

Build:

- [x] Hero character header.
- [x] Tab-like sections:
  - Overview
  - Story
  - Talents
  - Relations
  - Sources

### Task 5 — Create lore library wireframe

Build:

- [x] Category filter chips.
- [x] Lore cards.
- [x] Spoiler badges.
- [x] Bookmark buttons.

### Task 6 — Create command palette

Build:

- [x] Cmd+K / Ctrl+K listener.
- [x] Overlay dialog.
- [x] Search sample characters and lore.
- [x] Keyboard navigation.
- [x] Enter opens selected item.

### Task 7 — Project structure

Build:

- [x] Separate `apps/web` frontend folder.
- [x] Reserve `apps/api` backend folder for future NestJS work.
- [x] Add npm workspace scripts from the repo root.
- [x] Keep backend unimplemented for Phase 1.

## MVP Acceptance Criteria

The first milestone is complete when:

- [x] App has a polished game-inspired layout.
- [x] Character archive page works with filters/search.
- [x] Character detail page works from route params.
- [x] Lore library page works with categories.
- [x] Command palette opens and navigates.
- [x] Favorites/bookmarks work in localStorage.
- [x] App is responsive enough for desktop and tablet.
- [x] Footer disclaimer exists.
- [x] No leaked/unreleased content is used.
- [x] Production build passes.
- [x] Lint passes.

## Development Rules for Codex

When implementing:

- Prefer small focused components.
- Keep types strict.
- Avoid any `any` unless unavoidable.
- Build UI with sample data first.
- Do not add backend until wireframe is stable.
- Do not use real copyrighted images unless source and usage are clear.
- For placeholders, use gradients, initials, icons, or local mock cards.
- Keep all external source URLs in data objects.
- Use accessible buttons and keyboard navigation.
- Make cards focusable.
- Ensure color contrast is readable.

## Suggested First Prompt for Codex

Use this after adding this file to the repo:

> Read AGENT.md and create the initial React + Vite + TypeScript wireframe for Irminsul Archive. Start with the app shell, sidebar, home dashboard, character archive grid, and sample data. Keep the design game-inspired but original, using CSS variables for theme tokens. Do not add backend yet.

## Future Enhancements

After the wireframe:

- Connect genshin.dev adapter.
- Add NestJS API.
- Add PostgreSQL models.
- Add auth.
- Add favorites sync.
- Add relationship graph.
- Add lore timeline.
- Add Enka.Network UID showcase lookup.
- Add React Native app with Expo.

## External References to Review

- HoYoverse fan-made content guidelines
- genshin.dev API / genshin.jmp.blue
- Genshin Impact Wiki copyright/license page
- Enka.Network API docs for future showcase features
