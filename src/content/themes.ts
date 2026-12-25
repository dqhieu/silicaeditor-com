// The app's nine color themes, copied from Silica/Editor/Syntax/SyntaxTheme.swift in dqhieu/Silica.
export type Palette = Record<'keyword' | 'type' | 'string' | 'number' | 'comment' | 'function' | 'variable' | 'link' | 'inserted' | 'deleted', string> &
  Partial<Record<'attribute' | 'preprocessor', string>>

export type Theme = { id: string; name: string; light: Palette; dark: Palette }

export const themes: Theme[] = [
  {
    id: 'one',
    name: 'Atom One',
    light: { keyword: '#A626A4', type: '#C18401', string: '#50A14F', number: '#986801', comment: '#A0A1A7', function: '#4078F2', variable: '#E45649', link: '#0184BC', inserted: '#50A14F', deleted: '#E45649' },
    dark: { keyword: '#C678DD', type: '#E5C07B', string: '#98C379', number: '#D19A66', comment: '#9DA5B3', function: '#61AFEF', variable: '#E06C75', link: '#56B6C2', inserted: '#98C379', deleted: '#E06C75' },
  },
  {
    id: 'github',
    name: 'GitHub',
    light: { keyword: '#CF222E', type: '#953800', string: '#0A3069', number: '#0550AE', comment: '#6E7781', function: '#8250DF', variable: '#116329', link: '#0969DA', inserted: '#1A7F37', deleted: '#CF222E' },
    dark: { keyword: '#FF7B72', type: '#FFA657', string: '#A5D6FF', number: '#79C0FF', comment: '#8B949E', function: '#D2A8FF', variable: '#7EE787', link: '#58A6FF', inserted: '#3FB950', deleted: '#F85149' },
  },
  {
    id: 'xcode',
    name: 'Xcode',
    light: { keyword: '#AC3261', type: '#853CC1', string: '#B33421', number: '#286DAB', comment: '#606578', function: '#265C52', variable: '#2C7290', link: '#1146B3', inserted: '#248A3D', deleted: '#D70015', attribute: '#AC3261', preprocessor: '#805F24' },
    dark: { keyword: '#ED80A8', type: '#C793F7', string: '#EF8772', number: '#DE9F2E', comment: '#A2AAC4', function: '#479F92', variable: '#4CC1F5', link: '#5B8EDD', inserted: '#30D158', deleted: '#FF453A', attribute: '#ED80A8', preprocessor: '#DE9F2E' },
  },
  {
    id: 'solarized',
    name: 'Solarized',
    light: { keyword: '#859900', type: '#B58900', string: '#2AA198', number: '#D33682', comment: '#93A1A1', function: '#268BD2', variable: '#CB4B16', link: '#6C71C4', inserted: '#859900', deleted: '#DC322F', preprocessor: '#CB4B16' },
    dark: { keyword: '#859900', type: '#B58900', string: '#2AA198', number: '#D33682', comment: '#839496', function: '#268BD2', variable: '#CB4B16', link: '#6C71C4', inserted: '#859900', deleted: '#DC322F', preprocessor: '#CB4B16' },
  },
  {
    id: 'catppuccin',
    name: 'Catppuccin',
    light: { keyword: '#8839EF', type: '#DF8E1D', string: '#40A02B', number: '#FE640B', comment: '#7C7F93', function: '#1E66F5', variable: '#E64553', link: '#209FB5', inserted: '#40A02B', deleted: '#D20F39', attribute: '#DF8E1D', preprocessor: '#EA76CB' },
    dark: { keyword: '#CBA6F7', type: '#F9E2AF', string: '#A6E3A1', number: '#FAB387', comment: '#9399B2', function: '#89B4FA', variable: '#EBA0AC', link: '#74C7EC', inserted: '#A6E3A1', deleted: '#F38BA8', attribute: '#F9E2AF', preprocessor: '#F5C2E7' },
  },
  {
    id: 'gruvbox',
    name: 'Gruvbox',
    light: { keyword: '#9D0006', type: '#B57614', string: '#79740E', number: '#8F3F71', comment: '#928374', function: '#427B58', variable: '#076678', link: '#076678', inserted: '#79740E', deleted: '#9D0006', attribute: '#AF3A03', preprocessor: '#AF3A03' },
    dark: { keyword: '#FB4934', type: '#FABD2F', string: '#B8BB26', number: '#D3869B', comment: '#A89984', function: '#8EC07C', variable: '#83A598', link: '#83A598', inserted: '#B8BB26', deleted: '#FB4934', attribute: '#FE8019', preprocessor: '#FE8019' },
  },
  {
    id: 'tokyoNight',
    name: 'Tokyo Night',
    light: { keyword: '#9854F1', type: '#007197', string: '#587539', number: '#B15C00', comment: '#848CB5', function: '#2E7DE9', variable: '#F52A65', link: '#007197', inserted: '#587539', deleted: '#F52A65', attribute: '#8C6C3E' },
    dark: { keyword: '#BB9AF7', type: '#2AC3DE', string: '#9ECE6A', number: '#FF9E64', comment: '#8089B3', function: '#7AA2F7', variable: '#F7768E', link: '#7DCFFF', inserted: '#9ECE6A', deleted: '#F7768E', attribute: '#E0AF68' },
  },
  {
    id: 'rosePine',
    name: 'Rosé Pine',
    light: { keyword: '#286983', type: '#56949F', string: '#EA9D34', number: '#B4637A', comment: '#9893A5', function: '#D7827E', variable: '#907AA9', link: '#56949F', inserted: '#286983', deleted: '#B4637A' },
    dark: { keyword: '#3E8FB0', type: '#9CCFD8', string: '#F6C177', number: '#EB6F92', comment: '#908CAA', function: '#EBBCBA', variable: '#C4A7E7', link: '#9CCFD8', inserted: '#3E8FB0', deleted: '#EB6F92' },
  },
  {
    id: 'dracula',
    name: 'Dracula',
    light: { keyword: '#A3144D', type: '#036A96', string: '#846E15', number: '#644AC9', comment: '#6C664B', function: '#14710A', variable: '#A34D14', link: '#036A96', inserted: '#14710A', deleted: '#CB3A2A' },
    dark: { keyword: '#FF79C6', type: '#8BE9FD', string: '#F1FA8C', number: '#BD93F9', comment: '#8A96C4', function: '#50FA7B', variable: '#FFB86C', link: '#8BE9FD', inserted: '#50FA7B', deleted: '#FF5555' },
  },
]
