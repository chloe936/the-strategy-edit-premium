"use client";

import React, { useMemo, useState } from "react";

type WedgeKey = "research" | "creative" | "events";

export default function StrategyEditSite() {
  // ---------------- State ----------------
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [wedge, setWedge] = useState<WedgeKey>("research");
  const [capFilter, setCapFilter] = useState("All");
  const [capQuery, setCapQuery] = useState("");

  // ---------------- Carousel ----------------
  // Place these files in /public/images/
  const gallery = [
    { src: "/images/solana-event.png", alt: "Solana ecosystem activation" },
    { src: "/images/allica-panel.png", alt: "Allica Bank panel" },
    { src: "/images/allica-balloon.png", alt: "Allica Bank DOES balloon" },
    { src: "/images/summit-2024.png", alt: "Cultural summit 2024" },
  ];

  // ---------------- Capsules & Insights ----------------
  const capCategories = ["All", "Tech", "Beauty", "Finance", "B2B", "Government", "Entertainment"];

  const capsulesData = [
    {
      id: 1,
      title: "Geny beauty tech growth system",
      summary:
        "Beauty tech assistant shaping client communications and pipeline. Combined UXR, messaging and lightweight automation to move from experiments to momentum.",
      tags: ["Beauty", "Tech"],
    },
    {
      id: 2,
      title: "NHS service discovery",
      summary: "Translated complex patient journeys into clear opportunities aligned to GDS standards.",
      tags: ["Government", "Tech"],
    },
    {
      id: 3,
      title: "Solana experience pop up",
      summary: "Curated an institutional meets culture activation with wayfinding, signage and speaker flow.",
      tags: ["Tech", "Entertainment"],
    },
    {
      id: 4,
      title: "Fintech founder funnel",
      summary: "Mentored GTM and narrative; created lightweight measurement loops for early traction.",
      tags: ["Finance", "B2B"],
    },
    {
      id: 5,
      title: "Akuna TV audience insight",
      summary: "Qual and quant study informed partnership roadmap.",
      tags: ["Entertainment", "Tech"],
    },
    {
      id: 6,
      title: "Gov digital consent patterns",
      summary: "Mapped data consent behaviours; recommended privacy aware communications patterns.",
      tags: ["Government", "B2B"],
    },
  ];

  const insightsData = [
    {
      title: "The Celebrity Beauty Brand Playbook",
      blurb: "How cultural capital, community and category design shape modern beauty.",
      href: "https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7293663838489509888",
    },
    {
      title: "Brand Strategy for Fintech Startups: What You Need To Know For Sure",
      blurb: "From regulation to resonance: translating trust into traction.",
      href: "https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7293663838489509888",
    },
    {
      title: "What Is a Brand? It’s Not What You Sell…It’s How You Make People Feel.",
      blurb: "On identity, ritual and the feelings that scale products into culture.",
      href: "https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7293663838489509888",
    },
  ];

  // Search across all items, then apply tag filter
  const filteredCapsules = useMemo(() => {
    const query = capQuery.trim().toLowerCase();
    const queried = query
      ? capsulesData.filter((c) =>
          (c.title + " " + c.summary + " " + c.tags.join(" ")).toLowerCase().includes(query)
        )
      : capsulesData;
    return capFilter === "All" ? queried : queried.filter((c) => c.tags.includes(capFilter));
  }, [capQuery, capFilter]);

  // ---------------- Helpers ----------------
  const buildMailTo = ({ name, email, company, message }: typeof formData) => {
    const subject = encodeURIComponent(`New Enquiry from ${name || "Website Visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nCompany: ${company}\nMessage: ${message}`
    );
    return `mailto:chloe@thestrategyedit.co.uk?subject=${subject}&body=${body}`;
  };
  const mailTo = buildMailTo(formData);

  return (
    <div className="min-h-screen bg-[#f6f3ee] text-zinc-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-[#1a1816] text-white border-b border-[#2c2a28] backdrop-blur-sm shadow-sm z-50 transition">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="font-serif text-xl tracking-tight flex items-center gap-2">
            <span className="inline-block w-3 h-3 bg-white rounded-full animate-pulse" />
            The Strategy Edit <span className="text-sm font-light italic">with Chloe</span>
          </div>
          <div className="flex gap-8 text-sm">
            <a href="#expertise" className="hover:text-zinc-300 transition">Expertise</a>
            <a href="#capsules" className="hover:text-zinc-300 transition">Capsules</a>
            <a href="#enquiries" className="hover:text-zinc-300 transition">Partner</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 bg-[#fffdf8]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm uppercase tracking-wider text-zinc-500 mb-6">A Living Hub of Premium Strategy</p>
          <h1 className="font-serif text-5xl md:text-7xl leading-tight mb-8">
            Where research and creativity converge
          </h1>
          <p className="text-lg text-zinc-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            The Strategy Edit is not a portfolio, and it's not an agency. It's a premium invitation
            into a world of thinking, creating, and activating impact where work across industries
            converges into one curated ecosystem.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <a href="#insights" className="px-8 py-3 bg-zinc-900 text-white text-sm tracking-wide hover:bg-zinc-800 transition">
              Explore the Three Wedges
            </a>
            <a href="#enquiries" className="px-8 py-3 border border-zinc-900 text-sm tracking-wide hover:bg-zinc-50 transition">
              Work with Chloe
            </a>
          </div>
        </div>
      </section>

      {/* Carousel */}
      <section className="py-12 bg-[#fffdf8]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory">
            {gallery.map((g) => (
              <div
                key={g.src}
                className="snap-start inline-block w-80 h-56 rounded-xl flex-shrink-0 overflow-hidden bg-zinc-200"
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insights */}
      <section id="insights" className="py-24 px-6 bg-[#fffdf8]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-serif text-3xl">Latest Insights</h3>
            <a
              className="hidden md:inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm bg-[#0A66C2] text-white hover:opacity-90"
              href="https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7293663838489509888"
              target="_blank"
              rel="noreferrer"
            >
              Subscribe on LinkedIn
            </a>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {insightsData.map((i) => (
              <div key={i.title} className="rounded-2xl border border-[#e7e1d8] bg-white p-6">
                <h4 className="font-serif text-xl mb-2">{i.title}</h4>
                <p className="text-zinc-600 mb-4">{i.blurb}</p>
                <a className="text-sm underline underline-offset-4 hover:no-underline" href={i.href} target="_blank" rel="noreferrer">
                  Read on LinkedIn →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Wedges */}
      <section id="expertise" className="py-32 px-6 bg-[#fffdf8]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm uppercase tracking-wider text-zinc-500 mb-4">How Chloe Works</p>
            <h2 className="font-serif text-4xl md:text-5xl mb-6">Three Wedges of Expertise</h2>
            <p className="text-zinc-600 max-w-2xl mx-auto">
              Strategy expressed through research, creative direction, and cultural experiences.
            </p>
          </div>

          {/* Toggle */}
          <div className="flex justify-center mb-10">
            <div className="inline-flex items-center gap-1 rounded-full border border-[#e7e1d8] bg-white p-1 shadow-sm">
              {(["research", "creative", "events"] as WedgeKey[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setWedge(tab)}
                  className={`px-4 md:px-6 py-2 rounded-full text-sm transition ${
                    wedge === tab ? "bg-zinc-900 text-white" : "text-zinc-700 hover:bg-zinc-100"
                  }`}
                  aria-pressed={wedge === tab}
                >
                  {tab === "research" ? "User Research" : tab === "creative" ? "Creative Strategy" : "Events & Speaking"}
                </button>
              ))}
            </div>
          </div>

          {/* Panels */}
          <div className="max-w-4xl mx-auto space-y-8">
            {wedge === "research" && (
              <div className="rounded-3xl border border-[#e7e1d8] bg-[#fffdf8] p-8 md:p-10 shadow-sm">
                <h3 className="font-serif text-3xl mb-3">User Research</h3>
                <p className="text-zinc-700 leading-relaxed mb-6">
                  Grounded in user centred design. Projects across the NHS, UK Government, Akuna TV, Solana and fintech—translating complexity into clarity that improves services, products and experiences at scale.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {["Group chats", "LinkedIn community"].map((f) => (
                    <span key={f} className="inline-flex items-center gap-2 px-3 py-1.5 border border-zinc-300 rounded-full text-xs bg-white">{f}</span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3">
                  <a href="#capsules" className="px-4 py-2 rounded-md border border-zinc-300 text-sm hover:bg-white transition">View case notes →</a>
                  <a href="#enquiries" className="px-4 py-2 rounded-md bg-zinc-900 text-white text-sm hover:bg-zinc-800 transition">Discuss a discovery →</a>
                </div>
              </div>
            )}

            {wedge === "creative" && (
              <div className="rounded-3xl border border-[#e7e1d8] bg-[#fffdf8] p-8 md:p-10 shadow-sm">
                <h3 className="font-serif text-3xl mb-3">Creative Strategy</h3>
                <p className="text-zinc-700 leading-relaxed mb-6">
                  From waitlisted 1:1 founder mentorships to fractional CMO roles—scaling with authenticity and cultural depth. I work with founders who can win. Known in London’s startup community to global rooms.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {["Agency collaborations", "Startup ecosystems", "Private group chats"].map((f) => (
                    <span key={f} className="inline-flex items-center gap-2 px-3 py-1.5 border border-zinc-300 rounded-full text-xs bg-white">{f}</span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3">
                  <a href="#capsules" className="px-4 py-2 rounded-md border border-zinc-300 text-sm hover:bg-white transition">See brand capsules →</a>
                  <a href="#enquiries" className="px-4 py-2 rounded-md bg-zinc-900 text-white text-sm hover:bg-zinc-800 transition">Start a brief →</a>
                </div>
              </div>
            )}

            {wedge === "events" && (
              <div className="rounded-3xl border border-[#e7e1d8] bg-[#fffdf8] p-8 md:p-10 shadow-sm">
                <h3 className="font-serif text-3xl mb-3">Events & Speaking</h3>
                <p className="text-zinc-700 leading-relaxed mb-6">
                  Insights that spark conversations bridging business with culture. Stages include Anthropy; curated experience design at Somerset House and Solana—moving from talks to activation.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {["Events", "Conferences", "Partnerships"].map((f) => (
                    <span key={f} className="inline-flex items-center gap-2 px-3 py-1.5 border border-zinc-300 rounded-full text-xs bg-white">{f}</span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3">
                  <a href="#capsules" className="px-4 py-2 rounded-md border border-zinc-300 text-sm hover:bg-white transition">View highlights →</a>
                  <a href="#enquiries" className="px-4 py-2 rounded-md bg-zinc-900 text-white text-sm hover:bg-zinc-800 transition">Book Chloe →</a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Capsules */}
      <section id="capsules" className="py-32 px-6 bg-[#fffdf8]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between gap-6 mb-8">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl mb-3">Current Focus & Capsules</h2>
              <p className="text-zinc-600 max-w-2xl">
                Present chapter: scaling from tech and beauty, bridging data-driven insight with cultural desirability. Previous activations appear as limited collections, proof of range without diluting focus.
              </p>
            </div>
            <div className="hidden md:block">
              <input
                value={capQuery}
                onChange={(e) => setCapQuery(e.target.value)}
                placeholder="Search capsules…"
                className="w-72 rounded-lg border border-[#e7e1d8] bg-white px-4 py-2 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-300"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {capCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCapFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm border ${
                  capFilter === cat ? "bg-zinc-900 text-white border-zinc-900" : "border-[#e7e1d8] bg-white text-zinc-700 hover:bg-zinc-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {filteredCapsules.map((c) => (
              <div key={c.id} className="rounded-2xl border border-[#e7e1d8] bg-white p-6 hover:shadow-sm transition">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-lg">🌐</span>
                  <h3 className="font-serif text-2xl">{c.title}</h3>
                </div>
                <p className="text-zinc-600 mb-4">{c.summary}</p>
                <div className="flex flex-wrap gap-2">
                  {c.tags.map((t) => (
                    <span key={t} className="px-3 py-1 rounded-full text-xs border border-[#e7e1d8]">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiries */}
      <section id="enquiries" className="py-32 px-6 bg-[#1a1816] text-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm uppercase tracking-wider text-zinc-400 mb-4">Let's Create Together</p>
            <h2 className="font-serif text-4xl md:text-5xl mb-6">Work with Chloe</h2>
            <p className="text-zinc-300 leading-relaxed">
              Founder mentorship, Fractional CMO, or Stage conversations. Share a line about your
              brand, your decision, and the moment you're creating.
            </p>
          </div>

          <div className="space-y-4">
            <input
              className="w-full p-4 bg-white/10 border border-white/20 text-white placeholder:text-zinc-400 focus:outline-none focus:border-white/40"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <input
              className="w-full p-4 bg-white/10 border border-white/20 text-white placeholder:text-zinc-400 focus:outline-none focus:border-white/40"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
            <input
              className="w-full p-4 bg-white/10 border border-white/20 text-white placeholder:text-zinc-400 focus:outline-none focus:border-white/40"
              placeholder="Company"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            />
            <textarea
              className="w-full p-4 bg-white/10 border border-white/20 text-white placeholder:text-zinc-400 focus:outline-none focus:border-white/40 min-h-[120px]"
              placeholder="Message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            />
            <a
              href={mailTo}
              className="block w-full text-center bg-white text-zinc-900 py-4 text-sm tracking-wide hover:bg-zinc-100 transition"
            >
              Submit Enquiry
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#e7e1d8] bg-[#fffdf8]">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <div className="font-serif text-2xl mb-2">The Strategy Edit</div>
              <div className="text-sm text-zinc-500 italic mb-6">with Chloe</div>
              <p className="text-zinc-600 leading-relaxed max-w-md">
                Modern editorial, human, intelligent. A premium invitation into a world where
                strategy meets culture.
              </p>
            </div>
            <div className="flex flex-col gap-4 md:items-end">
              <a className="text-sm hover:text-zinc-600 transition" href="#expertise">Three Wedges</a>
              <a className="text-sm hover:text-zinc-600 transition" href="#capsules">Capsules</a>
              <a className="text-sm hover:text-zinc-600 transition" href="#enquiries">Speaking Enquiries</a>
              <a
                className="inline-block px-6 py-2 bg-[#0077B5] text-white text-sm hover:bg-[#006399] transition"
                href="https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7293663838489509888"
                target="_blank"
                rel="noreferrer"
              >
                Subscribe on LinkedIn
              </a>
            </div>
          </div>
          <div className="text-center text-xs text-zinc-400 pt-8 border-t border-[#e7e1d8]">
            <span className="font-serif italic">The Strategy Edit</span> {new Date().getFullYear()}
          </div>
        </div>
      </footer>
    </div>
  );
}
