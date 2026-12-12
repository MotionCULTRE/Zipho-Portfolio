import Image from "next/image";
import CreativePortfolio, { CREATIVE_POSTS } from "./components/CreativePortfolio";

const recognitionUrl =
  "https://www.undp.org/arab-states/stories/30-volunteers-drive-undps-knowledge-project-impact-2025";

const selectedWork = [
  {
    category: "Applied AI",
    title: "Reviewing AI project abstracts",
    text: "I reviewed AI project abstracts for Africa University's HACK4AFRICA 2026 and the Zimbabwe Youth Innovation HackLab 2026.",
    image: "/images/creative/designs-concepts.jpg",
    alt: "Innovation and design concepts",
    links: [
      { label: "HACK4AFRICA", url: "https://aunews.africau.edu/hack4africa-2026-puts-student-innovations-to-the-test/" },
      { label: "Zimbabwe Youth Innovation HackLab", url: "https://zimbabwe.unfpa.org/en/submission/zimbabwe-youth-innovation-hacklab-2entity26" },
    ],
  },
  {
    category: "Research outreach",
    title: "500+ applications from 34 countries",
    text: "I led digital communications for ACRN's expression-of-interest campaign. The campaign drew more than 500 applications from 34 countries.",
    image: "/images/acrn-outreach-campaign.jpeg",
    alt: "Africa Clinical Research Network outreach campaign material",
    links: [],
  },
  {
    category: "Community advocacy",
    title: "#NotInMyVillage",
    text: "I led advocacy communications and visual identity for a youth-led campaign that engaged traditional leaders on child marriage and adolescent pregnancy.",
    image: "/images/not-in-my-village-campaign.jpg",
    alt: "Visual material from the Not In My Village campaign",
    links: [{ label: "Watch the campaign video", url: "https://youtu.be/F7tWVeO4E78" }],
  },
  {
    category: "Multimedia",
    title: "ACRN Podcast Series",
    text: "I design cover art and episode thumbnails, edit selected episodes in post-production, and publish across YouTube and podcast platforms.",
    image: "/images/acrn-podcast-artwork.jpeg",
    alt: "Cover artwork for the Africa Clinical Research Network podcast",
    links: [],
  },
];

const roles = [
  {
    title: "Zimbabwe Chapter Lead",
    organization: "AfriYAN Zimbabwe",
    detail: "Leading youth networks and cross-sector advocacy for adolescent and young people's wellbeing.",
  },
  {
    title: "National Facilitator",
    organization: "YPNHW Zimbabwe",
    detail: "Coordinating youth voices, health priorities, and community-centered engagement.",
  },
  {
    title: "Country Representative",
    organization: "UNITED! Movement Zimbabwe",
    detail: "Representing local priorities in a broader movement for collaboration and impact.",
  },
];

const focusAreas = [
  "Strategic communications",
  "Youth development",
  "Public health advocacy",
  "Clinical research engagement",
  "Stakeholder relations",
  "Digital campaigns",
  "Knowledge management",
  "Community mobilisation",
];

