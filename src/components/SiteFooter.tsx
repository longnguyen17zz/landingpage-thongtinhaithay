import { footer } from '../content/siteContent';

export function SiteFooter() {
  return (
    <footer className="bg-ink py-10 text-white/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 text-center sm:px-6 md:flex-row md:justify-between md:text-left">
        <div>
          <p className="text-lg font-extrabold text-white">{footer.brandName}</p>
          {footer.contact ? (
            <ul className="mt-2 text-sm">
              {footer.contact.phone && <li>Hotline: {footer.contact.phone}</li>}
              {footer.contact.email && <li>Email: {footer.contact.email}</li>}
              {footer.contact.address && <li>{footer.contact.address}</li>}
            </ul>
          ) : (
            <p className="mt-2 text-xs text-white/50">
              NEED OWNER CONFIRMATION — chưa có thông tin liên hệ chính thức.
            </p>
          )}
        </div>

        <nav aria-label="Liên kết footer">
          <ul className="flex flex-wrap items-center justify-center gap-4 text-sm">
            {footer.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <p className="mt-6 text-center text-xs text-white/40">{footer.copyright}</p>
    </footer>
  );
}
