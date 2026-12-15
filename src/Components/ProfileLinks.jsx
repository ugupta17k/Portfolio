export const GitHubMark = () => (
  <path fill="currentColor" stroke="none" d="M12 .5C5.65.5.5 5.65.5 12A11.5 11.5 0 0 0 8.36 22.94c.58.1.8-.25.8-.56 0-.28-.01-1.2-.02-2.18-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.27-1.68-1.27-1.68-1.04-.71.08-.69.08-.69 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.24 3.34.95.1-.74.4-1.24.72-1.52-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.44-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.16 1.18A11 11 0 0 1 12 6.06c.98 0 1.96.13 2.88.39 2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.12 3.04.73.8 1.17 1.83 1.17 3.08 0 4.42-2.68 5.39-5.24 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.17 0 .31.21.67.79.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
);

const links = [
  { label: "GitHub", href: "https://github.com/ugupta17k", icon: <GitHubMark /> },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ujjwal-gupta-0a6337433/",
    icon: <path fill="currentColor" stroke="none" d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 18H5V9h3Zm-1.5-10.5A1.75 1.75 0 1 1 6.5 4a1.75 1.75 0 0 1 0 3.5ZM19 18h-3v-4.5c0-1.15-.4-1.8-1.4-1.8-1.1 0-1.6.77-1.6 1.8V18h-3V9h2.9v1.25A3.1 3.1 0 0 1 15.6 9c2 0 3.4 1.3 3.4 4Z" />,
  },
  {
    label: "Twitter",
    href: "https://x.com/_ujjwalg_17k",
    icon: <path fill="currentColor" stroke="none" d="M18.9 2h3.7l-8 9.2L24 22h-7.4l-5.8-7.4L4.2 22H.5l8.6-9.8L.8 2h7.6l5.2 6.9L18.9 2Zm-1.3 18h2L7.3 4H5.1Z" />,
  },
  {
    label: "Résumé",
    href: "/resume/Ujjwal_Gupta_Full_Stack_Developer.pdf",
    icon: <><path d="M7 3h7l5 5v12a1 1 0 0 1-1 1H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" /><path d="M14 3v6h5M8 13h8m-8 4h8" /></>,
  },
];

const ProfileLinks = () => (
  <nav className="profile-social-links" aria-label="Social profiles and résumé">
    {links.map(({ label, href, icon }) => (
      <a key={href} className="action" href={href} target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg>
        {label}
      </a>
    ))}
  </nav>
);

export default ProfileLinks;
