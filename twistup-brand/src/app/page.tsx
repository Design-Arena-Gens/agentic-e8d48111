const pillars = [
  {
    title: "Purity First",
    description:
      "Crystal filtration and clean ingredients expressed through negative space, soft gradients, and controlled typography.",
  },
  {
    title: "Twist-to-Life Motion",
    description:
      "An orbiting motif and layered rings reference the twist-cap action and subtle release of flavor and carbonation.",
  },
  {
    title: "Balanced Energy",
    description:
      "Breathable layouts, confident uppercase headlines, and poised accent strokes keep the system fresh but never loud.",
  },
];

const colors = [
  {
    name: "Mist White",
    hex: "#F6F7F4",
    role: "Primary surface / packaging core",
  },
  {
    name: "Charcoal Ink",
    hex: "#131619",
    role: "Core typography / logo wordmark",
  },
  {
    name: "Mint Aqua",
    hex: "#54C7B1",
    role: "Signature accent / motion trail",
  },
  {
    name: "Tangerine Zest",
    hex: "#FFB27A",
    role: "Secondary spark / seasonal highlight",
  },
  {
    name: "Mist Grey",
    hex: "#D9DEDC",
    role: "Structure dividers / UI neutrals",
  },
];

const flavors = [
  {
    name: "Lemon-Lime Lift",
    palette: ["#E8FFFB", "#9DE8C9", "#226F61"],
    notes: "Zesty citrus tension with mint aqua as the base accent.",
  },
  {
    name: "Berry Current",
    palette: ["#F3E8FF", "#B68CF0", "#3B2B4F"],
    notes: "Deep berry gradient trimmed with the coral twist band.",
  },
  {
    name: "Mango Drift",
    palette: ["#FFF3E2", "#FFC07A", "#62401A"],
    notes: "Sun-soaked warmth cooled by the signature mint halo.",
  },
  {
    name: "Classic Cola",
    palette: ["#F5F4F2", "#2C2F33", "#975E34"],
    notes: "Retro cola richness with charcoal precision.",
  },
  {
    name: "Watermelon Mist",
    palette: ["#F1FFF6", "#9EE0C6", "#E46D7C"],
    notes: "Crystalline greens accented by a refreshing blush.",
  },
];

const touchpoints = [
  {
    label: "Packaging system",
    detail: "Vertical can architecture, orbit rings, flavor badge, textured cap.",
  },
  {
    label: "Digital presence",
    detail: "Open, modular layouts with responsive motion ribbons and microcopy.",
  },
  {
    label: "Retail experience",
    detail: "Back-lit display shelves with rotating mint gradients and halo lighting.",
  },
  {
    label: "Merchandise",
    detail: "Soft-touch bottles, twist grip tees, and gradient hydration cards.",
  },
];

const typography = [
  {
    name: "Headlines — STERN GROTESK",
    description:
      "Bold, tightly tracked uppercase for confident statements. Use 80/80 tracking, no italics.",
  },
  {
    name: "Body — GEIST",
    description:
      "Friendly geometric sans for readable storytelling at 14–18px with generous leading.",
  },
  {
    name: "Numerics & Data — Geist Mono",
    description:
      "Used sparingly for flavor stats, sustainability metrics, and production codes.",
  },
];

