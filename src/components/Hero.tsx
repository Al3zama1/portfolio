import { SITE } from "../data/site";
import { ExternalLink } from "./ExternalLink";

export function Hero() {
  return (
    <section id="home" className="grid items-stretch gap-8 pb-14 pt-22 md:grid-cols-[1.2fr_1fr]">
      <div className="min-w-0 animate-rise self-center">
        {/* <div className="eyebrow text-[13px] tracking-[0.22em]">Educational Tech Content</div> */}
        <h1 className="mt-[.25em] mb-[.1em] text-[clamp(2.6rem,6.5vw,4.4rem)] font-extrabold leading-[1.05] tracking-tight">
          {SITE.name}
        </h1>
        <p className="font-mono text-[clamp(1rem,2.2vw,1.5rem)] font-bold uppercase tracking-[0.25em] text-accent">
          IT and Network Engineering
        </p>
        <p className="mt-5 mb-3 max-w-[600px] text-[clamp(1.3rem,2.4vw,1.9rem)] font-bold leading-tight">
          {/* tutorial videos */}
          {/* Building information technology skills through hands-on labs, detailed articles, and tutorial videos. */}
        </p>
        <p className="max-w-140 text-muted">
          I design and build home labs from the ground up, document them step by step, and turn what I learn into articles and videos that deepen my understanding and help others learn.
          {/* I build networks and Active Directory environments in my home lab, document every step, and explain what I learn through articles and videos. */}
        </p>
        <div className="mt-3 flex flex-wrap gap-2.5">
          <a className="btn" href="#projects">View My Labs</a>
          <ExternalLink className="btn btn-alt" href={SITE.learnUrl}>Knowledge Base ↗</ExternalLink>
          <ExternalLink className="btn btn-alt" href="/abran-lezama-it-resume.pdf">Resume ↗</ExternalLink>
        </div>
        {/* <div className="mt-3 flex flex-wrap gap-2.5">
          {SITE.youtubeUrl && <ExternalLink className="" href={SITE.youtubeUrl}>YouTube Channel ↗</ExternalLink>}
          {SITE.linkedinUrl && <ExternalLink className="" href={SITE.linkedinUrl}>LinkedIn ↗</ExternalLink>} 
        </div> */}
      </div>

      <div className="card glance min-w-0 animate-rise [animation-delay:.15s]">
        <h3 className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-muted">At a Glance</h3>
        <ul className="bullets space-y-2.5 text-muted [&_b]:text-ink">
          <li><b>Certifications:</b> CCNA, CompTIA A+</li>
          <li><b>Education:</b> B.S. in Computer Science</li>
          <li><b>Skills:</b> Routing, switching, VLANs, Spanning Tree, network troubleshooting, Active Directory, Windows systems administration</li>
          <li><b>Operating Systems:</b> Windows 10/11, Windows Server, Linux (Ubuntu), macOS</li>
          <li><b>Tools:</b> GNS3, Wireshark, VMware Workstation, Cisco IOS</li>
          <li><b>Hands-on:</b> Physical Cisco routers and switches, plus virtual lab environments</li>
          <li><b>Documentation:</b> Detailed lab writeups including topology, configs, and verification output</li>
        </ul>
      </div>
    </section>
  );
}
