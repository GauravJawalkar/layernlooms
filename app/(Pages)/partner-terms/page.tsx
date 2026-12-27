"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  ShieldCheck,
  FileText,
  CheckCircle2,
  Handshake,
  Calculator,
} from "lucide-react";
import JsonLd, { getBreadcrumbSchema } from "@/app/components/JsonLd";

export default function PartnerTermsPage() {
  const sections = [
    { id: "sec-1", num: "01", label: "Scope & Eligibility" },
    { id: "sec-2", num: "02", label: "Lead Submission & Check" },
    { id: "sec-3", num: "03", label: "Commission & GST" },
    { id: "sec-4", num: "04", label: "Payout Options" },
    { id: "sec-5", num: "05", label: "90-Day Lead Protection" },
    { id: "sec-6", num: "06", label: "Eligible Services" },
    { id: "sec-7", num: "07", label: "Cancellations & Refunds" },
    { id: "sec-8", num: "08", label: "TDS, GST & Compliance" },
    { id: "sec-9", num: "09", label: "Confidentiality" },
    { id: "sec-10", num: "10", label: "Term & Termination" },
    { id: "sec-11", num: "11", label: "Governing Law" },
    { id: "sec-12", num: "12", label: "Official Contacts" },
  ];

  return (
    <div className="min-h-screen rounded-2xl relative isolate overflow-hidden bg-background text-foreground">
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Partner Programme", url: "/partner" },
          { name: "Partner Terms & Conditions", url: "/partner-terms" },
        ])}
      />

      {/* Matching Dynamic Theme Ambient Glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
        <div className="absolute -right-36 -top-32 size-[min(75vw,54rem)] rounded-full bg-white/70 dark:bg-accent-current/10 blur-[140px]" />
        <div className="absolute -bottom-48 -left-40 size-[min(55vw,34rem)] rounded-full bg-white/50 dark:bg-accent-current/5 blur-[120px]" />
      </div>

      <div className="relative pt-4 pb-16 sm:pt-8 sm:pb-24 z-10">
        <div className="mx-auto max-w-6xl px-3 sm:px-6 lg:px-8">
          {/* Top Navigation Strip */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-6 flex items-center justify-between flex-wrap gap-3"
          >
            <Link
              href="/partner"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="size-4" />
              Back to Partner Programme
            </Link>

            <div className="flex items-center gap-2">
              <Link
                href="/partner#calculator"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground px-3 py-1.5 rounded-full border border-border/70 hover:border-accent-current/30 transition-all"
              >
                <Calculator className="size-3.5 text-accent-current" />
                Calculator
              </Link>
              <Link
                href="/partner#register-partner"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-accent-current-foreground bg-accent-current px-3.5 py-1.5 rounded-full hover:opacity-90 shadow-sm transition-all"
              >
                <Handshake className="size-3.5" />
                Apply as Partner
              </Link>
            </div>
          </motion.div>

          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 sm:mb-12"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border/80 bg-secondary/80 text-[11px] font-semibold uppercase tracking-wider text-accent-current mb-4">
              <ShieldCheck className="size-3.5" />
              Corporate Governance & Commercial Terms
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-3 sm:mb-4 text-foreground">
              Partner Programme Terms & Conditions
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base">
              Last Updated &amp; Effective Date: December 2026 • Brand Name: LayerNLooms • Governing Entity: [Registered Company Name — pending confirmation from incorporation documents] (CIN: [To be updated])
            </p>
          </motion.div>

          {/* Quick-Facts Scannable Strip (4 Key Numbers at a Glance) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
            <div className="rounded-2xl border border-border/80 bg-card/80 backdrop-blur-md p-4">
              <div className="text-xl sm:text-2xl font-extrabold font-mono text-accent-current">Min. 10%</div>
              <div className="text-xs font-semibold text-foreground mt-0.5">Base Commission</div>
              <div className="text-[11px] text-muted-foreground mt-0.5">Scales with enterprise scope</div>
            </div>
            <div className="rounded-2xl border border-border/80 bg-card/80 backdrop-blur-md p-4">
              <div className="text-xl sm:text-2xl font-extrabold font-mono text-foreground">7d / 14d</div>
              <div className="text-xs font-semibold text-foreground mt-0.5">Payout Settlement</div>
              <div className="text-[11px] text-muted-foreground mt-0.5">Milestone (7d) or Turnkey (14d)</div>
            </div>
            <div className="rounded-2xl border border-border/80 bg-card/80 backdrop-blur-md p-4">
              <div className="text-xl sm:text-2xl font-extrabold font-mono text-accent-current">90 Days</div>
              <div className="text-xs font-semibold text-foreground mt-0.5">Follow-On Shield</div>
              <div className="text-[11px] text-muted-foreground mt-0.5">Active lifecycle + 90d renewal</div>
            </div>
            <div className="rounded-2xl border border-border/80 bg-card/80 backdrop-blur-md p-4">
              <div className="text-xl sm:text-2xl font-extrabold font-mono text-foreground">₹0</div>
              <div className="text-xs font-semibold text-foreground mt-0.5">Joining &amp; Threshold</div>
              <div className="text-[11px] text-muted-foreground mt-0.5">Open to individuals &amp; firms</div>
            </div>
          </div>

          {/* Mobile Quick-Jump Pills */}
          <nav
            aria-label="Jump to terms section"
            className="lg:hidden mb-6 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
          >
            {sections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="shrink-0 inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-card/75 px-3 py-1.5 text-xs font-medium text-muted-foreground hover:border-accent-current/50 hover:text-foreground transition-colors"
              >
                <span className="font-mono text-[10px] font-bold text-accent-current">{sec.num}</span>
                {sec.label}
              </a>
            ))}
          </nav>

          {/* Quick Summary Highlights Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="p-5 sm:p-6 rounded-2xl border border-accent-current/30 bg-card/80 backdrop-blur-md mb-8 shadow-sm"
          >
            <h2 className="text-base sm:text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
              <FileText className="size-5 text-accent-current" />
              Commercial Summary at a Glance
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-muted-foreground">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>Min. 10% Referral Base:</strong> Guaranteed minimum 10% baseline on net eligible engineering service fees.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>Individual Eligibility:</strong> Open to individuals in personal capacity; company/LLP incorporation or business bank account is not mandatory.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>GST-Inclusive / Exclusive Base:</strong> <code>Gross ÷ 1.18</code> applies only where the entire eligible service fee is taxed at 18% GST.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>No Minimum Payout Threshold:</strong> Turnkey (14 business days) or Milestone-Based (7 business days) settlement options.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>90-Day Lead Protection:</strong> Active project lifecycle protection + 90-day follow-on protection after completion.</span>
              </div>
            </div>
          </motion.div>

          {/* Desktop Sticky TOC + Terms Content Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6 lg:gap-8 items-start">
            <aside className="hidden lg:block sticky top-24 rounded-2xl border border-border/80 bg-card/80 backdrop-blur-md p-4 shadow-sm">
              <div className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-accent-current mb-3">
                Quick Navigation
              </div>
              <nav aria-label="Partner terms sections" className="space-y-1">
                {sections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-secondary/70 hover:text-foreground transition-colors"
                  >
                    <span className="font-mono text-[10px] font-bold text-accent-current">{sec.num}</span>
                    <span className="truncate">{sec.label}</span>
                  </a>
                ))}
              </nav>
            </aside>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col gap-6"
            >
              {/* Section 1 */}
              <div id="sec-1" className="scroll-mt-24 p-5 sm:p-8 rounded-2xl border border-border/80 bg-card/75 backdrop-blur-md shadow-sm prose prose-sm sm:prose-base dark:prose-invert max-w-none">
              <h2 className="text-xl font-bold text-foreground mb-3">1. Scope, Purpose & Independent Relationship</h2>
              <p>
                These Partner Programme Terms &amp; Conditions (&ldquo;Agreement&rdquo;) govern your participation as a referral and strategic partner (&ldquo;Partner&rdquo;) with <strong>LayerNLooms</strong> (legal entity: <strong>[Registered Company Name — pending confirmation from incorporation documents]</strong>, CIN: <strong>[To be updated]</strong>), having its registered office at <strong>[Full Registered Office Address, Pune, Maharashtra, India — pending confirmation from incorporation documents]</strong> (&ldquo;LayerNLooms&rdquo;, &ldquo;Company&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;).
              </p>
              <p>
                <strong>Individual &amp; Entity Eligibility:</strong> Individuals may join the LayerNLooms Partner Programme in their personal capacity. Company incorporation, LLP registration, or a business bank account is <strong>not</strong> mandatory to participate. Freelancers, independent consultants, startup advisors, technology consultants, individual professionals, sole proprietors, agencies, and registered companies are eligible, subject to applicable legal requirements. The Company / Organisation field on the registration form is optional.
              </p>
              <p>
                By submitting a partner application or introducing prospective clients through our partner channels, you acknowledge that you have read, understood, and agreed to be legally bound by this Agreement:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground">
                <li><strong>Independent Contractor Status:</strong> The Partner acts solely as an independent lead introducer. Nothing in this Agreement creates an employment, partnership, joint venture, franchise, or agency relationship between LayerNLooms and the Partner. In particular, the Partner does not act as an agent making supplies on behalf of LayerNLooms.</li>
                <li><strong>Introduction-Only Role:</strong> The Partner&rsquo;s scope is strictly limited to identifying, recommending, and introducing prospective clients to LayerNlooms. Partners bear no responsibility for sales closing, pricing negotiations, contract drafting, software architecture, technical delivery, or client support.</li>
                <li><strong>No Authority to Bind:</strong> The Partner possesses no authority, express or implied, to enter into agreements, make warranties, quote prices, issue binding commitments, or collect client payments on behalf of LayerNlooms.</li>
                <li><strong>Non-Exclusive Engagement:</strong> This Agreement is non-exclusive for both parties. The Partner remains free to refer opportunities to other providers, and LayerNlooms is free to accept introductions from other partners.</li>
              </ul>
            </div>

            {/* Section 2 */}
              <div id="sec-2" className="scroll-mt-24 p-5 sm:p-8 rounded-2xl border border-border/80 bg-card/75 backdrop-blur-md shadow-sm prose prose-sm sm:prose-base dark:prose-invert max-w-none">
              <p>
                To maintain complete transparency and protect attribution, all client referrals must be submitted through our approved channels:
              </p>
              <ol className="list-decimal pl-5 space-y-2 text-muted-foreground">
                <li><strong>Lead Submission:</strong> The Partner submits the prospective client&rsquo;s details (contact person, organization name, work email, phone, and expected software/AI scope) via the official Partner Registration Portal on <a href="https://layernlooms.com/partner" className="text-accent-current hover:underline font-semibold">layernlooms.com/partner</a> or via email to <a href="mailto:contact@layernlooms.com" className="text-accent-current hover:underline font-semibold">contact@layernlooms.com</a>.</li>
                <li><strong>Conflict Verification:</strong> Within twenty-four to forty-eight (24–48) business hours, LayerNlooms conducts a conflict check. A referral will be accepted unless:
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>The prospective client is an active customer of LayerNlooms or has been in direct commercial discussions with LayerNlooms within the preceding ninety (90) days; or</li>
                    <li>The prospect was already introduced by another verified partner who holds active attribution.</li>
                  </ul>
                </li>
                <li><strong>Written Lead Acceptance:</strong> Once verified, LayerNlooms issues a formal <em>Lead Acceptance Notice</em> timestamping the Partner&rsquo;s exclusive attribution.</li>
              </ol>
            </div>

            {/* Section 3 */}
              <div id="sec-3" className="scroll-mt-24 p-5 sm:p-8 rounded-2xl border border-border/80 bg-card/75 backdrop-blur-md shadow-sm prose prose-sm sm:prose-base dark:prose-invert max-w-none">
              <h2 className="text-xl font-bold text-foreground mb-3">3. Commission Rate, Scalable Scope Structure, GST Treatment &amp; Calculation Base</h2>
              <p>
                LayerNLooms pays a referral commission starting at a guaranteed minimum baseline of <strong>10%</strong> on <strong>eligible net engineering/service fees actually received and retained by LayerNLooms</strong> from an accepted client referral. Applicable GST, refunds, discounts, chargebacks, and separately invoiced third-party pass-through expenses are explicitly excluded from the commissionable base.
              </p>

              <div className="my-4 p-4 rounded-xl border border-border bg-secondary/50 font-mono text-xs sm:text-sm space-y-1">
                <p className="font-semibold text-foreground mb-1">Standard Calculation Formulation:</p>
                <p className="text-muted-foreground">• If Quoted Inclusive of 18% GST: Eligible Net Service Fee = Gross Project Invoice Amount ÷ 1.18</p>
                <p className="text-muted-foreground">• If Quoted Exclusive of GST: Eligible Net Service Fee = Net Engineering/Service Fee (before GST)</p>
                <p className="text-accent-current font-bold">• Minimum Baseline Referral Commission (10%) = Eligible Net Service Fee × 10%</p>
                <p className="text-xs text-muted-foreground mt-1">* The Gross Invoice ÷ 1.18 formula applies ONLY when the entire eligible service amount is taxed at 18% GST. Higher agreed scaled commission percentages may apply for enterprise/custom scopes.</p>
              </div>

              <h3 className="text-base font-bold text-foreground mt-4 mb-2">Scope & Scale Upward Scalability</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                While <strong>10%</strong> serves as the strict minimum guaranteed baseline for all qualifying engagements, commission rates can scale higher according to the scale, deal size, recurring retainers, and technical complexity/scope of the project:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-muted-foreground mb-4">
                <li><strong>Enterprise Scale:</strong> High-ticket contracts (e.g. ₹25,00,000+ or multi-phase turnkey platforms) qualify for elevated tiered rates.</li>
                <li><strong>Complex Technical Scope:</strong> Custom generative AI models, autonomous agent frameworks, multi-tenant SaaS engines, or legacy system overhauls.</li>
                <li><strong>Long-Term Engineering Retainers:</strong> Multi-quarter or ongoing developer retainers qualify for custom tiered payout structures.</li>
                <li><strong>Formal Written Confirmation:</strong> Any agreed elevated commission percentage above the 10% baseline is formally documented and confirmed in the written <em>Lead Acceptance Notice</em> or Partner SOW issued by LayerNlooms.</li>
              </ul>

              <p>
                <strong>Worked Benchmark Example (10% Minimum Baseline):</strong>
              </p>
              <div className="overflow-x-auto my-3">
                <table className="w-full text-left text-xs sm:text-sm border-collapse border border-border">
                  <thead>
                    <tr className="bg-secondary/60 text-foreground">
                      <th className="p-2.5 border border-border">Description</th>
                      <th className="p-2.5 border border-border">Calculation Logic</th>
                      <th className="p-2.5 border border-border font-semibold">Amount (INR)</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    <tr>
                      <td className="p-2.5 border border-border">Gross Project Value (Client Invoiced)</td>
                      <td className="p-2.5 border border-border">Gross contract agreement</td>
                      <td className="p-2.5 border border-border font-semibold text-foreground">₹10,00,000</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 border border-border">GST Component (18% Statutory Tax)</td>
                      <td className="p-2.5 border border-border">Gross − Eligible Fee</td>
                      <td className="p-2.5 border border-border">₹1,52,542</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 border border-border">Eligible Service Fee Base</td>
                      <td className="p-2.5 border border-border">₹10,00,000 ÷ 1.18</td>
                      <td className="p-2.5 border border-border font-semibold text-foreground">₹8,47,458</td>
                    </tr>
                    <tr className="bg-accent-current/10 font-bold text-foreground">
                      <td className="p-2.5 border border-border">Minimum 10% Commission Base</td>
                      <td className="p-2.5 border border-border">₹8,47,458 × 10%</td>
                      <td className="p-2.5 border border-border text-accent-current font-bold">₹84,746*</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="mt-4 font-semibold text-foreground">
                Minimum Guaranteed Commission Across Standard Presets (Assuming Entire Eligible Amount Taxed at 18% GST, Inclusive):
              </p>
              <div className="overflow-x-auto my-3">
                <table className="w-full text-left text-xs sm:text-sm border-collapse border border-border">
                  <thead>
                    <tr className="bg-secondary/60 text-foreground">
                      <th className="p-2.5 border border-border">Gross Invoice (Incl. 18% GST)</th>
                      <th className="p-2.5 border border-border">GST Component (18%)</th>
                      <th className="p-2.5 border border-border">Eligible Service Fee</th>
                      <th className="p-2.5 border border-border font-semibold text-accent-current">Min. 10% Commission</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    <tr>
                      <td className="p-2.5 border border-border font-semibold text-foreground">₹1,00,000 (1 Lakh)</td>
                      <td className="p-2.5 border border-border">₹15,254</td>
                      <td className="p-2.5 border border-border">₹84,746</td>
                      <td className="p-2.5 border border-border font-bold text-foreground">₹8,475</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 border border-border font-semibold text-foreground">₹5,00,000 (5 Lakhs)</td>
                      <td className="p-2.5 border border-border">₹76,271</td>
                      <td className="p-2.5 border border-border">₹4,23,729</td>
                      <td className="p-2.5 border border-border font-bold text-foreground">₹42,373</td>
                    </tr>
                    <tr className="bg-accent-current/10 font-bold text-foreground">
                      <td className="p-2.5 border border-border font-semibold text-foreground">₹10,00,000 (10 Lakhs)</td>
                      <td className="p-2.5 border border-border">₹1,52,542</td>
                      <td className="p-2.5 border border-border">₹8,47,458</td>
                      <td className="p-2.5 border border-border text-accent-current font-bold">₹84,746</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 border border-border font-semibold text-foreground">₹25,00,000 (25 Lakhs)</td>
                      <td className="p-2.5 border border-border">₹3,81,356</td>
                      <td className="p-2.5 border border-border">₹21,18,644</td>
                      <td className="p-2.5 border border-border font-bold text-foreground">₹2,11,864*</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 border border-border font-semibold text-foreground">₹50,00,000 (50 Lakhs)</td>
                      <td className="p-2.5 border border-border">₹7,62,712</td>
                      <td className="p-2.5 border border-border">₹42,37,288</td>
                      <td className="p-2.5 border border-border font-bold text-foreground">₹4,23,729*</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                * Note on Deductions & Scalability: Internal LayerNlooms employee salaries, overheads, and operating expenditures are <strong>never</strong> deducted from the eligible fee base. Contracts with large scale or expanded technical scope may qualify for elevated commission rates exceeding the 10% minimum.
              </p>
            </div>

            {/* Section 4 */}
              <div id="sec-4" className="scroll-mt-24 p-5 sm:p-8 rounded-2xl border border-border/80 bg-card/75 backdrop-blur-md shadow-sm prose prose-sm sm:prose-base dark:prose-invert max-w-none">
              <h2 className="text-xl font-bold text-foreground mb-3">4. Payout Options, Settlement Cycles & Timelines</h2>
              <p>
                Partners may select between two distinct settlement options to align with their cash flow expectations:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4 not-prose">
                <div className="p-4 rounded-xl border border-border bg-card/80">
                  <span className="text-xs font-bold uppercase tracking-wider text-accent-current">Option 01</span>
                  <h3 className="text-base font-bold text-foreground mt-1">Turnkey Settlement</h3>
                  <p className="text-xs text-muted-foreground mt-1.5">
                    Recommended for fixed-scope, single-milestone, and turnkey software deliverables.
                  </p>
                  <ul className="text-xs text-muted-foreground mt-3 space-y-1.5">
                    <li>• <strong>Disbursement Timeline:</strong> Full commission paid within <strong>14 business days</strong> after full client payment and project completion sign-off.</li>
                    <li>• <strong>Payment Mode:</strong> Single consolidated lump-sum bank transfer (NEFT/RTGS/IMPS).</li>
                    <li>• <strong>Minimum Threshold:</strong> No minimum payout threshold.</li>
                  </ul>
                </div>
                <div className="p-4 rounded-xl border border-border bg-card/80">
                  <span className="text-xs font-bold uppercase tracking-wider text-accent-current">Option 02</span>
                  <h3 className="text-base font-bold text-foreground mt-1">Milestone-Based Settlement</h3>
                  <p className="text-xs text-muted-foreground mt-1.5">
                    Recommended for multi-phase, enterprise sprint architectures, and ongoing retainers.
                  </p>
                  <ul className="text-xs text-muted-foreground mt-3 space-y-1.5">
                    <li>• <strong>Disbursement Timeline:</strong> Proportionate commission paid within <strong>7 business days</strong> after each corresponding client milestone payment clears.</li>
                    <li>• <strong>Payment Mode:</strong> Pro-rata incremental disbursements per cleared milestone payment.</li>
                    <li>• <strong>Minimum Threshold:</strong> No minimum payout threshold.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 5 */}
              <div id="sec-5" className="scroll-mt-24 p-5 sm:p-8 rounded-2xl border border-border/80 bg-card/75 backdrop-blur-md shadow-sm prose prose-sm sm:prose-base dark:prose-invert max-w-none">
              <h2 className="text-xl font-bold text-foreground mb-3">5. Lead Protection Guarantee & 90-Day Follow-On Window</h2>
              <p>
                LayerNlooms provides rigorous attribution protection to ensure partners are rewarded fairly:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                <li><strong>Active Project Lifecycle Coverage:</strong> Once a lead is accepted, the Partner maintains full exclusivity for that prospective customer throughout the entire sales, negotiation, and delivery lifecycle.</li>
                <li><strong>90-Day Follow-on Protection:</strong> If the introduced client enters into any follow-on contracts, upgrades, phase two roadmaps, or additional Statement of Work (SOW) agreements with LayerNlooms within <strong>ninety (90) calendar days</strong> following the final completion of the initial contract, the Partner automatically earns the identical <strong>10% commission</strong> on all qualifying net service fees from those follow-on engagements.</li>
                <li><strong>Expirations:</strong> Engagements contracted after the expiry of the 90-day follow-on window without subsequent Partner re-introduction are treated as direct company engagements.</li>
              </ul>
            </div>

            {/* Section 6 */}
              <div id="sec-6" className="scroll-mt-24 p-5 sm:p-8 rounded-2xl border border-border/80 bg-card/75 backdrop-blur-md shadow-sm prose prose-sm sm:prose-base dark:prose-invert max-w-none">
              <h2 className="text-xl font-bold text-foreground mb-3">6. Eligible Services vs. Non-Commissionable Pass-Through Items</h2>
              <p>
                Commissions apply to LayerNlooms custom engineering, web, mobile, and AI advisory services:
              </p>
              <p><strong>Qualifying Services include:</strong></p>
              <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                <li>Custom Software Development & Enterprise Portals</li>
                <li>Full-Stack Web Application Development (Next.js, React, Node.js)</li>
                <li>Native & Cross-Platform Mobile Applications (iOS, Android, React Native)</li>
                <li>AI & Machine Learning Solutions (LLMs, custom AI agents, RAG architectures)</li>
                <li>SaaS Product Engineering & Multi-tenant Platforms</li>
                <li>Cloud Infrastructure, DevOps & Container Orchestration (AWS, GCP, Azure)</li>
                <li>E-Commerce Engineering & Modern Headless Commerce</li>
                <li>Software Modernization & Technical Architecture Advisory</li>
              </ul>
              <p className="mt-3"><strong>Pass-Through Exclusions:</strong></p>
              <p className="text-muted-foreground">
                The commission calculation base explicitly excludes separately invoiced, pure third-party pass-through costs that do not constitute LayerNlooms software engineering fees. These include direct cloud infrastructure costs billed at cost (e.g., AWS, GCP, Azure hosting), third-party API usage tokens (e.g., direct OpenAI, Anthropic token consumption billed to client), purchased third-party software licenses, domain registrations, and pre-approved client-reimbursed travel expenses.
              </p>
            </div>

            {/* Section 7 */}
              <div id="sec-7" className="scroll-mt-24 p-5 sm:p-8 rounded-2xl border border-border/80 bg-card/75 backdrop-blur-md shadow-sm prose prose-sm sm:prose-base dark:prose-invert max-w-none">
              <h2 className="text-xl font-bold text-foreground mb-3">7. Cancellations, Client Defaults & Refund Adjustments</h2>
              <p>
                Referral commissions are fundamentally contingent upon LayerNlooms actually receiving and retaining cleared funds from the client:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground">
                <li><strong>No Receipt, No Commission:</strong> If a client defaults on payment, breaches their contract, or fails to settle invoices, no commission is payable on the uncollected amounts.</li>
                <li><strong>Scope Reductions, Discounts &amp; Partial Refunds:</strong> If an engagement scope is reduced, a commercial discount is applied, or a partial refund is issued to the client, the Partner&rsquo;s commission will be calculated solely on the eligible net service fee actually received and retained.</li>
                <li><strong>Clawback Provision:</strong> If LayerNlooms disburses commission for a payment that is subsequently charged back, reversed, or refunded due to client breach or legal dispute, LayerNlooms reserves the right to offset the excess amount against future partner payouts or request reimbursement.</li>
              </ul>
            </div>

            {/* Section 8 */}
              <div id="sec-8" className="scroll-mt-24 p-5 sm:p-8 rounded-2xl border border-border/80 bg-card/75 backdrop-blur-md shadow-sm prose prose-sm sm:prose-base dark:prose-invert max-w-none">
              <h2 className="text-xl font-bold text-foreground mb-3">8. Taxation, GST, TDS &amp; Indian Legal Compliance</h2>
              <p>
                Both parties agree to adhere strictly to applicable Indian and international tax statutes. <em>(Note: The GST and TDS provisions below are subject to applicable statutory provisions and final confirmation by LayerNLooms&rsquo; Chartered Accountant prior to publication.)</em>
              </p>
              <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                <li><strong>Tax Deducted at Source (TDS — From 1 April 2026 Onward):</strong> For commission payments made from <strong>1 April 2026 onward</strong>, applicable TDS is governed by <strong>Section 393(1), Table 1, Serial No. 1(ii) of the Income-tax Act, 2025</strong>, subject to applicable provisions. Currently, the applicable rate is <strong>2%</strong> where annual aggregate commission exceeds <strong>₹20,000</strong> in a financial year. Once the threshold is crossed, TDS is deducted on the entire relevant amount. Partners must provide a valid Permanent Account Number (PAN) during secure partner onboarding (not on the public registration form), and applicable TDS credit details will be provided.</li>
                <li><strong>GST-Registered Partners (Including Registered Individuals):</strong> Partners registered under the Goods and Services Tax (GST) law must provide a valid GSTIN and issue a compliant GST invoice wherever legally applicable. Applicable GST will be paid in addition to the commission amount upon receipt of a valid tax invoice.</li>
                <li><strong>Unregistered Individual Partners:</strong> Partners who are not registered under GST <strong>cannot charge GST</strong> and may submit a normal commission statement or payment claim for disbursement. Payouts will be settled net of any applicable TDS.</li>
                <li><strong>Maharashtra GST Registration Threshold:</strong> Under GST law, service providers in Maharashtra generally have a <strong>₹20 lakh annual aggregate turnover threshold</strong> before registration is required, subject to statutory exceptions.</li>
                <li><strong>Compulsory Registration Exceptions &amp; Independent Introducer Status:</strong> Compulsory GST registration may apply in specific statutory scenarios (such as certain inter-state taxable supplies unless exempted by notification, or where a person acts as an agent making supplies on behalf of another taxable person). Partners under this Agreement act solely as <strong>independent lead introducers</strong> and do <strong>not</strong> act as agents making supplies on behalf of LayerNLooms. Partners remain solely responsible for evaluating their own registration and tax obligations.</li>
              </ul>
              <p className="mt-3 text-xs text-muted-foreground">
                <strong>Public Registration Privacy:</strong> LayerNLooms does not collect PAN, full bank account details, or other sensitive financial information on the public registration form. These details are collected separately during secure partner onboarding after acceptance.
              </p>
            </div>

            {/* Section 9 */}
              <div id="sec-9" className="scroll-mt-24 p-5 sm:p-8 rounded-2xl border border-border/80 bg-card/75 backdrop-blur-md shadow-sm prose prose-sm sm:prose-base dark:prose-invert max-w-none">
              <h2 className="text-xl font-bold text-foreground mb-3">9. Confidentiality & Non-Disclosure</h2>
              <p>
                During the term of this Agreement, Partners may gain access to non-public commercial, technical, and pricing information belonging to LayerNlooms or prospective clients. The Partner covenants that it shall keep all such information strictly confidential, shall not disclose it to any third party without prior written consent, and shall use it exclusively for the purposes of facilitating client introductions under this Agreement.
              </p>
            </div>

            {/* Section 10 */}
              <div id="sec-10" className="scroll-mt-24 p-5 sm:p-8 rounded-2xl border border-border/80 bg-card/75 backdrop-blur-md shadow-sm prose prose-sm sm:prose-base dark:prose-invert max-w-none">
              <h2 className="text-xl font-bold text-foreground mb-3">10. Term, Termination & Modifications</h2>
              <p>
                This Agreement commences upon the date of Partner application submission or initial accepted referral and continues until terminated:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground">
                <li><strong>Termination for Convenience:</strong> Either party may terminate participation in the Partner Programme by providing thirty (30) days&rsquo; prior written notice via email.</li>
                <li><strong>Termination for Cause:</strong> LayerNlooms may terminate this Agreement immediately without notice if the Partner engages in fraudulent conduct, deceptive sales representations, intellectual property infringement, or conduct detrimental to LayerNlooms&rsquo; reputation.</li>
                <li><strong>Accrued Commission Rights:</strong> Termination shall not forfeit any verified commissions already accrued and payable for client contracts entered into prior to the effective date of termination.</li>
              </ul>
            </div>

            {/* Section 11 */}
              <div id="sec-11" className="scroll-mt-24 p-5 sm:p-8 rounded-2xl border border-border/80 bg-card/75 backdrop-blur-md shadow-sm prose prose-sm sm:prose-base dark:prose-invert max-w-none">
              <h2 className="text-xl font-bold text-foreground mb-3">11. Governing Law & Jurisdiction</h2>
              <p>
                This Agreement, its interpretation, and any disputes arising out of or in connection with the Partner Programme shall be governed by and construed in accordance with the laws of the Republic of India.
              </p>
              <p>
                The parties irrevocably submit to the exclusive jurisdiction of the competent courts situated in <strong>Pune, Maharashtra, India</strong> to resolve any legal suit, action, or proceeding arising hereunder.
              </p>
            </div>

            {/* Section 12 */}
              <div id="sec-12" className="scroll-mt-24 p-5 sm:p-8 rounded-2xl border border-border/80 bg-card/75 backdrop-blur-md shadow-sm prose prose-sm sm:prose-base dark:prose-invert max-w-none">
              <h2 className="text-xl font-bold text-foreground mb-3">12. Official Partner Communications & Inquiries</h2>
              <p>
                For official correspondence, referral submissions, agreement notices, or commission inquiries, please communicate directly with our partnership office:
              </p>
              <div className="not-prose mt-4 p-4 rounded-xl border border-border bg-secondary/40 text-xs sm:text-sm space-y-1 text-muted-foreground">
                <p><strong className="text-foreground">LayerNLooms Partner Programme</strong></p>
                <p>Legal Entity Name: [Registered Company Name — pending confirmation from incorporation documents]</p>
                <p>CIN: [To be updated as per Certificate of Incorporation]</p>
                <p>Registered Office: [Full Registered Office Address, Pune, Maharashtra, India — to be updated]</p>
                <p>Official Website: <a href="https://layernlooms.com" target="_blank" rel="noopener noreferrer" className="text-accent-current hover:underline">https://layernlooms.com</a></p>
                <p>Partner Inquiries: <a href="mailto:contact@layernlooms.com" className="text-accent-current hover:underline">contact@layernlooms.com</a></p>
                <p>Executive Office: <a href="mailto:info@layernlooms.com" className="text-accent-current hover:underline">info@layernlooms.com</a></p>
              </div>
            </div>
            </motion.div>
          </div>

          {/* Bottom Action Cards */}
          <div className="mt-10 pt-8 border-t border-border/70 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/partner"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="size-4" />
              Return to Partner Programme Page
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/partner#calculator"
                className="inline-flex items-center gap-2 rounded-full border border-border/90 bg-card/80 px-5 py-2.5 text-xs sm:text-sm font-semibold text-foreground hover:bg-secondary/70 hover:border-accent-current/40 transition-all"
              >
                <Calculator className="size-4 text-accent-current" />
                Commission Calculator
              </Link>
              <Link
                href="/partner#register-partner"
                className="inline-flex items-center gap-2 rounded-full bg-accent-current px-5 py-2.5 text-xs sm:text-sm font-bold text-accent-current-foreground hover:opacity-90 transition-opacity shadow-sm"
              >
                <Handshake className="size-4" />
                Apply as Partner
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