const motion = [
  "30° angular rotation becomes the core twist motif across iconography.",
  "Soft easing curves (ease-in-out-quart) replicate the cap’s release of pressure.",
  "Gradient ribbons travel left-to-right to mirror fresh air flow with each twist.",
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-20 px-6 py-16 md:px-10 lg:px-16">
      <section className="brand-card relative overflow-hidden px-8 py-12 sm:px-12 sm:py-16">
        <div className="absolute inset-x-10 top-10 h-24 rounded-full bg-waterline blur-3xl" />
        <div className="relative grid gap-10 sm:grid-cols-[1.2fr_1fr] sm:items-start">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-3 rounded-full bg-waterline px-5 py-2 text-xs font-medium uppercase tracking-[0.28em] text-graphite">
              TwistUp Brand World
            </div>
            <h1 className="text-4xl font-semibold leading-tight text-ink sm:text-5xl lg:text-6xl">
              Flavor in Motion — Purity, Poise, and the Signature Twist.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-graphite/80 sm:text-lg">
              TwistUp reinvents refreshment through a precision twist-cap that
              seals in lively carbonation until the exact moment of release. The
              identity merges calm neutrals with mint aqua energy, echoing
              crystal clarity and controlled excitement in every detail.
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              {pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-3xl border border-divider bg-white/70 p-5 shadow-sm shadow-[rgba(15,23,21,0.08)] backdrop-blur"
                >
                  <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-graphite">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm text-graphite/75">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col items-center gap-6 rounded-[28px] bg-surface-muted/70 p-8 text-center shadow-inner">
            <div className="twist-mark" aria-hidden="true">
              <span className="absolute h-20 w-20 rounded-full border border-white/60 opacity-60 blur-md" />
            </div>
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.3em] text-graphite/70">
                Signature Mark
              </p>
              <p className="text-sm text-graphite/80">
                Circular tension rings depict the two-stage twist release,
                anchoring the logomark in effortless motion.
              </p>
            </div>
            <div className="w-full space-y-3 rounded-2xl border border-divider bg-white/70 p-6 text-left shadow-sm shadow-[rgba(20,32,28,0.06)]">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-graphite/75">
                Wordmark
              </p>
              <p className="text-2xl font-semibold tracking-[0.08em] text-ink">
                TWIST<span className="text-graphite/65">UP</span>
              </p>
              <p className="text-sm text-graphite/75">
                The logotype remains fixed in charcoal ink with a subtle lift on
                the “UP” terminal to imply ascension.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="rounded-[28px] border border-divider bg-white/80 p-10 shadow-[0_24px_60px_rgba(19,22,25,0.08)]">
          <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-graphite/70">
            Color Atmosphere
          </h2>
          <p className="mt-4 text-3xl font-semibold text-ink">
            Clean neutrals with mint aqua lift and a whisper of tangerine.
          </p>
          <p className="mt-4 max-w-xl text-base text-graphite/75">
            Surfaces stay breathable with Mist White and Mist Grey, letting the
            Mint Aqua signature band glide across packaging and digital touch
            points. Tangerine appears sparingly, signaling flavor cues and
            product launches without overwhelming the calm.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {colors.map((color) => (
              <div
                key={color.name}
                className="flex flex-col justify-between rounded-3xl border border-divider bg-white/70 p-5 shadow-sm"
              >
                <span
                  className="h-20 w-full rounded-2xl"
                  style={{ backgroundColor: color.hex }}
                />
                <div className="mt-4 space-y-1 text-sm">
                  <p className="font-medium text-graphite">{color.name}</p>
                  <p className="text-xs uppercase tracking-[0.25em] text-graphite/60">
                    {color.hex}
                  </p>
                  <p className="text-sm text-graphite/70">{color.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[28px] border border-divider bg-white/80 p-10 shadow-[0_24px_60px_rgba(19,22,25,0.08)]">
          <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-graphite/70">
            Typography Stack
          </h2>
          <p className="mt-4 text-base text-graphite/80">
            Typography is a study in clarity. Headline letterforms are tight and
            vertical, body copy remains easy and conversational, and data points
            lean on the mono weight for premium precision.
          </p>
          <div className="mt-6 space-y-5">
            {typography.map((type) => (
              <div
                key={type.name}
                className="rounded-2xl border border-divider bg-surface-muted/70 p-5"
              >
                <p className="text-sm font-semibold text-graphite">{type.name}</p>
                <p className="mt-2 text-sm text-graphite/70">{type.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
        <div className="rounded-[32px] border border-divider bg-white/90 p-10 shadow-[0_26px_64px_rgba(19,22,25,0.1)]">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-graphite/70">
              Packaging Concept
            </h2>
            <div className="twist-cap w-20" aria-hidden="true" />
          </div>
          <p className="mt-4 text-3xl font-semibold text-ink">
            The vertical can embraces the twist: cap, orbit, release.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="brand-can">
              <div className="brand-can-content space-y-5 text-left">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-waterline px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.28em] text-graphite/75">
                    Twist Band
                  </span>
                  <span className="rounded-full bg-highlight px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.28em] text-graphite/70">
                    Aroma Seal
                  </span>
                </div>
                <div className="space-y-3">
                  <p className="text-sm uppercase tracking-[0.4em] text-graphite/80">
                    TWISTUP
                  </p>
                  <p className="text-4xl font-semibold text-ink">Lemon-Lime Lift</p>
                </div>
                <div className="rounded-3xl border border-white/50 bg-waterline/80 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-graphite/60">
                    Notes
                  </p>
                  <p className="mt-2 text-sm text-graphite/75">
                    Mint aqua orbit, zesty citrus mist, microbubble shimmer.
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-5 text-sm text-graphite/75">
              <p>
                The TwistUp can leans into tactile minimalism: a matte Mist
                White shell with a satin mint band that cues the release motion.
                The twist-cap carries a soft knurl pattern, amplifying grip and
                echoing the concentric rings of the logo.
              </p>
              <p>
                Each flavor introduces its own “drift” gradient that transitions
                from the signature mint into the respective fruit tone, while
                keeping typography and spacing consistent for shelf confidence.
              </p>
              <div className="rounded-2xl border border-divider bg-surface-muted/70 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-graphite/70">
                  Sustainability
                </p>
                <p className="mt-2 text-sm text-graphite/75">
                  70% post-consumer aluminum, waterless ink application,
                  recyclable twist-cap with low energy mold.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="rounded-[32px] border border-divider bg-white/90 p-10 shadow-[0_26px_64px_rgba(19,22,25,0.1)]">
          <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-graphite/70">
            Flavor System
          </h2>
          <p className="mt-4 text-base text-graphite/75">
            Flavor palettes stay mindful—each stack holds two tonal anchors and
            a rich grounding shade. The mint accent threads through every mix
            for instant brand recognition.
          </p>
          <div className="mt-6 space-y-5">
            {flavors.map((flavor) => (
              <div
                key={flavor.name}
                className="rounded-3xl border border-divider bg-surface-muted/60 p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-graphite">
                    {flavor.name}
                  </p>
                  <div className="flex gap-2">
                    {flavor.palette.map((tone) => (
                      <span
                        key={tone}
                        className="h-8 w-8 rounded-full border border-white/50 shadow-sm"
                        style={{ backgroundColor: tone }}
                        aria-label={`${flavor.name} color ${tone}`}
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-3 text-sm text-graphite/70">{flavor.notes}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.05fr_1fr]">
        <div className="rounded-[32px] border border-divider bg-white/90 p-10 shadow-[0_24px_60px_rgba(19,22,25,0.08)]">
          <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-graphite/70">
            Motion & Interaction
          </h2>
          <p className="mt-4 text-3xl font-semibold text-ink">
            A calm rhythm punctuated by a confident twist.
          </p>
          <ul className="mt-6 space-y-4 text-sm text-graphite/75">
            {motion.map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-2xl border border-divider bg-surface-muted/60 p-5"
              >
                <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-[#54C7B1]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-3xl border border-divider bg-waterline/70 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-graphite/70">
              Digital Guideline
            </p>
            <p className="mt-3 text-sm text-graphite/75">
              Hover states expand radial mint glows by 6px, while scroll-based
              reveals rotate the twist mark by 12°. Micro-interactions should
              complete within 320ms to feel agile yet composed.
            </p>
          </div>
        </div>
        <div className="rounded-[32px] border border-divider bg-white/90 p-10 shadow-[0_24px_60px_rgba(19,22,25,0.08)]">
          <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-graphite/70">
            Touchpoint Matrix
          </h2>
          <div className="mt-6 space-y-5">
            {touchpoints.map((touch) => (
              <div
                key={touch.label}
                className="rounded-2xl border border-divider bg-surface-muted/55 p-5"
              >
                <p className="text-xs uppercase tracking-[0.28em] text-graphite/70">
                  {touch.label}
                </p>
                <p className="mt-2 text-sm text-graphite/80">{touch.detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-[26px] border border-divider bg-white/80 p-6 floating-dash">
            <p className="text-xs uppercase tracking-[0.3em] text-graphite/60">
              Tone of Voice
            </p>
            <p className="mt-3 text-sm text-graphite/80">
              A confident whisper. Speak with clarity, celebrate refreshment,
              invite experimentation. Avoid cluttered language; let momentum be
              felt through concise phrasing.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 grid gap-6 rounded-[36px] border border-divider bg-white/85 p-10 shadow-[0_26px_64px_rgba(19,22,25,0.1)] lg:grid-cols-[1.1fr_1fr]">
        <div className="space-y-6">
          <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-graphite/70">
            Brand Grid
          </h2>
          <p className="text-3xl font-semibold text-ink">
            From cap twist to sip, the system breathes refinement with purposeful
            energy.
          </p>
          <p className="text-base text-graphite/75">
            Each component—logo, color, typography, imagery—anchors on a clean,
            gridded baseline. Motion lines and mint ribbons cut across the grid
            at intentional 18° and 36° angles to mirror the twist performance
            and keep layouts dynamic yet controlled.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-divider bg-surface-muted/65 p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-graphite/70">
                Photography
              </p>
              <p className="mt-2 text-sm text-graphite/75">
                High-key lighting, suspended droplets, floating fruit slices, and
                mint-toned shadows to accentuate freshness.
              </p>
            </div>
            <div className="rounded-3xl border border-divider bg-surface-muted/65 p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-graphite/70">
                Illustration
              </p>
              <p className="mt-2 text-sm text-graphite/75">
                Minimal line-work, concentric arcs, and gradient trails that
                follow the twist direction.
              </p>
            </div>
          </div>
        </div>
        <div className="grid min-h-[320px] place-items-center rounded-[30px] border border-divider bg-waterline/70 p-8 shadow-inner grid-soft">
          <div className="relative flex h-36 w-36 items-center justify-center rounded-full bg-white/80 shadow-[0_20px_55px_rgba(84,199,177,0.28)]">
            <div className="absolute inset-3 rounded-full border border-[#92E0D0]/70" />
            <div className="absolute inset-6 rounded-full border border-[#54C7B1]/90 rotate-12" />
            <div className="absolute inset-9 rounded-full border border-[#FFB27A]/70 rotate-[32deg]" />
            <div className="relative text-center">
              <p className="text-[0.65rem] uppercase tracking-[0.35em] text-graphite/70">
                Twist
              </p>
              <p className="mt-2 text-lg font-semibold text-ink">Release</p>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-center text-sm text-graphite/75">
            Use this “twist halo” as a hero motif across campaigns, motion
            graphics, and limited drops to maintain instant recognition.
          </p>
        </div>
      </section>
    </main>
  );
}
