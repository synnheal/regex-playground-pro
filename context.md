Regex Playground Pro — Implementation Plan
Context

Portfolio project: playground regex “pro” :

Tester une regex sur un texte

Surlignage des matches

Capture groups (avec noms) + preview des groupes

Cheatsheet intégrée (syntaxe + exemples)
Bonus :

Presets (email, logs, dates…)

Export snippet (JS/TS/Python/Go, etc.)

Stack (cohérent avec tes apps) :

Next.js App Router + React + TypeScript

Tailwind + shadcn/ui

next-intl (EN/FR) + next-themes

State: Zustand

Editor: CodeMirror 6 (idéal) ou Monaco (plus lourd)

Parsing: natif RegExp (JS) + fallback “safe mode”

Export: templates snippets (string) + copy/download

Project Structure

regex-playground-pro/
├── src/
│ ├── app/
│ │ ├── [locale]/
│ │ │ ├── layout.tsx # NextIntlClientProvider + ThemeProvider
│ │ │ ├── page.tsx # Home: playground directly
│ │ │ └── presets/page.tsx # Optional: preset gallery
│ │ ├── layout.tsx
│ │ └── globals.css
│ ├── components/
│ │ ├── ui/ # shadcn
│ │ ├── layout/ # Header, AppShell
│ │ ├── editor/ # RegexEditor, TextEditor, EditorToolbar
│ │ ├── results/ # MatchHighlighter, MatchList, GroupViewer
│ │ ├── cheatsheet/ # CheatsheetPanel, TokenExamples
│ │ ├── presets/ # PresetPicker, PresetCard
│ │ ├── export/ # ExportSnippetDialog
│ │ └── shared/ # Toasts, LanguageToggle, ThemeToggle
│ ├── stores/
│ │ ├── playground-store.ts # regex, flags, text, mode, selected match
│ │ ├── presets-store.ts # builtin presets + user presets
│ │ └── ui-store.ts # split panes, theme, font size
│ ├── lib/
│ │ ├── regex/
│ │ │ ├── engine.ts # compile/run + timeouts/guards
│ │ │ ├── highlight.ts # convert matches -> ranges
│ │ │ ├── explain.ts # lightweight regex explainer (optional)
│ │ │ └── presets.ts # preset definitions
│ │ ├── export/
│ │ │ ├── snippets.ts # templates by language
│ │ │ └── format.ts # escape helpers
│ │ └── utils/
│ │ ├── debounce.ts
│ │ ├── clamp.ts
│ │ └── storage.ts # localStorage for prefs/presets
│ ├── hooks/
│ │ ├── useDebouncedValue.ts
│ │ ├── useSplitPane.ts
│ │ └── useKeyboardShortcuts.ts
│ └── types/
│ ├── results.ts # Match, Group, Range
│ ├── presets.ts
│ └── export.ts
├── messages/
│ ├── en.json
│ └── fr.json
├── middleware.ts
└── next.config.ts

Key Architecture Decisions
1) Matching engine “safe”

Problème classique : certaines regex peuvent “geler” (catastrophic backtracking).
En JS, tu ne peux pas interrompre RegExp.exec proprement sur le même thread.

✅ Solution portfolio-friendly :

Exécuter le matching dans un Web Worker

Appliquer un timeout (ex: 200ms–500ms) :

si timeout → “Regex too slow / possible catastrophic backtracking”

Bonus : limiter taille de texte (ex: 200k chars) ou chunker.

2) Surlignage performant

Ne pas rerender le texte en HTML complet si très long.

Approche simple et clean :

Utiliser CodeMirror pour le texte input et appliquer des decorations (ranges).

Sinon (sans CM) :

render preview séparée “highlighted view” + virtualisation (plus dur).

3) Données résultats

Modèle:

matches: {index, length, text, groups: [{name?, value, start, end}] }[]

selectedMatchIndex

flags (g, i, m, s, u, y, d)

4) Presets = objets versionnés

Un preset contient :

name (i18n key)

pattern

flags

sample text

description + tips

5) Export snippet

Générer du code prêt à copier :

JS / TS (RegExp + matchAll)

Python (re.finditer)

Go (regexp.MustCompile)

Java (Pattern/Matcher) (option)

Implementation Phases
Phase 1 — Foundation

