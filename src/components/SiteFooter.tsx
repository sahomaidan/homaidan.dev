import { links, site } from "@/lib/content";
import Ghost from "./Ghost";
import Heading from "./Heading";
import { ArrowOut } from "./icons";
import Logo from "./Logo";

/** `invite` adds the large "Let's talk" block above the links. Its email button replaces the Email link. */
export default function SiteFooter({ invite = false }: { invite?: boolean }) {
  return (
    <footer className="site-footer tone-red">
      {invite && <Ghost word="Contact" rows={2} />}
      <div className={`wrap ${invite ? "footer-invite" : "footer-plain"}`}>
        {invite && (
          <>
            <Heading title="Let’s talk" accent="about working together" size="hero" />
            <a className="button button-cream" href={`mailto:${links.email}`}>
              {links.email}
            </a>
          </>
        )}
        <div className="footer-bar">
          <a className="footer-logo" href="#top" aria-label="Homaidan.dev, back to top">
            <Logo />
          </a>
          <p className="small footer-note">© 2026 {site.name}</p>
          <a className="footer-link" href={links.linkedin} target="_blank" rel="noopener">
            LinkedIn
            <ArrowOut />
          </a>
          <a className="footer-link" href={links.github} target="_blank" rel="noopener">
            GitHub
            <ArrowOut />
          </a>
          {!invite && (
            <a className="footer-link" href={`mailto:${links.email}`}>
              Email
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
