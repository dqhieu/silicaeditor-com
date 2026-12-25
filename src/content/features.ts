// What the app does today, from its README and release notes.
// `since` is the version that added a feature. 'next' is merged in dqhieu/Silica but not in a
// release yet: keep it off the page until the version that has it is out.
export type Feature = { id: string; title: string; text: string; since: string }

export const features: Feature[] = [
  { id: 'projects', since: '0.1.0', title: 'Projects', text: 'Open a folder and get a file tree that follows changes on disk and dims what .gitignore excludes.' },
  { id: 'quick-open', since: '0.1.0', title: 'Quick Open', text: 'Jump to any file with fuzzy matching, or straight to a line with main.swift:42.' },
  { id: 'find-replace', since: '0.11.0', title: 'Find and replace in project', text: 'Search the text of every file, then replace one match, one file’s, or all of them.' },
  { id: 'git', since: '0.8.0', title: 'Git, built in', text: 'Review diffs inline or side by side, stage single changes, commit, push, switch branches, stash and resolve conflicts.' },
  { id: 'terminal', since: '0.5.0', title: 'A terminal under the editor', text: 'Your shell in the project’s folder, on libghostty. ⌘-click a path to open the file at its line.' },
  { id: 'split-panes', since: '0.9.0', title: 'Split panes', text: 'Split right or down as often as you like. Each pane has its own tabs, and tabs drag between them.' },
  { id: 'carets', since: '0.10.0', title: 'Multiple carets', text: 'Add carets above or below and type at all of them, in one undo step.' },
  { id: 'folding', since: '0.11.0', title: 'Code folding', text: 'A ribbon beside the line numbers shows how blocks nest. Click it to fold one.' },
  { id: 'syntax', since: '0.1.0', title: '27 languages', text: 'Syntax highlighting from Swift, TypeScript and Python to Rust, Go, Dart and diffs.' },
  { id: 'themes', since: '0.1.0', title: 'Nine color themes', text: 'Each with a light and a dark palette.' },
  { id: 'preview', since: '0.4.0', title: 'Markdown, HTML and CSV previews', text: 'See Markdown rendered, HTML as a browser shows it, and CSV as a table, with your unsaved changes.' },
  { id: 'diagrams', since: '0.11.0', title: 'Sequence diagrams', text: 'Mermaid sequence diagrams are drawn right in the Markdown preview.' },
  { id: 'media', since: '0.4.0', title: 'Images, PDFs and video', text: 'They open in tabs beside your code.' },
  { id: 'keybinds', since: '0.8.0', title: 'Your keybinds', text: 'Start from the Silica, VS Code or Xcode preset, and record your own for any command.' },
  { id: 'cli', since: '0.8.0', title: 'Opens from the terminal', text: 'silica . opens the current folder as a project.' },
  { id: 'side-by-side', since: 'next', title: 'Write and preview side by side', text: 'A Markdown file and its preview scroll together as you type.' },
  { id: 'outline', since: 'next', title: 'Outline and file info', text: 'A right sidebar lists headings, types and functions, and the file’s details.' },
  { id: 'wikilinks', since: 'next', title: 'Wikilinks', text: 'Click a [[note]] in a Markdown preview to go to that file.' },
  { id: 'callouts', since: 'next', title: 'Callouts', text: 'GitHub alerts and Obsidian callouts show in color, and fold.' },
]
