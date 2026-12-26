import { Phone, Quote, Rows, Section, Stats } from "@/components/CaseStudy";
import { asset } from "@/lib/content";

export default function PausePoint() {
  return (
    <>
      <Section title="The problem" accent="a quick visit turns into a long session">
        <p className="lead">
          Instagram Reels users need to notice how long they scroll and why they opened the app. A quick visit often turns into a
          long session, and they lose track of time and of what they came to do.
        </p>
      </Section>

      <Section
        line
        title="The research"
        accent="7 interviews with Reels users"
        below={
          <Stats
            items={[
              ["6 of 7", "start because of boredom or free time"],
              ["5 of 7", "open Instagram for one task and drift into Reels"],
              ["4 of 7", "say it hurts focus, patience or sleep"],
              ["5 of 7", "tried to cut back but could not keep it up"],
            ]}
          />
        }
      >
        <p className="lead">
          Semi-structured interviews, 2 to 4 November 2026, about when, where and how long people watch, how it feels, and what
          happened when they tried to cut back.
        </p>
      </Section>

      <Quote
        tone="blue"
        who="Noor, 24, persona. She wants to fill free moments without losing time, and to remember why she opened the app."
      >
        I open Instagram to fill a free moment or do one thing, but I get pulled into Reels and lose track of time. I try to cut
        back, but it does not stick.
      </Quote>

      <Section
        title="The idea"
        accent="is this what you planned?"
        aside={
          <p className="lead">
            One participant quit a blocker app because the sudden block was frustrating. They wanted a reminder before the limit. So
            Pause Point tracks Reels minutes, sends a calm message, and shows a daily and weekly summary.
          </p>
        }
      >
        <Rows
          items={[
            ["Light", "One notification at the daily limit."],
            ["Medium", "Every 15 minutes and at the limit."],
            ["Strong", "Every 10 minutes, on opening Reels, and at the limit."],
          ]}
        />
      </Section>

      <Section
        line
        center
        title="The prototype"
        accent="eight screens, starting on paper"
        aside={
          <>
            <p className="lead">
              A Figma prototype with eight screens: Start, Pick apps, Set your limit, Level, Notification, Results for today,
              Results for the week, and Settings.
            </p>
            <p className="lead">
              Next, I will test it with new users, and measure whether people notice their time and scroll less.
            </p>
          </>
        }
      >
        <Phone tone="red" image={{ src: asset("/projects/pause-phone.webp"), width: 640, height: 4173, alt: "Hand-drawn Pause Point screens" }} />
      </Section>
    </>
  );
}