Scaffold Next.js + Tailwind + shadcn/ui + TS

Install deps: zustand, next-intl, next-themes, codemirror, zod

Setup i18n + theme

Layout: split panes (Regex/Flags en haut, Text à gauche, Results à droite)

Basic store: regex pattern, flags, text, selected match

Debounced run (300ms) + immediate run on Ctrl+Enter

DoD

On tape pattern + texte → liste de matches s’affiche.

Phase 2 — Matching Engine + Groups

engine.ts (main thread version simple)

compile regex, try/catch invalid patterns

run matches via matchAll (si flag g) ou exec loop

capture groups (index + named)

Results panel:

MatchList (match #, index, snippet)

GroupViewer (pour match sélectionné)

DoD

Les groupes s’affichent (y compris named groups (?<name>...)).

Phase 3 — Highlighting

CodeMirror TextEditor avec decorations

highlight.ts:

matches → ranges

styling: match highlight + selected match highlight

Click-to-select:

cliquer un match dans la liste → scroll/selection dans l’éditeur

DoD

Les matches sont surlignés dans le texte, sélection synchronisée.

Phase 4 — Safe mode (Worker + timeout)

Créer regex-worker.ts

reçoit {pattern, flags, text}

renvoie {matches} ou {error} ou {timeout}

engine.ts côté UI:

postMessage + race timeout

cancellation token (ignore outdated responses)

UI:

banner “Timed out” + suggestion (éviter .* gourmand, utiliser quantifiers non-greedy)

DoD

Une regex “dangereuse” ne freeze pas l’UI.

Phase 5 — Cheatsheet

CheatsheetPanel:

sections: anchors, char classes, quantifiers, groups, lookarounds

exemples cliquables “Insert”

Mini preview:

quand tu survoles un token, montre exemple

DoD

Click sur item -> insère dans pattern au curseur.

Phase 6 — Bonus Presets

presets.ts (built-in):

Email

Date (ISO, FR)

Log lines (level + timestamp)

URL basic

UUID

PresetPicker:

apply preset → remplit pattern/flags/text

User presets (option):

save current as preset (localStorage)

DoD

Choisir “Email” -> matches immédiats sur sample text.

Phase 7 — Bonus Export snippet

snippets.ts templates:

JS: const re = /.../flags; [...text.matchAll(re)]

TS: typing + RegExpMatchArray

Python: re.finditer(r"...", text)

Go: regexp.MustCompile("...")

Escaping helpers:

regex literal JS vs string (si /.../ contient /)

raw strings Python

ExportSnippetDialog:

language selector + copy + download .txt

DoD

Export copie un snippet correct (pattern/flags/text variable placeholders).

Phase 8 — Polish

Keyboard shortcuts:

Ctrl+Enter run

Ctrl+/ toggle cheatsheet

Alt+N next match

Performance:

limit text length with warning

debounce + worker cancellation

UX:

error states propres (invalid flag, invalid pattern)

toggle “global” on/off (ajoute/retire g)

Verification Checklist

App démarre, EN/FR + dark mode ok

Pattern invalide → erreur claire (sans crash)

Named groups affichés correctement

Highlight matches dans texte

Click match → scroll + sélection

Worker safe mode:

regex lente → timeout banner

UI reste fluide

Cheatsheet insert au curseur

Presets appliquent pattern/flags/text

Export snippet correspond au pattern/flags choisis

Risques techniques (et parades)
1) Catastrophic backtracking

Worker + timeout (obligatoire pour “pro”)

Option “safe suggestions” (ex: utiliser [^] au lieu de .* ou quantifiers non-greedy)

2) Highlight sur texte énorme

limiter taille (ex 200k) + warning

decorations only (CodeMirror) + pas de HTML re-render complet

3) Incompatibilité features regex

Les lookbehind ne marchent pas partout selon runtime

Afficher “Feature not supported” si compilation échoue

4) Snippet escaping

JS regex literal fragile (slash) → fallback string constructor

Python raw string attention aux \ finaux

“Portfolio narrative” (pitch)

Regex Playground Pro combine un moteur de test regex, un surlignage interactif, l’inspection des capture groups, une cheatsheet actionnable, des presets (email/logs/dates) et un export de snippets multi-langages — avec un mode safe via Web Worker + timeout pour éviter les regex qui bloquent l’UI.