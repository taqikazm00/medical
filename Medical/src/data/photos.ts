import type { ArtName } from '../components/PhotoArt'

// Photos are served by Unsplash under its free licence (commercial use allowed).
// To use your own picture, set `src` to a file in /public, for example '/my-office.jpg'.
export type PhotoInfo = { id?: string; src?: string; alt: string; focus?: string; art: ArtName }

export const photos = {
  hero: { art: 'arches', id: 'photo-1666214277657-e60f05c40b04', alt: 'Two doctors reviewing results together at a desk', focus: '78% 35%' },
  screen: { art: 'coding', id: 'photo-1666214280429-d3985e2ef0b4', alt: 'Two doctors talking through a case at a computer', focus: '82% 40%' },
  desk: { art: 'cycle', id: 'photo-1758691461888-b74515208d7a', alt: 'A doctor working at his computer', focus: '66% 40%' },
  chart: { art: 'denial', id: 'photo-1758691461990-03b49d969495', alt: 'A doctor reviewing a printed form with a patient' },
  physician: { art: 'credential', id: 'photo-1758691463582-11aea602cd4a', alt: 'A smiling doctor with a stethoscope', focus: '58% 30%' },
  clipboard: { art: 'notes', id: 'photo-1758691462814-485c3672e447', alt: 'A doctor writing on a clipboard' },
  handover: { art: 'review', id: 'photo-1666886573553-6548db92db79', alt: 'A doctor and a nurse checking a record on a tablet', focus: '62% 30%' },
  visit: { art: 'talk', id: 'photo-1758691462878-6edc3d3da1be', alt: 'A doctor listening to a patient across the desk', focus: '52% 40%' },
  consult: { art: 'talk', id: 'photo-1758691462858-f1286e5daf40', alt: 'A doctor going over paperwork with an older patient', focus: '68% 40%' },
  call: { art: 'talk', id: 'photo-1758691462848-31a39258dbd8', alt: 'A doctor on the phone while working at a laptop', focus: '40% 40%' },
  team: { art: 'arches', id: 'photo-1758691463203-cce9d415b2b5', alt: 'Two doctors discussing a record on a tablet', focus: '60% 22%' },
} satisfies Record<string, PhotoInfo>
