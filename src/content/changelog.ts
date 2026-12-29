// The Changelog page, newest release first, shortened from the release notes on GitHub.
// Add an entry here when a version ships. `visual` picks a picture in
// src/components/changelog/Visual.astro; text between backticks is set as code.
export type Kind = 'new' | 'improved' | 'fixed'

export type Release = {
  version: string
  /** The day it was published, as YYYY-MM-DD. */
  date: string
  title?: string
  summary?: string
  visual?: 'single' | 'markdown' | 'folding' | 'carets' | 'split' | 'git' | 'brew' | 'borders' | 'terminal' | 'files' | 'first'
  changes: Partial<Record<Kind, string[]>>
}

// What is merged but not out yet. Set it to null when it ships.
export const unreleased: { text: string; commit: string } | null = null

export const releases: Release[] = [
  {
    version: '0.13.0',
    date: '2026-12-29',
    title: 'No project needed',
    summary: 'Open a single file or jot down a quick note in a small window of its own. The file tree stays out of the way.',
    visual: 'single',
    changes: {
      new: [
        'A file outside your open projects and Git repositories opens in a small window of its own. Files opened together share one.',
        'Quick notes: New File works with no project open, and asks where to keep the note when you save it.',
        'Files you opened on their own are in the recents, beside your projects.',
        'Double-click the title bar to zoom or minimize the window, as set in System Settings.',
      ],
      improved: [
        'The right sidebar opens on File Info, until you pick Outline in a project.',
        'The cursor stays where it was after Save As.',
      ],
      fixed: ['The first rule of a `.gitignore` saved with a byte order mark is no longer skipped.'],
    },
  },
  {
    version: '0.12.0',
    date: '2026-12-25',
    title: 'Markdown, side by side',
    summary: 'Write on one side and read on the other, scrolling together. A new sidebar on the right holds the outline and file info.',
    visual: 'markdown',
    changes: {
      new: [
        'Markdown and its preview in one pane with ⌥⇧⌘V. Scrolling one scrolls the other.',
        'A right sidebar with ⌥⌘B. Outline lists a file’s headings, or its types and functions, and goes to one with a click.',
        'File Info: size, dates, tags, permissions, encoding and word count, or the dimensions, pages or duration of media.',
        'Wikilinks such as `[[note]]` and `[[note#Heading]]` open other files in the project from the preview.',
        'GitHub alerts and Obsidian callouts show in color in the preview, with titles of their own, and can fold.',
      ],
      improved: [
        'Tasks inside a quote have checkboxes in the Markdown preview.',
        'The buttons for source, preview and changes light up under the pointer.',
      ],
      fixed: ['Hints show up when you point at a button, where many often never did.'],
    },
  },
  {
    version: '0.11.0',
    date: '2026-12-23',
    title: 'Fold it, replace it everywhere',
    summary: 'A ribbon beside the line numbers shows how blocks nest and folds them with a click. Find in Project learned to replace.',
    visual: 'folding',
    changes: {
      new: [
        'Code folding, from a ribbon beside the line numbers. Moving to folded text opens it.',
        'Replace in Project: one match, every match in a file, or every match in the project.',
        'Mermaid sequence diagrams are drawn in the Markdown preview, in light and dark.',
      ],
      improved: [
        'The arrow keys pass over folders in the file tree, and open files in a single tab as they reach them.',
        'Markdown files open the way you last viewed them, as source or preview.',
        'A name and a line in Quick Open, such as `main.swift:42`, scrolls there even if the file wasn’t open.',
      ],
      fixed: ['CSV files with a very wide header and many short rows no longer stall the preview.'],
    },
  },
  {
    version: '0.10.0',
    date: '2026-12-13',
    title: 'Type in many places at once',
    summary: 'Put a caret on the next line up or down, and type, paste or delete at all of them in one undo step.',
    visual: 'carets',
    changes: {
      new: [
        'Multiple carets with ⌥⌘↑ and ⌥⌘↓. Accents, dead keys and input methods work at every one.',
        'Show invisible characters with ⌥⌘I: spaces, tabs and line ends in light gray.',
      ],
      improved: ['A project inside a repository follows the `.gitignore` files above it too.'],
      fixed: ['Minified files open in a second or two, where they could freeze the app for minutes.'],
    },
  },
  {
    version: '0.9.1',
    date: '2026-11-28',
    changes: {
      improved: ['⌃Tab and ⌃⇧Tab are free to use in your own keybinds.'],
      fixed: ['No more crash from the macOS window tab bar, which Silica’s windows no longer show.'],
    },
  },
  {
    version: '0.9.0',
    date: '2026-11-23',
    title: 'Side by side, as often as you like',
    summary: 'Split the editor right or down into panes, each with its own tabs, cursor and place in the file.',
    visual: 'split',
    changes: {
      new: [
        'Split Right with ⌘D and Split Down with ⇧⌘D. Drag tabs between panes, and the line between them to resize.',
        '⌥-click a file in the tree to open it in a pane of its own.',
        'The layout comes back when you reopen the project.',
        'A warning when a file with unsaved edits changes on disk, with Revert and Keep My Edits.',
      ],
      fixed: ['The view stays still when you type far down in a long file.'],
    },
  },
  {
    version: '0.8.0',
    date: '2026-11-21',
    title: 'Git, built right in',
    summary:
      'A Source Control panel that covers the whole loop, from the first diff to the push, plus keybinds you can make your own.',
    visual: 'git',
    changes: {
      new: [
        'Source Control panel: changed files carry a letter in the tree and the status bar names the branch.',
        'Diffs inline or side by side, with the words that changed marked. Stage whole files or single changes.',
        'Commit, amend or undo the last commit. Fetch, pull and push.',
        'Search, switch, create, merge, rename and delete branches. Discard or stash changes.',
        'Continue or abort a stopped merge or rebase, and accept either side of a conflict in the editor.',
        'Branch and file history, and Line Blame in the View menu.',
        'Keybinds you can change, with Xcode and VS Code presets saved as `.silicakb` files.',
        'The `silica` command opens a folder or file from the terminal.',
      ],
      improved: [
        'The editor cursor follows light and dark mode.',
        'Keybinds read through your keyboard layout, including dead keys and non-Latin layouts.',
      ],
      fixed: ['Quick Open no longer resets its keyboard selection when you press Return.'],
    },
  },
  {
    version: '0.7.0',
    date: '2026-11-18',
    title: 'Brewed, and easier to find things',
    visual: 'brew',
    changes: {
      new: ['Install Silica with Homebrew.', 'Copy Relative Path in the editor tab’s menu.'],
      improved: [
        'Find highlights its matches on every search, not only the first.',
        'The first lines stay in view when the find bar opens.',
        'Tracked dotfiles such as .github are no longer dimmed in a git repository.',
      ],
      fixed: ['The sidebar and editor stay inside a narrow window.'],
    },
  },
  {
    version: '0.6.0',
    date: '2026-11-16',
    title: 'Now on macOS 15, glass optional',
    summary:
      'Silica opens on macOS 15 and later. Liquid Glass stays on macOS 26; everywhere else, and for anyone who’d rather, the cards get a plain border.',
    visual: 'borders',
    changes: {
      new: [
        'Runs on macOS 15 and later.',
        'Dart syntax highlighting.',
        'Turn the glass effect off, and choose a translucent or opaque window background.',
      ],
      improved: ['Settings rebuilt with a sidebar and grouped forms.', 'The Markdown preview fills the width of its pane.'],
      fixed: ['A double-click in a preview no longer switches to the source.'],
    },
  },
  {
    version: '0.5.0',
    date: '2026-11-15',
    title: 'A terminal under the editor',
    summary:
      'Press ⌃` and your shell opens in the project’s folder, in a card of its own. It runs on libghostty, the terminal emulator inside Ghostty.',
    visual: 'terminal',
    changes: {
      new: [
        'A terminal under the editor, shown and hidden from the title bar.',
        'Open several terminals, each in a tab of the card, and drag the tabs to reorder them.',
        'Recent projects on the welcome window show their Finder icons.',
      ],
      improved: ['The terminal’s text starts right under its header.'],
    },
  },
  {
    version: '0.4.0',
    date: '2026-11-13',
    title: 'Opens more than code',
    summary: 'HTML, CSV, PDF, video and animated images now open in tabs of their own, beside the code that uses them.',
    visual: 'files',
    changes: {
      new: [
        'HTML preview alongside Markdown, with the page’s own files.',
        'CSV and TSV files preview as a table.',
        'PDFs open in the editor, and a protected one asks for its password.',
        'Video files play, and animated GIFs move.',
        'Diff and patch files are highlighted.',
        'Folders show Finder’s icons. Drag files and folders out of the sidebar to other apps.',
        'Close a tab with a middle click, or reveal its file in the explorer.',
        'A setting for the sidebar’s font size.',
      ],
      improved: ['Sidebar buttons highlight on hover. Previews render in the background.'],
    },
  },
  {
    version: '0.3.0',
    date: '2026-11-12',
    title: 'Tabs and trees that keep their place',
    changes: {
      new: [
        'Select Next Tab and Select Previous Tab, on ⌃Tab and ⌃⇧Tab.',
        'Scroll the tab bar with the mouse wheel.',
        'Parent folders stay pinned at the top while the file tree scrolls.',
      ],
      improved: [
        'The active tab stays in view when the tab bar resizes, and the row fades at its ends.',
        'The minimap is hidden by default.',
      ],
    },
  },
  {
    version: '0.2.0',
    date: '2026-11-10',
    title: 'Drag your tabs around',
    changes: {
      new: ['Drag editor tabs to reorder them. The tab bar scrolls as you drag past its ends.'],
      fixed: [
        'A tab drag no longer moves the window, and ends cleanly when its tab goes away.',
        'The file tree’s selection highlight stays grey.',
      ],
    },
  },
  {
    version: '0.1.1',
    date: '2026-11-09',
    changes: { improved: ['Runs on macOS 26.0, not just later point releases.', 'A styled window for the DMG.'] },
  },
  { version: '0.1.0', date: '2026-11-09', visual: 'first', changes: {} },
]
