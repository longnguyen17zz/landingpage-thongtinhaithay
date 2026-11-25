// Image registry. These are LOW-RESOLUTION PREVIEW CROPS taken from the
// Product Owner's concept screenshots — acceptable for in-progress preview
// only. Replace with high-resolution original portraits before launch.
// See docs/landing-rebuild/03-missing-assets.md.
import phuc from '../assets/images/phuc_placeholder.png';
import riley from '../assets/images/riley_placeholder.png';

export const teacherPhotos = {
  phuc,
  riley,
} as const;

export type TeacherPhotoKey = keyof typeof teacherPhotos;
