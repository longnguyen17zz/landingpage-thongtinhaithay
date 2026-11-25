import { useEffect, useRef } from 'react';

type VideoModalProps = {
  open: boolean;
  title: string;
  url: string | null;
  onClose: () => void;
};

export function VideoModal({ open, title, url, onClose }: VideoModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl rounded-card bg-black"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Đóng video"
          className="absolute -top-10 right-0 grid h-8 w-8 place-items-center rounded-full bg-white text-ink sm:-right-10 sm:top-0"
        >
          ✕
        </button>
        <div className="aspect-video w-full overflow-hidden rounded-card bg-ink">
          {url ? (
            <iframe
              className="h-full w-full"
              src={url}
              title={title}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-white/80">
              <p className="font-bold">Video đang chờ Product Owner cung cấp</p>
              <p className="text-sm">NEED OWNER CONFIRMATION — link/file video thật.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
