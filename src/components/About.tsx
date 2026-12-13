
const FOCUS = [
  "I’m building networking labs covering switching, routing, VLANs, Spanning Tree, and network security.",
  "I’m expanding into Windows Server and Active Directory to cover the systems and identity side that IT support and helpdesk roles rely on.",
  "I focus on understanding not just how to configure something, but why it works and how it fails.",
  "I treat each lab as a step toward real-world IT support, helpdesk, and network engineering roles.",
  // "I make how-to videos on real Cisco switches and routers, covering setup, SSH, security, and automation.",
];

export function About() {
  return (
    <section id="about" className="pb-18">
      <hr className="mb-14 border-0 border-t border-line" />
      <div className="grid items-stretch gap-8 md:grid-cols-[1.2fr_1fr]">
        <div className="min-w-0 space-y-4 text-ink/85 [&_b]:text-ink">
          <div className="eyebrow mb-2">About</div>
          <h2 className="!mt-0 mb-3 text-[clamp(1.8rem,4vw,2.4rem)] font-extrabold tracking-tight text-ink">About Me</h2>
          <p>My name is Abran Lezama. I'm an IT professional with a <b>B.S. in Computer Science</b>, the <b>CompTIA A+</b>, and the <b>Cisco CCNA</b>, and I'm looking for roles in IT support, helpdesk, or network engineering.</p>
          <p>I've done hands-on IT work in real environments. At CR Laurence, I led a 15-workstation upgrade covering VoIP phones, monitors, Ethernet connectivity, and workstation setup. As a volunteer computer lab instructor in Puebla, Mexico, I deployed 50 Windows desktops and taught a digital literacy program to non-technical users. I also build custom PCs, handling everything from component selection to BIOS setup, Windows installs, and stress testing.</p>
          <p>My home labs is where I go deeper. I build networks and Active Directory environments from scratch, then configure, break, and troubleshoot them to understand why a configuration exists, what a fault looks like, and how to prove a fix works. Each lab is documented with topology, configs, and verification output.</p>
          <p>I also research technology topics and write detailed articles to deepen my understanding and teach others what I learn.</p>
        </div>

        <div className="card glance min-w-0">
          <h3 className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-muted">Areas of Focus</h3>
          <ul className="bullets space-y-2.5 text-muted">
            {FOCUS.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
