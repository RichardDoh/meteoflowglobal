/** Plain share links: no third-party scripts, no tracking. */
export function ShareLinks({ url, title }: { url: string; title: string }) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, external: true },
    { label: "X", href: `https://x.com/intent/post?url=${u}&text=${t}`, external: true },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, external: true },
    { label: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}`, external: true },
    { label: "Email", href: `mailto:?subject=${t}&body=${u}`, external: false },
  ];
  return (
    <div>
      <h2 className="text-lg">Share this article</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target={l.external ? "_blank" : undefined}
              rel={l.external ? "noopener noreferrer" : undefined}
              className="inline-flex min-h-11 items-center rounded-full border border-hairline px-4 text-sm font-semibold hover:border-accent hover:text-link"
            >
              {l.label}
              {l.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
