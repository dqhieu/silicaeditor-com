// Keybinds of the app's three presets in 0.12.0, copied from Silica/Keybinds/Presets in dqhieu/Silica.
// An empty list means the preset leaves that command without a keybind.

export const presets = [
  { id: 'silica', name: 'Silica' },
  { id: 'vscode', name: 'VS Code' },
  { id: 'xcode', name: 'Xcode' },
] as const

export type PresetId = (typeof presets)[number]['id']

export type Shortcut = { id: string; title: string; keys: Record<PresetId, string[]> }

export const shortcuts: Shortcut[] = [
  { id: 'quick_open', title: 'Quick Open', keys: { silica: ['⌘', 'P'], vscode: ['⌘', 'P'], xcode: ['⇧', '⌘', 'O'] } },
  { id: 'find_in_project', title: 'Find in Project', keys: { silica: ['⇧', '⌘', 'F'], vscode: ['⇧', '⌘', 'F'], xcode: ['⇧', '⌘', 'F'] } },
  { id: 'source_control', title: 'Source Control', keys: { silica: ['⌃', '⇧', 'G'], vscode: ['⌃', '⇧', 'G'], xcode: ['⌃', '⇧', 'G'] } },
  { id: 'filter_tree_files', title: 'Filter Files', keys: { silica: ['⌥', '⌘', 'J'], vscode: ['⌥', '⌘', 'J'], xcode: ['⌥', '⌘', 'J'] } },
  { id: 'go_to_line', title: 'Go to Line', keys: { silica: ['⌘', 'L'], vscode: ['⌃', 'G'], xcode: ['⌘', 'L'] } },
  { id: 'toggle_preview', title: 'Toggle Preview', keys: { silica: ['⇧', '⌘', 'V'], vscode: ['⇧', '⌘', 'V'], xcode: ['⌥', '⌘', '⏎'] } },
  { id: 'toggle_side_by_side_preview', title: 'Toggle Editor and Preview Side by Side', keys: { silica: ['⌥', '⇧', '⌘', 'V'], vscode: ['⌥', '⇧', '⌘', 'V'], xcode: ['⌥', '⇧', '⌘', 'V'] } },
  { id: 'toggle_sidebar', title: 'Toggle Left Sidebar', keys: { silica: ['⌃', '⌘', 'S'], vscode: ['⌘', 'B'], xcode: ['⌘', '0'] } },
  { id: 'toggle_right_sidebar', title: 'Toggle Right Sidebar', keys: { silica: ['⌥', '⌘', 'B'], vscode: ['⌥', '⌘', 'B'], xcode: ['⌥', '⌘', '0'] } },
  { id: 'toggle_terminal', title: 'Toggle Terminal', keys: { silica: ['⌃', '`'], vscode: ['⌃', '`'], xcode: ['⇧', '⌘', 'Y'] } },
  { id: 'new_terminal', title: 'New Terminal', keys: { silica: ['⌃', '⇧', '`'], vscode: ['⌃', '⇧', '`'], xcode: ['⇧', '⌘', 'C'] } },
  { id: 'clear_terminal', title: 'Clear Terminal', keys: { silica: ['⌘', 'K'], vscode: ['⌘', 'K'], xcode: ['⌘', 'K'] } },
  { id: 'select_next_tab', title: 'Select Next Tab', keys: { silica: ['⌃', 'Tab'], vscode: ['⌥', '⌘', '→'], xcode: ['⇧', '⌘', ']'] } },
  { id: 'select_previous_tab', title: 'Select Previous Tab', keys: { silica: ['⌃', '⇧', 'Tab'], vscode: ['⌥', '⌘', '←'], xcode: ['⇧', '⌘', '['] } },
  { id: 'split_right', title: 'Split Right', keys: { silica: ['⌘', 'D'], vscode: ['⌘', '\\'], xcode: ['⌃', '⌘', 'T'] } },
  { id: 'split_down', title: 'Split Down', keys: { silica: ['⇧', '⌘', 'D'], vscode: ['⌥', '⌘', '\\'], xcode: ['⌃', '⌥', '⌘', 'T'] } },
  { id: 'focus_next_pane', title: 'Focus Next Pane', keys: { silica: ['⌥', '⌘', '→'], vscode: ['⌃', '⌘', '→'], xcode: ['⌥', '⌘', '→'] } },
  { id: 'focus_previous_pane', title: 'Focus Previous Pane', keys: { silica: ['⌥', '⌘', '←'], vscode: ['⌃', '⌘', '←'], xcode: ['⌥', '⌘', '←'] } },
  { id: 'close_pane', title: 'Close Pane', keys: { silica: ['⌃', '⌘', 'W'], vscode: ['⌃', '⌘', 'W'], xcode: ['⌃', '⌘', 'W'] } },
  { id: 'toggle_comment', title: 'Toggle Comment', keys: { silica: ['⌘', '/'], vscode: ['⌘', '/'], xcode: ['⌘', '/'] } },
  { id: 'move_line_up', title: 'Move Line Up', keys: { silica: ['⌥', '↑'], vscode: ['⌥', '↑'], xcode: ['⌥', '⌘', '['] } },
  { id: 'move_line_down', title: 'Move Line Down', keys: { silica: ['⌥', '↓'], vscode: ['⌥', '↓'], xcode: ['⌥', '⌘', ']'] } },
  { id: 'duplicate_line_up', title: 'Duplicate Line Up', keys: { silica: ['⌥', '⇧', '↑'], vscode: ['⌥', '⇧', '↑'], xcode: ['⌥', '⇧', '↑'] } },
  { id: 'duplicate_line_down', title: 'Duplicate Line Down', keys: { silica: ['⌥', '⇧', '↓'], vscode: ['⌥', '⇧', '↓'], xcode: ['⌥', '⇧', '↓'] } },
  { id: 'add_caret_above', title: 'Add Caret Above', keys: { silica: ['⌥', '⌘', '↑'], vscode: ['⌥', '⌘', '↑'], xcode: ['⌃', '⇧', '↑'] } },
  { id: 'add_caret_below', title: 'Add Caret Below', keys: { silica: ['⌥', '⌘', '↓'], vscode: ['⌥', '⌘', '↓'], xcode: ['⌃', '⇧', '↓'] } },
  { id: 'toggle_invisibles', title: 'Show Invisible Characters', keys: { silica: ['⌥', '⌘', 'I'], vscode: ['⌥', '⌘', 'I'], xcode: ['⌥', '⌘', 'I'] } },
  { id: 'toggle_word_wrap', title: 'Toggle Word Wrap', keys: { silica: ['⌥', 'Z'], vscode: ['⌥', 'Z'], xcode: ['⌥', 'Z'] } },
  { id: 'increase_font_size', title: 'Increase Font Size', keys: { silica: ['⌘', '+'], vscode: ['⌘', '+'], xcode: ['⌘', '+'] } },
  { id: 'decrease_font_size', title: 'Decrease Font Size', keys: { silica: ['⌘', '-'], vscode: ['⌘', '-'], xcode: ['⌘', '-'] } },
  { id: 'reset_font_size', title: 'Reset Font Size', keys: { silica: ['⌘', '0'], vscode: ['⌃', '⌘', '0'], xcode: ['⌃', '⌘', '0'] } },
]