const metrics = [
  ["4+", "Leadership platforms"],
  ["30", "UNDP Impact 2025 honorees"],
  ["ZW", "Rooted in Zimbabwe"],
  ["AF", "Pan-African outlook"],
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#FAF9F5] text-[#15130F]">
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(#15130F 1px, transparent 1px), linear-gradient(90deg, #15130F 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <a
          href="#top"
          aria-label="Ziphozenkosi Ndlovu home"
          className="relative h-12 w-12"
        >
          <Image
            src="/favicon.png"
            alt=""
            fill
            sizes="48px"
            className="object-contain"
          />
        </a>
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-sm font-medium text-[#4D473B] md:flex"
        >
          <a className="transition hover:text-[#12100C]" href="#selected-work">
            Selected work
          </a>
          <a className="transition hover:text-[#12100C]" href="#youth">
            Youth
          </a>
          <a className="transition hover:text-[#12100C]" href="#creative">
            Creative
          </a>
          <a className="transition hover:text-[#12100C]" href="#featured">
            Featured
          </a>
          <a className="transition hover:text-[#12100C]" href="#contact">
            Contact
          </a>
        </nav>
        <a
          href="mailto:ziphozenkosindlovu01@gmail.com"
          className="rounded-full border border-[#15130F]/15 bg-white/70 px-4 py-2 text-sm font-semibold shadow-sm transition hover:border-[#15130F]/25 hover:bg-white"
        >
          Email
        </a>
      </header>

      <section
        id="top"
        className="section-shell relative mx-auto grid min-h-[calc(100vh-76px)] max-w-7xl items-center gap-12 px-5 pb-20 pt-10 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:pb-24"
      >
        <div className="float-delay absolute right-[-9rem] top-[-8rem] h-[28rem] w-[28rem] rounded-full border-[3rem] border-[#F3B712]/30 blur-[1px]" />
        <div className="float-slow absolute bottom-16 left-[-8rem] hidden h-72 w-72 rounded-full border-[1.5rem] border-[#2F7D74]/10 lg:block" />

        <div className="relative z-10 max-w-3xl">
          <a
            href={recognitionUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex rounded-full border border-[#C89600]/20 bg-white/80 px-4 py-2 text-sm font-semibold text-[#735600] shadow-sm transition hover:border-[#C89600]/35 hover:bg-[#FFF7D6]"
          >
            UNDP / UNV Impact 2025
          </a>

          <h1 className="mt-8 max-w-4xl text-5xl font-black leading-[0.96] tracking-tight text-[#12100C] sm:text-7xl lg:text-8xl">
            ZIPHOZENKOSI <span className="font-light">NDLOVU</span>
          </h1>

          <p className="mt-7 max-w-2xl text-xl font-semibold leading-snug text-[#2E2A23] sm:text-2xl">
            Communications for African-led research and technology
          </p>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#5C5548] sm:text-lg">
            I lead communications at the Africa Clinical Research Network, supporting
            research sites across 14+ African countries and making technical work clear
            to communities, partners and funders. My background in computer science
            and youth advocacy shapes what I care about: Africa building its own AI
            systems, with African communities shaping what those systems do and whose
            languages they serve.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#selected-work"
              className="inline-flex items-center justify-center rounded-full bg-[#F3B712] px-6 py-3 font-bold text-black shadow-[0_14px_30px_rgba(194,137,0,0.16)] transition hover:bg-[#DFA600]"
            >
              Explore Work
            </a>
            <a
              href="#creative"
              className="inline-flex items-center justify-center rounded-full bg-[#2F7D74] px-6 py-3 font-bold text-white shadow-[0_14px_30px_rgba(47,125,116,0.16)] transition hover:bg-[#24645D]"
            >
              View Creative Portfolio
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-[#15130F]/15 bg-white/65 px-6 py-3 font-bold transition hover:bg-white"
            >
              Start a Conversation
            </a>
          </div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[31rem] lg:ml-auto">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-[#E6DDCB] shadow-2xl shadow-[#6C5A31]/20">
            <Image
              src="/images/Profile.png"
              alt="Portrait of Ziphozenkosi Ndlovu"
              fill
              priority
              sizes="(min-width: 1024px) 31rem, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-5 right-5 rounded-lg border border-black/10 bg-white/85 p-4 shadow-xl backdrop-blur">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#7B620E]">
              UNDP / UNV Impact 2025
            </p>
            <p className="mt-2 text-lg font-semibold">
              1 / 30 volunteers worldwide recognised for development communications.
            </p>
          </div>
        </div>
      </section>

      <section className="relative z-10 border-y border-[#15130F]/10 bg-white/70 backdrop-blur">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-5 py-px sm:px-8 lg:grid-cols-4">
          {metrics.map(([value, label]) => (
            <div key={label} className="soft-panel py-8 text-center">
              <p className="text-3xl font-black text-[#2F7D74]">{value}</p>
              <p className="mt-2 text-sm font-medium text-[#5C5548]">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="selected-work"
        aria-labelledby="selected-work-heading"
        className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8"
      >
        <h2 id="selected-work-heading" className="text-4xl font-black tracking-tight sm:text-5xl">
          Selected work
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {selectedWork.map((item) => (
            <article key={item.title} className="overflow-hidden rounded-2xl border border-[#15130F]/10 bg-white">
              <div className="relative aspect-[16/10] overflow-hidden bg-[#F1F6F2]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 767px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-sm font-bold uppercase tracking-wide text-[#735600]">{item.category}</p>
                <h3 className="mt-2 text-2xl font-bold">{item.title}</h3>
                <p className="mt-3 leading-7 text-[#5C5548]">{item.text}</p>
                {item.links.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                    {item.links.map((link) => (
                      <li key={link.url}>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="font-semibold text-[#24645D] underline underline-offset-4"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="work"
        className="relative z-10 mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32"
      >
        <div className="mb-8 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#9A7200]">
            The professional work
          </p>
          <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
            Africa Clinical Research Network
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="card-sheen rounded-[26px] border border-[#15130F]/10 bg-[radial-gradient(circle_at_top_left,_rgba(47,125,116,0.12),transparent_42%),_#F1F6F2] p-6 shadow-[0_24px_50px_rgba(21,19,15,0.06)] sm:p-8">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#9A7200]">
              Communications Lead
            </p>
            <p className="mt-2 text-lg font-semibold text-[#15130F]">Nov 2026 to present</p>
            <p className="mt-1 text-sm text-[#5C5548]">At ACRN since July 2025</p>
            <p className="mt-5 leading-8 text-[#5C5548]">
              I lead communications across research storytelling, digital campaigns and
              multimedia. I work remotely with teams and research sites across Africa
              to translate technical priorities into public-facing content and partner materials.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {[
              {
                number: "01",
                title: "ACRN Podcast Series",
                text: "Cover artwork and episode thumbnails, post-production editing, and publishing across YouTube and every distribution platform. Recent series: Why Nigeria Built PVAC, Building Nigeria's Clinical Trials Engine, and Financing the Future.",
                tags: ["Cover art", "Post-production", "Publishing"],
              },
              {
                number: "02",
                title: "Digital & social",
                text: "Channel strategy and daily management across ACRN platforms, campaign rollout, and tooling to pull engagement metrics automatically instead of by hand.",
                tags: ["Channels", "Campaigns", "Analytics"],
              },
              {
                number: "03",
                title: "Site Networks",
                text: "Communicating the reach, capacity and credibility of ACRN's continental constellation of research sites to the sponsors and investigators choosing where to run trials.",
                tags: ["Partner collateral", "Capacity stories"],
              },
              {
                number: "04",
                title: "Media & press",
                text: "Press releases, media strategy, and broadcast outreach: negotiating radio placements and briefing journalists on Africa-led research.",
                tags: ["Press releases", "Broadcast", "Media strategy"],
              },
              {
                number: "05",
                title: "Brand & template systems",
                text: "A reusable editable library so the whole team ships on-brand: social carousels, blog graphics, podcast artwork, press release templates, video intros and outros, letterhead.",
                tags: ["Design system", "Templates", "Governance"],
              },
              {
                number: "06",
                title: "Web & publishing",
                text: "Website improvements and authored editorial on acrnhealth.com, including trial launch announcements and network recruitment drives.",
                tags: ["Editorial", "Site builds", "Knowledge mgmt"],
              },
            ].map((item) => (
              <article key={item.title} className="card-sheen rounded-[22px] border border-[#15130F]/10 bg-white p-5 shadow-[0_18px_36px_rgba(21,19,15,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(21,19,15,0.09)]">
                <p className="text-sm font-black text-[#9A7200]">{item.number}</p>
                <h3 className="mt-3 text-2xl font-black text-[#15130F]">{item.title}</h3>
                <p className="mt-4 leading-7 text-[#5C5548]">{item.text}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-[#FFF4C9] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#725500]">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <h3 className="text-3xl font-black text-[#15130F]">Before ACRN</h3>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {[
              {
                org: "UN Office of the Special Adviser on Africa",
                role: "Multimedia Content Developer",
                year: "2025",
                description: "Advocacy publications, infographics, posters and digital assets for the Africa Dialogue Series 2025, OSAA annual reports and the Academic Conference on Africa.",
              },
              {
                org: "Motion Culture Creations",
                role: "Creative Designer",
                year: "2018 — present",
                description: "Independent creative practice: campaign identity, event branding, print and motion for civil society and private clients.",
              },
              {
                org: "PDUex Africa",
                role: "Tech Support Engineer",
                year: "2025",
                description: "Technical support and systems work, feeding the engineering literacy behind the digital tools I now build for comms teams.",
              },
              {
                org: "National University of Science & Technology",
                role: "BSc Computer Science",
                year: "2020 — 2024",
                description: "The reason my communications work ships software, not just slides.",
              },
            ].map((item) => (
              <article key={item.org} className="card-sheen rounded-[22px] border border-[#15130F]/10 bg-white p-6 shadow-[0_18px_36px_rgba(21,19,15,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(21,19,15,0.09)]">
                <div className="flex items-center justify-between gap-4">
                  <h4 className="text-xl font-black text-[#15130F]">{item.org}</h4>
                  <span className="text-sm font-bold uppercase tracking-[0.12em] text-[#9A7200]">{item.year}</span>
                </div>
                <p className="mt-3 text-lg font-semibold text-[#2F7D74]">{item.role}</p>
                <p className="mt-4 leading-7 text-[#5C5548]">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="youth"
        className="relative z-10 bg-[#F1F6F2] px-5 py-24 sm:px-8 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-4xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#9A7200]">
              The youth side
            </p>
            <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
              Nine years, one network, every rung.
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#5C5548]">
              Nine years climbing one network from sector representative to national lead. Convened
              by the National AIDS Council in 2007, YPNHW is the coordinated voice of young people
              in Zimbabwe&apos;s health response.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {[
              ["2018 — 19", "Youth in Arts sector representative", "YPNHW"],
              ["2020 — 21", "District Facilitator", "Gwanda"],
              ["2022 — 23", "Provincial Facilitator", "Matabeleland South"],
              ["2024 — 25", "Deputy National & Southern Region Facilitator", "YPNHW Zimbabwe"],
              ["2026 — 27", "National Facilitator", "1,600+ AYP · 85 districts · 10 provinces"],
            ].map(([year, title, place]) => (
              <article key={title} className="card-sheen rounded-[22px] border border-[#15130F]/10 bg-white p-5 shadow-[0_18px_36px_rgba(21,19,15,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(21,19,15,0.09)]">
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#9A7200]">{year}</p>
                <h3 className="mt-3 text-xl font-black text-[#15130F]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#5C5548]">{place}</p>
              </article>
            ))}
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                role: "Zimbabwe Chapter Lead",
                org: "AfriYAN Zimbabwe",
                detail: "Leading youth networks and cross-sector advocacy for adolescent and young people's wellbeing.",
              },
              {
                role: "Country Representative",
                org: "UNITED! Movement Zimbabwe",
                detail: "Carrying local health priorities into a wider continental movement.",
              },
              {
                role: "Communications Focal Point",
                org: "AfriYAN & YPNHW",
                detail: "National communications strategy, campaign design and visibility reporting across 85 districts.",
              },
            ].map((item) => (
              <article key={item.org} className="card-sheen rounded-[22px] border border-[#15130F]/10 bg-white p-7 shadow-[0_18px_36px_rgba(21,19,15,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(21,19,15,0.09)]">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#9A7200]">{item.role}</p>
                <h3 className="mt-4 text-2xl font-black text-[#15130F]">{item.org}</h3>
                <p className="mt-5 leading-7 text-[#5C5548]">{item.detail}</p>
              </article>
            ))}
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="rounded-lg border border-[#15130F]/10 bg-white p-6 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#9A7200]">Signature campaign</p>
              <h3 className="mt-3 text-3xl font-black text-[#15130F]">#NotInMyVillage</h3>
              <p className="mt-4 leading-8 text-[#5C5548]">
                I led advocacy communications and visual identity for this youth-led campaign,
                which engaged chiefs, village heads and other community leaders on child marriage
                and adolescent pregnancy. The campaign involved UNFPA Zimbabwe and the National
                AIDS Council.
              </p>
            </div>
            <div className="rounded-lg border border-[#15130F]/10 bg-white p-6 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#9A7200]">Rooms I sit in</p>
              <ul className="mt-4 space-y-3 text-[#5C5548]">
                <li>• Joint SDGs &amp; UN Cooperation Framework Steering Committee</li>
                <li>• Youth Health Indaba, ZITF 2025 — panelist</li>
                <li>• SRHR Youth Summit, Bulawayo</li>
                <li>• UNFPA, UNAIDS &amp; line ministry proposal development</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {[
              {
                file: "/images/youthconnekt-2026-audience.JPG",
                alt: "Attendees seated in the front row of a conference session",
                caption: "YouthConnekt Africa Summit, Kigali, 2026",
              },
              {
                file: "/images/conference-2026.JPG",
                alt: "Ziphozenkosi Ndlovu speaking at a conference",
                caption: "Speaking and events",
              },
            ].map((photo) => (
              <figure key={photo.file} className="overflow-hidden rounded-2xl border border-[#15130F]/10 bg-white">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={photo.file}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-4 py-3 text-sm text-[#5C5548]">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section
        id="creative"
        className="relative z-10 bg-[#FDFBF4] px-5 py-24 sm:px-8 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-4xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#9A7200]">
              Creative &amp; design
            </p>
            <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
              Creative work with clarity and purpose.
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#5C5548]">
              From podcast production to campaign identity, I build systems that make complex health and youth narratives easier to understand, trust and act on.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {[
              ["Podcast production", "Cover art, thumbnails, post-production edit, end screens, multi-platform publishing."],
              ["Video editing", "Lead editor on conference films and campaign video; intros, outros and motion packages."],
              ["Campaign identity", "Visual systems for national health campaigns, from concept through community rollout."],
              ["Publication design", "Annual reports, research digests, infographics and advocacy publications for UN and research audiences."],
              ["Event branding", "Event marks, theme concepts, badges, stage and signage systems."],
              ["Template systems", "Editable libraries that let non-designers stay on brand at speed."],
            ].map(([title, text]) => (
              <article key={title} className="card-sheen rounded-[22px] border border-[#15130F]/10 bg-white p-6 shadow-[0_18px_36px_rgba(21,19,15,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(21,19,15,0.09)]">
                <h3 className="text-2xl font-black text-[#15130F]">{title}</h3>
                <p className="mt-4 leading-7 text-[#5C5548]">{text}</p>
              </article>
            ))}
          </div>

          <div className="card-sheen mt-12 rounded-[22px] border border-[#15130F]/10 bg-white p-5 shadow-[0_18px_36px_rgba(21,19,15,0.04)]">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#9A7200]">
              Brand systems live at
            </p>
            <p className="mt-3 text-lg text-[#5C5548]">
              ACRN · UN OSAA · UNFPA Zimbabwe · National AIDS Council · AfriYAN · YPNHW
            </p>
          </div>

          <div className="mt-14">
            <CreativePortfolio posts={CREATIVE_POSTS} />
          </div>
        </div>
      </section>

      <section
        id="featured"
        className="relative z-10 mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32"
      >
        <div className="mb-8 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#9A7200]">
            Featured &amp; published
          </p>
          <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
            Where the work shows up.
          </h2>
        </div>

        <div className="space-y-4">
          {[
            {
              title: "UNDP / United Nations Volunteers",
              detail: "Impact 2025 — named one of 30 global volunteers for development communications",
              year: "2025",
            },
            {
              title: "UNFPA Zimbabwe",
              detail: "Youth voices take centre stage at World Population Day commemorations",
              year: "2023",
              href: "https://zimbabwe.unfpa.org/en/news/youth-voices-take-center-stage-world-population-day-commemorations",
            },
            {
              title: "Y+ Global",
              detail: "Youth Statement for the 2023 United Nations High-Level Meeting on Universal Health Coverage",
              year: "2023",
              href: "https://www.yplusglobal.org/docs/resources/Youth%20Statement%20for%20the%202023%20United%20Nations%20High-Level%20Meeting%20on%20Universal%20Health%20Coverage.pdf",
            },
            {
              title: "Zimbabwe UN",
              detail: "High-level SDG checkpoint puts inclusion at the centre of the Zimbabwe–UN partnership",
              year: "2023",
              href: "https://zimbabwe.un.org/en/312581-high-level-sdg-checkpoint-puts-inclusion-centre-zimbabwe%E2%80%93un-partnership",
            },
            {
              title: "The Herald",
              detail: "Youth take lead role to fight teenage pregnancies",
              year: "2023",
              href: "https://www.heraldonline.co.zw/youth-take-lead-role-to-fight-teenage-pregnancies/",
            },
            {
              title: "Global Health Training Centre",
              detail: "Community member profile, communications & media",
              year: "—",
              href: "https://globalhealthtrainingcentre.tghn.org/community/members/1175515/",
            },
          ].map((item) => (
            <a
              key={`${item.title}-${item.year}`}
              href={item.href ?? recognitionUrl}
              target={item.href ? "_blank" : undefined}
              rel={item.href ? "noreferrer" : undefined}
              className="card-sheen block rounded-[22px] border border-[#15130F]/10 bg-white p-5 shadow-[0_18px_36px_rgba(21,19,15,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(21,19,15,0.09)]"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.15em] text-[#9A7200]">{item.title}</p>
                  <p className="mt-2 text-lg text-[#15130F]">{item.detail}</p>
                </div>
                <span className="text-sm font-bold uppercase tracking-[0.12em] text-[#2F7D74]">{item.year}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:pb-32">
        <div className="card-sheen grid overflow-hidden rounded-[28px] border border-[#15130F]/10 bg-white shadow-[0_22px_48px_rgba(21,19,15,0.06)] lg:grid-cols-[0.9fr_1.1fr]">
          <div className="bg-[#FFF1B8] p-8 text-[#15130F] sm:p-10 lg:p-12">
            <p className="text-sm font-bold uppercase tracking-[0.2em]">
              Recognition
            </p>
            <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
              Featured by UNDP Impact 2025.
            </h2>
          </div>
          <div className="p-8 sm:p-10 lg:p-12">
            <p className="text-xl leading-9 text-[#5C5548]">
              Recognised as one of 30 global volunteers for exceptional
              contributions to development communications through the United
              Nations Volunteers programme.
            </p>
            <a
              href={recognitionUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-[#2F7D74] px-6 py-3 font-bold text-white transition hover:bg-[#24645D]"
            >
              View Recognition
            </a>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="relative z-10 bg-[#090B0D] px-5 pb-24 pt-12 text-[#F7F4F1] sm:px-8 lg:pb-32"
      >
        <div className="mx-auto max-w-[1380px]">
          <h2 className="max-w-[1200px] text-[clamp(3.8rem,6vw,7.5rem)] font-black leading-[0.85] tracking-[-0.07em] text-[#F4F1ED] sm:text-[clamp(3.8rem,6vw,7.5rem)]">
            LET&apos;S BUILD
            <br />
            SOMETHING
            <br />
            <span className="text-[#F3B712]">VISIBLE.</span>
          </h2>

          <p className="mt-8 max-w-[760px] text-xl leading-[1.5] text-[#EDE7DF] sm:text-2xl">
            Open to collaborations, partnerships, speaking engagements, advocacy initiatives and
            strategic communications projects.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {[
              {
                title: "LinkedIn",
                handle: "ziphozenkosi-ndlovu",
                href: "https://www.linkedin.com/in/ziphozenkosi-ndlovu-902ba3203/",
              },
              {
                title: "Twine",
                handle: "ZiphozenkosiNdlovu",
                href: "https://www.twine.net/ZiphozenkosiNdlovu",
              },
              {
                title: "ACRN",
                handle: "author/zipho",
                href: "https://acrnhealth.com/author/zipho/",
              },
              {
                title: "TGHN",
                handle: "global health training centre",
                href: "https://globalhealthtrainingcentre.tghn.org/community/members/1175515/",
              },
              {
                title: "Instagram",
                handle: "@motionculture_",
                href: "https://www.instagram.com/motionculture_/",
              },
              {
                title: "X",
                handle: "@motionculture_",
                href: "https://x.com/motionculture_",
              },
              {
                title: "Facebook",
                handle: "Ziphozenkosi Ndlovu",
                href: "https://www.facebook.com/profile.php?id=100086867571567",
              },
            ].map((item) => (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="group border border-white/80 bg-[#0F1113] px-6 py-5 text-left transition duration-200 hover:-translate-y-1 hover:border-[#F3B712] hover:bg-[#141719]"
              >
                <span className="block text-3xl font-black tracking-[-0.06em] text-[#F4F1ED] transition group-hover:text-white">
                  {item.title}
                </span>
                <span className="mt-4 block text-base text-[#D7D1C6]">{item.handle}</span>
              </a>
            ))}
          </div>

          <div className="mt-10 border-t border-white/25 pt-5 text-sm text-[#D7D1C6] sm:text-base">
            <a href="mailto:info@ziphozenkosi.com" className="hover:text-white">
              info@ziphozenkosi.com
            </a>
            <span className="mx-3 inline-block">•</span>
            <span>ziphozenkosi.com</span>
            <span className="mx-3 inline-block">•</span>
            <span>Harare, Zimbabwe</span>
          </div>
        </div>
      </section>
    </main>
  );
}
