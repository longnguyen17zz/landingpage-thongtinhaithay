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
            <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-8 text-center text-white font-mulish">
              <div className="h-16 w-16 rounded-full bg-white/10 flex items-center justify-center text-2xl text-[#ffc20e]">
                🎬
              </div>
              <div>
                <p className="text-xl font-black text-white">{title}</p>
                <p className="mt-2 text-sm text-slate-300 max-w-md mx-auto">
                  Video chi tiết đang được đội ngũ cập nhật. Bạn có thể đăng ký tư vấn để được trao đổi trực tiếp phương pháp học cùng hai thầy!
                </p>
              </div>
              <a
                href="#consultation"
                onClick={onClose}
                className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#ffc20e] px-7 py-3 text-sm font-black text-[#1a1a2e] hover:brightness-105 transition"
              >
                Đăng ký tư vấn ngay →
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
