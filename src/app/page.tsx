"use client";

import React, { useState } from "react";

export default function StrategyEditSite() {
  // ---------------- State ----------------
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [wedge, setWedge] = useState("research");
  const [capFilter, setCapFilter] = useState("All");
  const [capQuery, setCapQuery] = useState("");

  // ---------------- Capsules & Insights ----------------
  const capCategories = ["All", "Tech", "Beauty", "Finance", "B2B", "Government", "Entertainment"];

  const capsulesData = [
    {
      title: "Solana experience pop up",
      summary: "Curated an institutional-meets-culture activation for the ecosystem.",
      tags: ["Tech", "Entertainment"],
    },
    {
      title: "Akuna TV audience insight",
      summary: "Qual and quant study informed partnership roadmap.",
      tags: ["Entertainment", "Tech"],
    },
    {
      title: "SME Banking Narrative",
      summary: "From regulation to resonance: translating trust into traction.",
      tags: ["Finance", "B2B"],
    },
    {
      title: "Geny AI user research",
      summary: "Ensuring product decisions are grounded in real user needs and behaviours for salon owners.",
      tags: ["Beauty"],
    },
    {
      title: "Confidential cyber security project",
      summary: "Government service research and strategy across sensitive user journeys.",
      tags: ["Government"],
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

  const filteredCapsules = capsulesData.filter(
    (c) =>
      (capFilter === "All" || c.tags.includes(capFilter)) &&
      (capQuery.trim() === "" ||
        `${c.title} ${c.summary} ${c.tags.join(" ")}`.toLowerCase().includes(capQuery.toLowerCase()))
  );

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
            <span className="inline-block w-3 h-3 bg-white rounded-full animate-pulse"></span>
            The Strategy Edit <span className="text-sm font-light italic">with Chloe</span>
          </div>
          <div className="flex gap-8 text-sm">
            <a href="#expertise" className="hover:text-zinc-300 transition">
              Expertise
            </a>
            <a href="#capsules" className="hover:text-zinc-300 transition">
              Capsules
            </a>
            <a href="#enquiries" className="hover:text-zinc-300 transition">
              Partner
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 bg-[#fffdf8]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm uppercase tracking-wider text-zinc-500 mb-6">
            A Living Hub of Premium Strategy
          </p>
          <h1 className="font-serif text-5xl md:text-7xl leading-tight mb-8">
            Where research and creativity converge
          </h1>
          <p className="text-lg text-zinc-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            The Strategy Edit is not a portfolio, and it's not an agency. It's a premium invitation
            into a world of thinking, creating, and activating impact where work across industries
            converges into one curated ecosystem.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href="#insights"
              className="px-8 py-3 bg-zinc-900 text-white text-sm tracking-wide hover:bg-zinc-800 transition"
            >
              Explore the Three Wedges
            </a>
            <a
              href="#enquiries"
              className="px-8 py-3 border border-zinc-900 text-sm tracking-wide hover:bg-zinc-50 transition"
            >
              Work with Chloe
            </a>
          </div>
        </div>
      </section>

      {/* Carousel */}
      <section className="py-12 bg-[#fffdf8]">
        <div className="max-w-7xl mx-auto overflow-x-auto whitespace-nowrap space-x-4 px-6 flex snap-x snap-mandatory">
          {[1, 2, 3, 4, 5].map((img) => (
            <div
              key={img}
              className="snap-start inline-block w-80 h-56 bg-zinc-200 rounded-lg flex-shrink-0 overflow-hidden"
            >
              <img
                src={`https://picsum.photos/seed/${img}/400/300`}
                alt="Carousel"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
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
            {insightsData.map((i, idx) => (
              <div key={idx} className="rounded-2xl border border-[#e7e1d8] bg-white p-6">
                <h4 className="font-serif text-xl mb-2">{i.title}</h4>
                <p className="text-zinc-600 mb-4">{i.blurb}</p>
                <a
                  className="text-sm underline underline-offset-4 hover:no-underline"
                  href={i.href}
                  target="_blank"
                  rel="noreferrer"
                >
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

          <div className="flex justify-center mb-10">
            <div className="inline-flex items-center gap-1 rounded-full border border-[#e7e1d8] bg-white p-1 shadow-sm">
              {["research", "creative", "events"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setWedge(tab)}
                  className={`px-4 md:px-6 py-2 rounded-full text-sm transition ${
                    wedge === tab
                      ? "bg-zinc-900 text-white"
                      : "text-zinc-700 hover:bg-zinc-100"
                  }`}
                  aria-pressed={wedge === tab}
                >
                  {tab === "research"
                    ? "User Research"
                    : tab === "creative"
                    ? "Creative Strategy"
                    : "Events & Speaking"}
                </button>
              ))}
            </div>
          </div>
          {/* Wedges content omitted for brevity — same as previous section */}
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
              <a className="text-sm hover:text-zinc-600 transition" href="#expertise">
                Three Wedges
              </a>
              <a className="text-sm hover:text-zinc-600 transition" href="#capsules">
                Capsules
              </a>
              <a className="text-sm hover:text-zinc-600 transition" href="#enquiries">
                Speaking Enquiries
              </a>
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
