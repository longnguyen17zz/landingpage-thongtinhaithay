// Real teacher portraits supplied by the Product Owner (transparent cutouts).
// "Bust" crops are a head+shoulders square derived from the full photos —
// generated once with Pillow for the circular avatar treatment (hero,
// overview, badges); the full photos are kept for contexts that want the
// whole figure (video posters).
import phuc from '../assets/images/phuc.webp';
import riley from '../assets/images/riley.webp';
import phucBust from '../assets/images/phuc_bust.webp';
import rileyBust from '../assets/images/riley_bust.webp';

export const teacherPhotos = {
  phuc,
  riley,
} as const;

export const teacherBustPhotos = {
  phuc: phucBust,
  riley: rileyBust,
} as const;

export type TeacherPhotoKey = keyof typeof teacherPhotos;
