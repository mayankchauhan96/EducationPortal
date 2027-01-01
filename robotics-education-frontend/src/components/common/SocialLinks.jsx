import { siteConfig } from "../../config/siteConfig";

function SocialIcon({ name }) {
  switch (name) {
    case "Facebook":
      return <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.6V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.2v3H10v8h3.5Z" />;
    case "Instagram":
      return (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="17.5" cy="6.5" r="1.2" />
        </>
      );
    case "WhatsApp":
      return (
        <>
          <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.5-4.7A8.5 8.5 0 1 1 20.5 11.7Z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
          <path d="M8.5 8.1c.3-.6.6-.6.9-.6h.5c.2 0 .4.1.5.4l.8 1.9c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4 0 .7.5.9 1.3 1.6 2.2 2.1.3.2.5.2.7-.1l.8-1c.2-.2.4-.3.7-.2l1.8.9c.3.1.4.3.4.5 0 .3-.2 1.2-.7 1.6-.5.5-1.2.7-2 .6-1.1-.1-2.5-.7-4.1-2.1-1.3-1.2-2.2-2.7-2.5-3.8-.3-1 .1-1.8.7-2.2Z" />
        </>
      );
    case "GitHub":
      return <path d="M12 .8a11.2 11.2 0 0 0-3.5 21.9c.6.1.8-.3.8-.6v-2.1c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.6-1.3-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1.8 2.2 3.9 1.7.1-.7.4-1.2.7-1.5-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.3.8 1 .8 2v3c0 .3.2.7.8.6A11.2 11.2 0 0 0 12 .8Z" />;
    case "LinkedIn":
      return (
        <>
          <path d="M5.2 8.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM3.7 10h3v10h-3zM9 10h2.9v1.4h.1a3.2 3.2 0 0 1 2.9-1.6c3.1 0 3.7 2 3.7 4.6V20h-3v-5c0-1.2 0-2.7-1.7-2.7s-2 1.3-2 2.6v5H9z" />
        </>
      );
    case "YouTube":
      return (
        <>
          <rect x="2" y="5" width="20" height="14" rx="4" />
          <path d="m10 9 5 3-5 3z" fill="white" />
        </>
      );
    default:
      return null;
  }
}

export default function SocialLinks({ iconOnly = false, variant = "default" }) {
  const linkStyle = variant === "footer"
    ? "text-zinc-400 transition hover:text-white"
    : "text-zinc-600 transition hover:text-zinc-900";
  const layoutStyle = iconOnly
    ? "inline-flex h-10 w-10 items-center justify-center rounded-full border border-current/30"
    : "inline-flex items-center gap-2 rounded-full border border-zinc-300 px-4 py-2 text-sm";

  return (
    <nav aria-label="Social media links" className="flex flex-wrap items-center gap-3">
      {siteConfig.socialLinks.map(({ name, href }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={iconOnly ? name : undefined}
          title={name}
          className={`${layoutStyle} ${linkStyle} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current`}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
            <SocialIcon name={name} />
          </svg>
          {!iconOnly && <span>{name}</span>}
        </a>
      ))}
    </nav>
  );
}
