import { SITE } from "../../config/site";

function PhoneIcon() {
  return (
    <svg
      className="arrow icon-phone"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}

/**
 * Call-to-action that dials the charter team (tap-to-call on phones).
 * The phone icon replaces the arrow so visitors know it places a call; the
 * number is always part of the accessible name and the hover tooltip.
 */
export default function CallLink({ className = "button", children }) {
  const label = typeof children === "string" ? children : "";
  const includesNumber = label.includes(SITE.phone.label);

  return (
    <a
      href={SITE.phone.href}
      className={className}
      title={`Call ${SITE.phone.label}`}
      aria-label={includesNumber ? undefined : `${label}: call ${SITE.phone.label}`}
    >
      {children}
      <span>
        <PhoneIcon />
      </span>
    </a>
  );
}
