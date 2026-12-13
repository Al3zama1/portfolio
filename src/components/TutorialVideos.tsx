import { LABS } from "../data/labs";
import { SITE } from "../data/site";
import { VIDEOS } from "../data/videos";
import { ExternalLink } from "./ExternalLink";
import { Section } from "./Section";

const THUMB =
  "bg-[linear-gradient(225deg,color-mix(in_srgb,var(--accent)_30%,var(--surface)),color-mix(in_srgb,var(--text)_10%,var(--surface)))]";

export function TutorialVideos() {
  return (
    <Section
      id="videos"
      tinted
      eyebrow="On real equipment"
      title="Tutorial Videos"
      intro={
        <>
          Short how-to videos that teach one practical skill at a time. My labs are emulated, so these tutorials show
          the same kind of work on <b>real Cisco switches and routers</b>: the cabling, the console session and the
          commands.
        </>
      }
    >
      <div className="callout mb-4">
        <b className="text-ink">What the videos cover:</b> configuring switches and routers, SSH access, security
        features, automation with Python, and backups and recovery. Where a video repeats a lab topic, it links to
        that lab’s walkthrough. New videos are added over time, and everything runs on my own equipment for
        educational purposes.
      </div>

      <div className="mt-6 grid grid-cols-[minmax(0,380px)] justify-center gap-5 sm:grid-cols-2 sm:justify-normal lg:grid-cols-3">
        {VIDEOS.map((v) => {
          const walkthrough = v.labId ? LABS.find((l) => l.id === v.labId)?.walkthrough : undefined;
          return (
            <article
              key={v.id}
              className="flex flex-col overflow-hidden rounded-[18px] border border-line bg-surface transition hover:-translate-y-1 hover:border-accent"
            >
              <div className={`relative grid h-40 place-items-center ${THUMB}`}>
                <span className="grid size-14 place-items-center rounded-full border border-line bg-bg/70 text-accent">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 fill-current">
                    <path d="M8 5.5v13l11-6.5z" />
                  </svg>
                </span>
                {/* <span className="absolute top-3 left-3 rounded-full border border-line bg-bg/70 px-2.5 py-1 font-mono text-xs">
                  {v.label}
                </span> */}
              </div>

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
                {v.video && (
                  <ExternalLink className="btn btn-sm flex-auto text-center" href={v.video}>
                    Watch Video ↗
                  </ExternalLink>
                )}
                {walkthrough && (
                  <ExternalLink className="btn btn-alt btn-sm flex-auto text-center" href={walkthrough}>
                    Related Lab ↗
                  </ExternalLink>
                )}
                {!v.video && <span className="basis-full font-mono text-xs text-muted">{v.coming}</span>}
              </div>
            </article>
          );
        })}
      </div>

      {SITE.youtubeUrl && (
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <ExternalLink className="btn" href={SITE.youtubeUrl}>
            Watch more on my YouTube channel ↗
          </ExternalLink>
          <span className="text-sm text-muted">More walkthroughs and tutorials are on the channel.</span>
        </div>
      )}
    </Section>
  );
}
