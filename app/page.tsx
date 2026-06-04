export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          FCC IoT Cybersecurity Compliance
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Audit IoT Devices for{" "}
          <span className="text-[#58a6ff]">Security Compliance</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Upload firmware and device configs to instantly scan against proposed FCC IoT security standards.
          Get automated compliance reports trusted by manufacturers, consultants, and enterprise buyers.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block px-8 py-4 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-lg hover:bg-[#79b8ff] transition-colors"
        >
          Start Auditing — $199/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. Instant access after payment.</p>
      </section>

      {/* Features strip */}
      <section className="border-y border-[#21262d] bg-[#161b22] py-10">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            { icon: "🔍", title: "Firmware Analysis", desc: "Deep binary scanning for known CVEs and hardcoded credentials" },
            { icon: "📋", title: "FCC Standards", desc: "Mapped to the latest proposed FCC IoT cybersecurity labeling rules" },
            { icon: "📄", title: "Audit Reports", desc: "Exportable PDF/JSON compliance reports for regulators and buyers" }
          ].map((f) => (
            <div key={f.title}>
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-white mb-1">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-10">One plan. Everything included.</p>
        <div className="rounded-2xl border border-[#58a6ff] bg-[#161b22] p-8">
          <p className="text-sm text-[#58a6ff] uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$199</p>
          <p className="text-[#8b949e] mb-8">/month</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited firmware scans",
              "FCC IoT compliance mapping",
              "Automated PDF & JSON reports",
              "CVE database updated daily",
              "Priority email support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: "What FCC regulations does this cover?",
              a: "We map against the FCC's proposed IoT Cybersecurity Labeling Program requirements, including NIST IR 8425 controls for consumer IoT devices."
            },
            {
              q: "What file types can I upload for firmware analysis?",
              a: "We support binary firmware images (.bin, .img), compressed archives (.zip, .tar.gz), and JSON/YAML device configuration files."
            },
            {
              q: "How quickly are scan results available?",
              a: "Most scans complete within 2–5 minutes. Large firmware images (>500 MB) may take up to 15 minutes. You'll receive an email when your report is ready."
            }
          ].map((item) => (
            <div key={item.q} className="border border-[#21262d] rounded-lg p-6 bg-[#161b22]">
              <h3 className="font-semibold text-white mb-2">{item.q}</h3>
              <p className="text-sm text-[#8b949e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-8 text-center text-xs text-[#8b949e]">
        © {new Date().getFullYear()} IoT Security Audit. All rights reserved.
      </footer>
    </main>
  );
}
