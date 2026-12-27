import Link from "next/link";
import Ghost from "@/components/Ghost";
import Heading from "@/components/Heading";
import SiteFooter from "@/components/SiteFooter";

export default function NotFound() {
  return (
    <>
      <main id="main" className="hero">
        <Ghost word="404" />
        <div className="wrap section">
          <Heading as="h1" size="hero" title="Not here" accent="this page does not exist" />
          <div className="actions">
            <Link className="button button-fill" href="/projects/">
              View projects
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
