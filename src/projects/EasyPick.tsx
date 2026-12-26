import { Phone, Picture, Quote, Rows, Section, Stats } from "@/components/CaseStudy";
import { asset } from "@/lib/content";

export default function EasyPick() {
  return (
    <>
      <Section title="The problem" accent="one easy place to find deals and see the real price">
        <p className="lead">
          Budget-conscious shoppers in Bahrain need one place to find deals and see the full price, because offers end, fees show
          up late, and switching between stores wastes their time.
        </p>
        <p className="lead">Trend seekers need to find trending items that are in stock.</p>
      </Section>

      <Section
        line
        title="The research"
        accent="10 interviews and 10 competitors"
        below={
          <Stats
            items={[
              ["10 of 10", "shop on their phone"],
              ["9 of 10", "hit an ended offer or a sold-out product"],
              ["7 of 10", "want prices, offers and new products in one place"],
              ["6 of 10", "competitor sites make delivery fees hard to find"],
            ]}
          />
        }
      >
        <p className="lead">
          Interviews with 5 budget shoppers and 5 trend seekers, plus a review of 10 grocery competitors in Bahrain, including Lulu
          and Al Jazira.
        </p>
      </Section>

      <Quote tone="red" who="Hasan Maki, 48, primary persona. An accountant and father of two who shops on a budget.">
        I found the cheapest option, then the delivery fee showed up at checkout and it wasn’t cheap anymore.
      </Quote>

      <Section
        center
        title="The design"
        accent="a website that shows the full price"
        aside={
          <>
            <p className="lead">Designed for desktop and mobile, 11 screens each.</p>
            <Rows
              items={[
                [
                  "For Hasan",
                  "The full price including delivery, offer end times with stock left, and a budget tracker in the basket.",
                ],
                [
                  "For Shahad",
                  "Trending and new items, stock per branch, and a back-in-stock message. Shahad Naser, 24, is the secondary persona, a trend seeker.",
                ],
              ]}
            />
          </>
        }
      >
        <Phone tone="cream" image={{ src: asset("/projects/easypick-phone.webp"), width: 640, height: 3900, alt: "EasyPick mobile screens" }} />
      </Section>

      <Section
        line
        title="The test"
        accent="5 people, one prototype"
        below={
          <Picture
            border
            image={{
              src: asset("/projects/easypick-deals.webp"),
              width: 1280,
              height: 960,
              alt: "EasyPick deals page listing products with their old and new prices",
            }}
          />
        }
      >
        <p className="lead">
          A moderated in-person test with the Figma prototype. Deals and trending items were easy to find. Version 2 fixes these
          problems:
        </p>
        <Rows
          items={[
            ["Basket", "The basket button did not work on every page, and prices in the basket did not match."],
            ["Home", "There were no arrows for horizontal scrolling, and the opening page moved too fast."],
          ]}
        />
      </Section>
    </>
  );
}
