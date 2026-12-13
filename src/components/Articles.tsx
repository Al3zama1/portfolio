import { LABS } from "../data/labs";
import { SITE } from "../data/site";
import { ARTICLES } from "../data/articles";
import { ExternalLink } from "./ExternalLink";
import { Section } from "./Section";

const THUMB =
  "bg-[linear-gradient(225deg,color-mix(in_srgb,var(--accent)_30%,var(--surface)),color-mix(in_srgb,var(--text)_10%,var(--surface)))]";

export function Articles() {
  return (
    <Section
      id="articles"
      eyebrow="Theory"
      title="Educational Articles"
      intro={
        <>
          <p>I research technology topics that interest me and <b>write detailed articles</b> to deepen my understanding and teach others what I learn.</p>
          {/* Short how-to videos that teach one practical skill at a time. My labs are emulated, so these tutorials show
          the same kind of work on <b>real Cisco switches and routers</b>: the cabling, the console session and the
          commands. */}
        </>
      }
    >
      {/* <div className="callout mb-4">
        <b className="text-ink">What the videos cover:</b> configuring switches and routers, SSH access, security
        features, automation with Python, and backups and recovery. Where a video repeats a lab topic, it links to
        that lab’s walkthrough. New videos are added over time, and everything runs on my own equipment for
        educational purposes.
      </div> */}

      <div className="mt-6 grid grid-cols-[minmax(0,380px)] justify-center gap-5 sm:grid-cols-2 sm:justify-normal lg:grid-cols-3">
        {ARTICLES.map((v) => {
          return (
            <article
              key={v.id}
              className="flex flex-col overflow-hidden rounded-[18px] border border-line bg-surface transition hover:-translate-y-1 hover:border-accent"
            >
              <div className={`relative grid h-40 place-items-center ${THUMB}`} />

              <div className="px-[18px] pt-[18px] pb-2">
                <h3 className="mb-2 text-lg font-semibold">{v.title}</h3>
                <p className="mb-1.5 text-[.95rem] text-muted">{v.description}</p>
                <div className="mt-3 mb-2 flex flex-wrap gap-2">
                  {v.chips.map((c) => (
                    <span key={c} className="chip">{c}</span>
                  ))}
                </div>
              </div>

              <div className="mt-auto flex flex-wrap gap-2.5 border-t border-line px-[18px] py-4">
                {v.article && (
                  <ExternalLink className="btn btn-sm flex-auto text-center" href={v.article}>
                    Read Article ↗
                  </ExternalLink>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {SITE.youtubeUrl && (
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <ExternalLink className="btn" href={SITE.learnLabel}>
            Read more on my knowledge base ↗
          </ExternalLink>
          <span className="text-sm text-muted">More in-depth articles and lab walkthroughs</span>
        </div>
      )}
    </Section>
  );
}
