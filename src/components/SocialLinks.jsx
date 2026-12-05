function Icon({ children, size = 22, className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function InstagramIcon(props) {
  return (
    <Icon {...props}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </Icon>
  );
}

function LinkedInIcon(props) {
  return (
    <Icon {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </Icon>
  );
}

function WhatsAppIcon(props) {
  return (
    <Icon {...props}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.884 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </Icon>
  );
}

function ThreadsIcon(props) {
  return (
    <Icon {...props}>
      <path d="M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z" />
    </Icon>
  );
}

function XIcon(props) {
  return (
    <Icon {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.227-8.26L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </Icon>
  );
}

function FacebookIcon(props) {
  return (
    <Icon {...props}>
      <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
    </Icon>
  );
}

const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/deccanailabs/",
    Icon: InstagramIcon,
    hoverBg: "hover:bg-[#E4405F]/15 hover:border-[#E4405F]/50",
    iconClass: "text-[#E4405F]",
  },
  {
    name: "Threads",
    href: "https://www.threads.com/@deccanailabs",
    Icon: ThreadsIcon,
    hoverBg: "hover:bg-fg/10 hover:border-fg/40",
    iconClass: "text-fg",
  },
  {
    name: "X",
    title: "X (Twitter)",
    href: "https://x.com/DECCANAILABSPVT",
    Icon: XIcon,
    hoverBg: "hover:bg-fg/10 hover:border-fg/40",
    iconClass: "text-fg",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61595371225051",
    Icon: FacebookIcon,
    hoverBg: "hover:bg-[#1877F2]/15 hover:border-[#1877F2]/50",
    iconClass: "text-[#1877F2]",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/deccanailabs",
    Icon: LinkedInIcon,
    hoverBg: "hover:bg-[#0A66C2]/15 hover:border-[#0A66C2]/50",
    iconClass: "text-[#0A66C2]",
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/919845428526",
    Icon: WhatsAppIcon,
    hoverBg: "hover:bg-[#25D366]/15 hover:border-[#25D366]/50",
    iconClass: "text-[#25D366]",
  },
];

export function SocialIconRow({ variant = "cards" }) {
  if (variant === "inline") {
    return (
      <div className="flex flex-wrap items-center gap-3">
        {socialLinks.map(({ name, title, href, Icon, iconClass }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={title || name}
            title={title || name}
            className={`w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-border hover:border-accent transition ${iconClass}`}
          >
            <Icon size={20} />
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {socialLinks.map(({ name, title, href, Icon, hoverBg, iconClass }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={title || name}
          title={title || name}
          className={`group flex flex-col items-center gap-2.5 p-4 rounded-2xl bg-surface/60 border border-border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg ${hoverBg}`}
        >
          <span
            className={`w-11 h-11 flex items-center justify-center rounded-full bg-white/5 border border-white/10 group-hover:scale-110 transition-transform duration-300 ${iconClass}`}
          >
            <Icon size={22} />
          </span>
          <span className="text-xs font-medium text-muted group-hover:text-fg transition-colors">
            {name}
          </span>
        </a>
      ))}
    </div>
  );
}

function SocialLinks() {
  return (
    <div className="pt-8 border-t border-border">
      <h3 className="text-xl font-medium text-fg mb-2">Get in Touch</h3>
      <p className="text-muted text-sm mb-5">
        Follow us or message directly on social media.
      </p>
      <SocialIconRow />
    </div>
  );
}

export default SocialLinks;
