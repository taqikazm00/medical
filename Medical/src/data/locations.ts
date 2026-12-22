export type ServedState = { code: string; name: string; medicaid: string; headOffice?: boolean }

// The states Keystone serves. Add or remove a line and the map, footer, chat and pages all follow.
export const servedStates: ServedState[] = [
  { code: 'MS', name: 'Mississippi', medicaid: 'Mississippi Medicaid', headOffice: true },
]

// Tile map of the U.S.: one row per line, two characters per tile.
export const mapRows = [
  'AK..................ME',
  '..........WI......VTNH',
  'WAIDMTNDMNILMI..NYMA..',
  'ORNVWYSDIAINOHPANJCTRI',
  'CAUTCONEMOKYWVVAMDDE..',
  '..AZNMKSARTNNCSCDC....',
  '......OKLAMSALGA......',
  'HI....TX........FL....',
].map((row) => row.match(/../g)!)
