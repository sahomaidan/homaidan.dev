import { Feature, Phone, Rows, Section } from "@/components/CaseStudy";
import { asset } from "@/lib/content";

export default function BahrainFort() {
  return (
    <>
      <Section title="Plan a visit" accent="one clear action">
        <p className="lead">
          The home page opens with the fort at dusk and one clear action: plan your visit. From there, visitors can read the fort’s
          story, look through the museum, open the map or book.
        </p>
      </Section>

      <Feature
        title="The map"
        accent="a map you can walk with"
        image={{ src: asset("/projects/fort-map.webp"), width: 1280, height: 1090, alt: "Plan of the fort with numbered places to visit" }}
      >
        Fourteen numbered places on a plan of the fort. Choosing a number shows what that place is, with audio to listen to on the
        spot.
      </Feature>

      <Feature
        flip
        title="The museum"
        accent="artefacts up close"
        image={{ src: asset("/projects/fort-museum.webp"), width: 1280, height: 660, alt: "Museum page with artefacts found at the site" }}
      >
        Finds from the site have their own pages, including a limestone anchor, a cylinder-seal, a Dilmun stamp-seal and a hoard of
        silver coins.
      </Feature>

      <Feature
        title="The tickets"
        accent="clear about what needs a ticket"
        image={{ src: asset("/projects/fort-tickets.webp"), width: 1280, height: 1060, alt: "Museum ticket booking page" }}
      >
        The fort is free to enter and only the museum needs a ticket, so the booking page says so. Visitors pick a date, a time and
        the number of people, and see the total before they confirm.
      </Feature>

      <Section
        center
        title="In the hand"
        accent="the same visit on a phone"
        aside={
          <Rows
            items={[
              ["Book", "Museum tickets or a fort guide."],
              ["Keep track", "Past and upcoming visits in My bookings."],
              ["Recover", "Error states designed for every form."],
            ]}
          />
        }
      >
        <Phone tone="blue" image={{ src: asset("/projects/fort-phone.webp"), width: 640, height: 3899, alt: "Bahrain Fort mobile screens" }} />
      </Section>
    </>
  );
}
