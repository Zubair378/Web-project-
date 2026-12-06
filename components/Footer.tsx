import Link from "next/link";

export interface FooterProps {
  brandName?: string;
  subtitle?: string;
  courseLabel?: string;
}

export function Footer({
  brandName = "EVER AFTER",
  subtitle = "DESTINATION WEDDINGS · SWISS ALPINE EDIT",
  courseLabel = "G30 · CS4032 WEB PROGRAMMING",
}: FooterProps) {
  return (
    <footer className="footer">
      <div>
        <span className="footer-brand">{brandName}</span>
        <span className="footer-sub">{subtitle}</span>
      </div>
      <div className="footer-links">
        <Link href="/venues">Explore venues</Link>
        <Link href="/dashboard">Planning studio</Link>
        <Link href="/guests">Guest list</Link>
        <Link href="/rsvp">RSVP</Link>
      </div>
      <span className="footer-course">{courseLabel}</span>
    </footer>
  );
}
