import React from "react";

export function SkillLogo({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    // DESIGN TOOLS
    case "Figma":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path d="M8.5 2h3.5v6.5H8.5a3.25 3.25 0 0 1 0-6.5Z" fill="#F24E1E" />
          <path d="M12 2h3.5a3.25 3.25 0 0 1 0 6.5H12V2Z" fill="#FF7262" />
          <path d="M12 12a3.25 3.25 0 1 1 6.5 0 3.25 3.25 0 0 1-6.5 0Z" fill="#1ABCFE" />
          <path d="M5.25 12A3.25 3.25 0 0 1 8.5 8.75H12v6.5H8.5A3.25 3.25 0 0 1 5.25 12Z" fill="#A259FF" />
          <path d="M5.25 18.75A3.25 3.25 0 0 1 8.5 15.5H12v3.25a3.25 3.25 0 1 1-6.75 0Z" fill="#0ACF83" />
        </svg>
      );

    case "Adobe XD":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <rect width="24" height="24" rx="5" fill="#470137" />
          <path
            d="M5.7 7.5h2.2l1.6 3.2 1.6-3.2h2.1l-2.5 4.4 2.7 4.6h-2.2l-1.8-3.4-1.8 3.4H5.5l2.7-4.6-2.5-4.4Zm8.9 9c-1.7 0-2.8-1.2-2.8-3.1 0-1.9 1.2-3.2 3-3.2.5 0 .9.1 1.3.3V7.2h1.9v9.1h-1.7l-.1-.7c-.4.6-1 .9-1.6.9Zm.5-1.6c.4 0 .8-.2 1-.5v-2.2c-.3-.2-.6-.3-1-.3-.8 0-1.3.6-1.3 1.5s.5 1.5 1.3 1.5Z"
            fill="#FF61F6"
          />
        </svg>
      );

    case "Inkscape":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path
            d="M12 2.2 3.2 11.1c-2.6 2.6.9 4.5 3.1 5.3.9.4.3 1.2-.6 1.6-.7.3 1 1.4 2.5 1.9 1.1.3 1.5 1.6 2.9 1.9 1.8.4 3.9-.6 4.7-1.6.8-.9-.7-1.5.5-2.1 1.5-.7 4.7-2 5.4-4 .4-1.1-.5-2-1.5-3L12 2.2Z"
            fill="#18181B"
            stroke="#F97316"
            strokeWidth="1.2"
          />
          <path d="M12 4.3 15.6 8l-1.7.7-1.9-1.4-1.8 1.5-1.5-.6L12 4.3Z" fill="#FFFFFF" />
          <circle cx="17.8" cy="18.8" r="1.7" fill="#38BDF8" />
        </svg>
      );

    case "Canva":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <defs>
            <linearGradient id="canvaGrad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="10.5" fill="url(#canvaGrad)" />
          <path
            d="M15.4 14.7c-.7.9-1.8 1.5-3.1 1.5-2.3 0-3.8-1.6-3.8-4.1 0-2.7 1.8-4.5 4.1-4.5 1.3 0 2.3.5 2.9 1.3l-1.4 1.1c-.4-.5-.9-.7-1.5-.7-1.2 0-2.1 1-2.1 2.7 0 1.5.8 2.4 2 2.4.7 0 1.2-.3 1.6-.8l1.3 1.1Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "Framer":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path d="M5 3h14v6h-7L5 3Z" fill="#00AAFF" />
          <path d="M5 9h7l7 6H5V9Z" fill="#0055FF" />
          <path d="M5 15h7v6l-7-6Z" fill="#0033CC" />
        </svg>
      );

    case "Adobe Illustrator":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <rect width="24" height="24" rx="5" fill="#330000" />
          <path
            d="M10.1 7.2H7.9L4.8 16.8h2l.6-2.1h3l.6 2.1h2.1l-3-9.6Zm-2.2 5.9.9-3.4h.1l1 3.4h-2Zm8.8-5.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Zm-1 3.1v6.5h1.9v-6.5h-1.9Z"
            fill="#FF9A00"
          />
        </svg>
      );

    // DEVELOPMENT
    case "HTML5":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#E34F26" />
          <path d="M12 4.4v15.1l5.2-1.4L18.4 4.4H12Z" fill="#EF652A" />
          <path
            d="M7.5 7.5h9l-.3 2.1H9.7l.2 2h6.1l-.5 5.1-3.5 1-3.5-1-.2-2.4h2.1l.1 1 1.5.4 1.5-.4.2-1.8H7.9l-.4-6Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "CSS3":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#1572B6" />
          <path d="M12 4.4v15.1l5.2-1.4L18.4 4.4H12Z" fill="#33A9DC" />
          <path
            d="M7.5 7.5h9l-.3 2.1h-4.1l3.9 1.6-.4 4.7-3.6 1-3.6-1-.2-2.3h2.1l.1.9 1.6.4 1.6-.4.2-1.7H8.1l-.2-2 3.7-1.4H7.7l-.2-1.9Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "JavaScript":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <rect width="24" height="24" rx="4" fill="#F7DF1E" />
          <path
            d="M10.4 17.6c0 1.3-.8 2-2.1 2-.9 0-1.6-.4-2-1.1l1.2-.8c.2.4.5.6.8.6.4 0 .6-.2.6-.8v-4.4h1.5v4.5Zm2.4.3c.3.5.8.8 1.5.8.6 0 1-.3 1-.7 0-.5-.4-.7-1.1-1l-.4-.2c-1.1-.5-1.8-1.1-1.8-2.3 0-1.1.9-2 2.2-2 .9 0 1.6.3 2.1 1.1l-1.1.7c-.2-.4-.5-.6-1-.6-.4 0-.7.3-.7.6 0 .4.3.6.9.9l.4.2c1.3.6 2 1.1 2 2.4 0 1.4-1.1 2.2-2.5 2.2-1.4 0-2.3-.7-2.8-1.5l1.3-.6Z"
            fill="#18181B"
          />
        </svg>
      );

    case "Python":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path
            d="M11.9 2.5c-4.4 0-4.1 1.9-4.1 1.9v2h4.2v.6H6.1S3.3 6.7 3.3 11.1c0 4.4 2.4 4.2 2.4 4.2h1.4v-2s-.1-2.4 2.4-2.4h4.1s2.3 0 2.3-2.2V4.9s.3-2.4-4-2.4Zm-2.3 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 21.5c4.4 0 4.1-1.9 4.1-1.9v-2H12V17h5.9s2.8.3 2.8-4.1c0-4.4-2.4-4.2-2.4-4.2h-1.4v2s.1 2.4-2.4 2.4h-4.1s-2.3 0-2.3 2.2v3.8s-.3 2.4 4 2.4Zm2.3-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case "SQL":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <ellipse cx="12" cy="6" rx="7.5" ry="3" fill="#00758F" />
          <path d="M4.5 6v4.5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6" fill="#0097B2" />
          <path d="M4.5 10.5V15c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-4.5" fill="#00758F" />
          <path d="M4.5 15v3.5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V15" fill="#F29111" />
        </svg>
      );

    // OTHER TOOLS
    case "Visual Studio Code":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path d="m17.5 2.5 4 1.9v15.2l-4 1.9-9.7-8.8L4.2 15.6 2.5 14.3l3.6-2.3-3.6-2.3 1.7-1.3 3.6 2.9 9.7-8.8Z" fill="#007ACC" />
          <path d="m17.5 6.4-6.2 5.6 6.2 5.6V6.4Z" fill="#1F9CF0" />
        </svg>
      );

    case "GitHub":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="10.5" fill="#6E40C9" />
          <path
            d="M12 4.6a7.4 7.4 0 0 0-2.3 14.4c.4.1.5-.2.5-.4v-1.3c-2.1.4-2.5-.9-2.5-.9-.3-.9-.8-1.1-.8-1.1-.7-.5.1-.5.1-.5.8.1 1.2.8 1.2.8.7 1.2 1.8.8 2.2.6.1-.5.3-.8.5-1-1.7-.2-3.4-.8-3.4-3.7 0-.8.3-1.5.8-2-.1-.2-.3-1 .1-2 0 0 .6-.2 2 .8a7 7 0 0 1 3.6 0c1.4-1 2-.8 2-.8.4 1 .2 1.8.1 2 .5.5.8 1.2.8 2 0 2.9-1.7 3.5-3.4 3.7.3.2.5.7.5 1.4v2c0 .2.1.5.5.4A7.4 7.4 0 0 0 12 4.6Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "Vercel":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="10.5" fill="#18181B" stroke="#F97316" strokeWidth="1.2" />
          <path d="M12 6.5 18 16.8H6L12 6.5Z" fill="#FFFFFF" />
        </svg>
      );

    case "Oracle Database":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <rect
            x="2.5"
            y="7"
            width="19"
            height="10"
            rx="5"
            fill="none"
            stroke="#F80000"
            strokeWidth="3.2"
          />
        </svg>
      );

    case "MS Office":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path d="M4.5 17.5V6.6L14.5 3l5 1.6v14.8L14.5 21l-10-3.5 10 1.4V6.2L8 8.1v7.8l-3.5 1.6Z" fill="#EA3E23" />
        </svg>
      );

    // UI/UX DESIGN DISCIPLINES (Multi-tone brand-colored vector icons)
    case "User Interface Design":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <rect x="3" y="4" width="18" height="16" rx="3" fill="#F97316" fillOpacity="0.18" stroke="#F97316" strokeWidth="1.8" />
          <rect x="6" y="8" width="5" height="8" rx="1.2" fill="#F97316" />
          <rect x="13" y="8" width="5" height="3.5" rx="1" fill="#10B981" />
          <rect x="13" y="13" width="5" height="3" rx="1" fill="#38BDF8" />
        </svg>
      );

    case "User Experience Design":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <circle cx="8" cy="8" r="3" fill="#F97316" />
          <circle cx="17" cy="7" r="2.5" fill="#10B981" />
          <circle cx="15" cy="17" r="3" fill="#38BDF8" />
          <path d="M10.5 9.8 13.5 14.5M10.8 7.6 14.5 7.2" stroke="#F97316" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case "Wireframing":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <rect x="3" y="4" width="18" height="16" rx="2.5" fill="none" stroke="#F97316" strokeWidth="1.8" />
          <line x1="3" y1="9" x2="21" y2="9" stroke="#F97316" strokeWidth="1.6" />
          <rect x="6" y="11.5" width="6" height="5.5" rx="1" fill="#38BDF8" />
          <line x1="14" y1="12.5" x2="18" y2="12.5" stroke="#10B981" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="14" y1="15.5" x2="18" y2="15.5" stroke="#10B981" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case "Prototyping":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <rect x="3" y="4" width="7.5" height="12" rx="2" fill="#F97316" />
          <rect x="13.5" y="8" width="7.5" height="12" rx="2" fill="#10B981" />
          <path d="M10.5 8.5c2 0 2 5 3 5" stroke="#38BDF8" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </svg>
      );

    case "UX Writing":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v9a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V17H6.5A2.5 2.5 0 0 1 4 14.5v-9Z" fill="#F97316" fillOpacity="0.18" stroke="#F97316" strokeWidth="1.8" />
          <line x1="8" y1="8.5" x2="16" y2="8.5" stroke="#F97316" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="8" y1="12" x2="13.5" y2="12" stroke="#10B981" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case "Usability Testing":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <circle cx="11" cy="11" r="6.5" fill="#10B981" fillOpacity="0.16" stroke="#10B981" strokeWidth="1.8" />
          <path d="m8.5 11 1.8 1.8 3.5-3.6" stroke="#10B981" strokeWidth="1.9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="16" y1="16" x2="20.5" y2="20.5" stroke="#F97316" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case "Accessibility":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="9.5" fill="#10B981" fillOpacity="0.16" stroke="#10B981" strokeWidth="1.8" />
          <circle cx="12" cy="7.5" r="1.5" fill="#F97316" />
          <path d="M7.5 10.5h9M12 10.5v4.2m0 0-2.2 3.8m2.2-3.8 2.2 3.8" stroke="#F97316" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case "Visual Design":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <circle cx="9" cy="10" r="5" fill="#F97316" fillOpacity="0.85" />
          <circle cx="15" cy="10" r="5" fill="#38BDF8" fillOpacity="0.75" />
          <circle cx="12" cy="15" r="5" fill="#10B981" fillOpacity="0.75" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="8" fill="#F97316" />
        </svg>
      );
  }
}
