import { links, site } from "@/lib/content";
import Ghost from "./Ghost";
import Heading from "./Heading";
import { ArrowOut } from "./icons";
import Logo from "./Logo";
import PageLink from "./PageLink";

/** `invite` adds the large "Let's talk" block above the links. Its email button replaces the Email link. */
export default function SiteFooter({ invite = false }: { invite?: boolean }) {
  return (
    <footer className="site-footer tone-red">
      {invite && (
        <div className="footer-invite">
          <Ghost word="Contact" rows={2} />
          <div className="wrap">
            <Heading title="Let’s talk" accent="about working together" size="hero" />
            <a className="button button-cream" href={`mailto:${links.email}`}>
              {links.email}
            </a>
          </div>
        </div>
      )}
      <div className="wrap">
        <div className="footer-main">
          <a className="footer-logo" href="#top" aria-label="Homaidan.dev, back to top">
            <Logo />
          </a>
          <nav className="footer-group" aria-labelledby="footer-pages">
            <h2 id="footer-pages">Pages</h2>
            <PageLink className="footer-link" href="/projects/">
              Projects
            </PageLink>
            <PageLink className="footer-link" href="/about/">
              About
            </PageLink>
            <PageLink className="footer-link" href="/contact/">
              Contact
            </PageLink>
          </nav>
          <div className="footer-group">
            <h2>Connect</h2>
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
          <div className="footer-end">
            <p>© 2026 {site.name}</p>
            <a className="footer-link" href="#top">
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
