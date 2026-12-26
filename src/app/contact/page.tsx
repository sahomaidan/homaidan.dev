import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Ghost from "@/components/Ghost";
import Heading from "@/components/Heading";
import SiteFooter from "@/components/SiteFooter";
import { links } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Sarah Homaidan about a project, a role or a question.",
};

export default function Contact() {
  return (
    <>
      <main id="main" className="hero">
        <Ghost word="Contact" />
        <div className="wrap contact-grid">
          <div>
            <Heading as="h1" size="hero" title="Let’s talk" accent="about working together" />
            <p className="lead contact-lead">
              Have a project, a role or a question? Send me a message and I’ll get back to you by email.
            </p>
            <a className="text-link" href={`mailto:${links.email}`}>
              {links.email}
            </a>
          </div>
          <div className="form-panel tone-blue">
            <ContactForm />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
