"use client";

import { useState, useId } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Link from "next/link";
import {
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  Handshake,
  Mail,
  Send,
  Loader2,
  AlertCircle,
  ArrowUpRight,
  FileText,
} from "lucide-react";
import JsonLd, { getBreadcrumbSchema, getFAQPageSchema } from "@/app/components/JsonLd";
import PartnerProcessMotion from "@/app/components/PartnerProcessMotion";

// ── Preset Project Amounts ──
const PRESET_AMOUNTS = [
  { label: "₹1,00,000", sublabel: "1 Lakh", value: 100000 },
  { label: "₹5,00,000", sublabel: "5 Lakhs", value: 500000 },
  { label: "₹10,00,000", sublabel: "10 Lakhs", value: 1000000 },
  { label: "₹25,00,000", sublabel: "25 Lakhs", value: 2500000 },
  { label: "₹50,00,000", sublabel: "50 Lakhs", value: 5000000 },
];

// ── 11 Comprehensive FAQs ──
const partnerFaqs = [
  {
    question: "Who is eligible to join the LayerNLooms Partner Programme?",
    answer:
      "Individuals can join the LayerNLooms Partner Programme in their personal capacity—company incorporation, LLP registration, or a business bank account is not mandatory to participate. The programme is open to freelancers, independent consultants, startup advisors, technology consultants, individual professionals, sole proprietors, agencies, and registered companies, subject to applicable legal requirements. Participation is completely free, non-exclusive, and requires zero joining fees or minimum quotas.",
  },
  {
    question: "How is the commission calculated, and can it increase beyond 10%?",
    answer:
      "Referral commission starts at a guaranteed minimum baseline of 10% on eligible net engineering/service fees actually received and retained by LayerNLooms. Applicable GST, refunds, discounts, chargebacks, and separately invoiced third-party pass-through expenses are excluded. Where the entire eligible service amount is taxed at 18% GST, the GST-inclusive conversion formula (Eligible Service Fee = Gross Invoice Amount ÷ 1.18) applies. For example, on a ₹10,00,000 GST-inclusive project taxed solely at 18%, the GST component is ₹1,52,542, the eligible fee base is ₹8,47,458, and the minimum 10% commission is ₹84,746. If the project value is quoted exclusive of GST, commission is calculated directly on the eligible net service fee before GST. Commission rates can scale higher for larger deal sizes, retainers, and complex technical scopes, as confirmed in your written Lead Acceptance Notice.",
  },
  {
    question: "What are the two payout options (Turnkey vs. Milestone)?",
    answer:
      "We offer two settlement structures, both with no minimum payout threshold: Turnkey Settlement pays the full commission within 14 business days after full client payment and project completion sign-off. Milestone-Based Settlement pays proportionate commission within 7 business days after each corresponding client milestone payment clears.",
  },
  {
    question: "How does the 90-day lead protection and follow-on policy work?",
    answer:
      "Once LayerNLooms accepts your lead and issues a written Lead Acceptance Notice, the prospect is protected and attributed to you throughout the entire active project lifecycle. In addition, our 90-day follow-on commission protection ensures that if the same client signs any additional contract, scope expansion, or phase-two engagement within 90 calendar days after project completion, you earn the applicable commission on eligible net service fees under the existing terms.",
  },
  {
    question: "Do I need to manage client communications, sales pitching, or technical delivery?",
    answer:
      "No. Your role is strictly independent lead introduction. You identify and introduce the prospect to LayerNLooms. Our executive leadership and engineering architects conduct all discovery meetings, technical scoping, proposal drafting, contract negotiations, software development, QA testing, and ongoing client management. You enjoy zero delivery obligations and have no authority to bind LayerNLooms.",
  },
  {
    question: "Which LayerNLooms services qualify for the minimum 10% referral commission?",
    answer:
      "All custom engineering and digital transformation services delivered by LayerNLooms are eligible. This includes Custom Software Development, Modern Web Application Development, Native and Cross-Platform Mobile Apps (iOS & Android), AI & Machine Learning Solutions (LLMs, AI agents, RAG), SaaS Product Engineering, Cloud Infrastructure & DevOps, E-Commerce Systems, and Legacy Software Modernization.",
  },
  {
    question: "Is there any minimum referral quota, joining fee, or payout threshold?",
    answer:
      "None whatsoever. Joining the LayerNLooms Partner Programme is 100% free. There are no monthly or quarterly referral quotas, no maintenance fees, and no minimum payout threshold. Whether you refer one project or twenty, every qualified deal receives identical commercial priority.",
  },
  {
    question: "What happens if a client cancels, receives a discount, or gets a refund?",
    answer:
      "Commissions are calculated solely on eligible net engineering/service fees actually received and retained by LayerNLooms, excluding applicable GST, refunds, discounts, chargebacks, and separately invoiced third-party pass-through expenses. If a client terminates an engagement early, receives a refund, or a payment is charged back, commission is adjusted accordingly based on the net non-refundable fees retained for delivered work.",
  },
  {
    question: "How are statutory taxes (TDS and GST) handled on my payouts?",
    answer:
      "All payouts are disbursed directly via bank transfer (NEFT/RTGS/IMPS). For payments from 1 April 2026 onward, applicable TDS is governed by Section 393(1), Table 1, Serial No. 1(ii) of the Income-tax Act, 2025 (subject to applicable provisions and CA review), currently at a 2% TDS rate where aggregate commission exceeds ₹20,000 in a financial year. Once the threshold is crossed, TDS is deducted on the entire relevant amount. Partners must provide a valid PAN during secure onboarding (not on the public registration form), and applicable TDS credit details will be provided. GST-registered partners should furnish a valid GSTIN and GST invoice wherever legally applicable; unregistered partners cannot charge GST and may submit a normal commission statement or payment claim.",
  },
  {
    question: "Do individual referral partners need GST registration?",
    answer:
      "Not necessarily. In Maharashtra, service providers generally benefit from a ₹20 lakh annual aggregate turnover threshold before GST registration is required, subject to statutory exceptions under GST law. However, compulsory registration may apply in specific statutory situations (for example, certain inter-state taxable supplies unless exempted by notification, or where a person acts as an agent making supplies on behalf of another taxable person). Under the LayerNLooms Partner Programme, partners act strictly as independent lead introducers—not as agents making supplies on behalf of LayerNLooms. GST-registered partners must provide a valid GSTIN and issue a GST invoice wherever legally applicable. Unregistered partners cannot charge GST and may submit a normal commission statement or payment claim. Because GST applicability depends on individual facts and turnover, partners should consult their Chartered Accountant.",
  },
  {
    question: "How do I register a prospective client and ensure attribution?",
    answer:
      "You can submit a lead through the partner portal on this page or by emailing contact@layernlooms.com. Our team performs conflict verification within 24–48 business hours to confirm the prospect is not an existing client, not in prior active discussions (within the preceding 90 days), and not already attributed to another partner. Once verified, we issue a written Lead Acceptance Notice timestamping your attribution.",
  },
];

// ── Currency Formatter ──
function formatINR(val: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(val);
}

export default function PartnerPage() {
  const reduceMotion = useReducedMotion();

  // ── Calculator State ──
  const [projectAmount, setProjectAmount] = useState<number>(1000000);
  const [customInputValue, setCustomInputValue] = useState<string>("1000000");
  const [commissionRate, setCommissionRate] = useState<number>(10);
  const [customCommissionRate, setCustomCommissionRate] = useState<string>("10");
  const [gstMode, setGstMode] = useState<"inclusive" | "exclusive">("inclusive");

  const eligibleServiceFee =
    gstMode === "inclusive" ? Math.round(projectAmount / 1.18) : projectAmount;
  const gstComponent =
    gstMode === "inclusive"
      ? projectAmount - eligibleServiceFee
      : Math.round(projectAmount * 0.18);
  const grossProjectTotal =
    gstMode === "inclusive" ? projectAmount : projectAmount + gstComponent;
  const partnerCommission = Math.round(eligibleServiceFee * (commissionRate / 100));

  const handleSelectPreset = (value: number) => {
    setProjectAmount(value);
    setCustomInputValue(value.toString());
  };

  const handleCustomInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9]/g, "");
    setCustomInputValue(raw);
    const parsed = parseInt(raw, 10);
    if (!isNaN(parsed) && parsed > 0) {
      setProjectAmount(parsed);
    }
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setProjectAmount(val);
    setCustomInputValue(val.toString());
  };

  const handleInputBlur = () => {
    const parsed = parseInt(customInputValue, 10);
    if (isNaN(parsed) || parsed < 100000) {
      setProjectAmount(100000);
      setCustomInputValue("100000");
    } else if (parsed > 20000000) {
      setProjectAmount(20000000);
      setCustomInputValue("20000000");
    }
  };

  const handleSelectCommissionRate = (rate: number) => {
    setCommissionRate(rate);
    setCustomCommissionRate(rate.toString());
  };

  const handleCommissionRateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9]/g, "");
    setCustomCommissionRate(raw);
    const parsed = parseInt(raw, 10);
    if (!isNaN(parsed) && parsed > 0) {
      setCommissionRate(Math.min(parsed, 50));
    }
  };

  const handleCommissionRateBlur = () => {
    const parsed = parseInt(customCommissionRate, 10);
    if (isNaN(parsed) || parsed < 10) {
      setCommissionRate(10);
      setCustomCommissionRate("10");
    } else if (parsed > 50) {
      setCommissionRate(50);
      setCustomCommissionRate("50");
    }
  };

  // ── FAQ State ──
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  // ── Partner Form State ──
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    partnerType: "Individual",
    company: "",
    payoutPreference: "Turnkey Settlement (14 Business Days)",
    message: "",
    agreedToTerms: false,
  });

  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const formId = useId();

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.fullName.trim()) {
      setErrorMessage("Please enter your full name.");
      return;
    }
    if (!formData.email.trim() || !formData.email.includes("@")) {
      setErrorMessage("Please enter a valid work email address.");
      return;
    }
    if (!formData.phone.trim()) {
      setErrorMessage("Please enter your phone or WhatsApp number.");
      return;
    }
    if (!formData.agreedToTerms) {
      setErrorMessage("You must agree to the LayerNlooms Partner Terms & Conditions to proceed.");
      return;
    }

    const snapshot = { ...formData };
    const formattedMessage = [
      `Phone / WhatsApp: ${snapshot.phone.trim()}`,
      snapshot.message?.trim() ? `Message: ${snapshot.message.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    // Instant optimistic UI response (0ms wait for user)
    setFormStatus("success");

    // Save to Firestore and send email notification in the background (non-blocking)
    void Promise.all([
      import("@/app/lib/admin/contacts"),
      import("@/app/lib/email"),
    ]).then(([{ saveContact }, { sendEmailNotification }]) => {
      void saveContact({
        name: snapshot.fullName.trim(),
        email: snapshot.email.trim(),
        company: snapshot.company?.trim() || "N/A",
        projectType: `Partner Programme (${snapshot.partnerType || "Individual"})`,
        budget: snapshot.payoutPreference || "Turnkey Settlement (14 Business Days)",
        message: formattedMessage,
      }).catch((firestoreErr) => {
        console.warn("Firestore partner save fallback:", firestoreErr);
      });

      void sendEmailNotification({
        subject: `LayerNLooms Partner Application: ${snapshot.fullName.trim()} (${snapshot.partnerType || "Individual"})`,
        fromName: snapshot.fullName.trim(),
        email: snapshot.email.trim(),
        fields: {
          Name: snapshot.fullName.trim(),
          Email: snapshot.email.trim(),
          "Phone / WhatsApp": snapshot.phone.trim(),
          "Partner Type": snapshot.partnerType || "Individual",
          Company: snapshot.company?.trim() || undefined,
          "Payout Preference": snapshot.payoutPreference || undefined,
          Message: snapshot.message?.trim() || undefined,
        },
      }).catch((emailErr) => {
        console.warn("FormSubmit partner email fallback:", emailErr);
      });
    });
  };

  return (
    <main className=" rounded-2xl relative isolate min-h-screen overflow-hidden bg-background text-foreground">
      {/* ── SEO JSON-LD Structured Data ── */}
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Partner Programme", url: "/partner" },
          ]),
          getFAQPageSchema(partnerFaqs),
        ]}
      />

      {/* ── Dynamic Theme Ambient Glows ── */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
        <div className="absolute -right-36 -top-32 size-[min(75vw,54rem)] rounded-full bg-white/70 dark:bg-accent-current/10 blur-[140px]" />
        <div className="absolute -bottom-48 -left-40 size-[min(55vw,34rem)] rounded-full bg-white/50 dark:bg-accent-current/5 blur-[120px]" />
      </div>

      <div className=" relative mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 pt-4 pb-16 sm:pb-20">
        {/* Responsive Quick-Jump Strip */}
        <nav
          aria-label="Partner page sections"
          className="mb-6 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
        >
          {[
            { label: "Process", href: "#how-it-works" },
            { label: "Why Us", href: "#why-layernlooms" },
            { label: "Eligibility", href: "#eligibility" },
            { label: "Calculator", href: "#calculator" },
            { label: "Payouts", href: "#payout-options" },
            { label: "Lead Protection", href: "#lead-protection" },
            { label: "FAQ", href: "#partner-faq" },
            { label: "Apply Now", href: "#register-partner" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 rounded-full border border-border/80 bg-card/75 px-3.5 py-1.5 text-xs font-medium text-muted-foreground hover:border-accent-current/50 hover:text-foreground transition-colors backdrop-blur-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* ========================================================= */}
        {/* SECTION 1: HERO SECTION (SPLIT 2-COLUMN)                  */}
        {/* ========================================================= */}
        <section className="pt-6 sm:pt-14 pb-16 sm:pb-24 border-b border-border/70">
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-14 items-center">
            {/* Left Column: Heading & CTAs */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent-current mb-4">
                PARTNER PROGRAMME
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.05]">
                Your Network <br />
                <span className="text-accent-current">Our Engineering</span>
              </h1>

              <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
                Earn a guaranteed minimum 10% commission on every qualified referral—scaling higher based on project scope, deal size, and enterprise complexity. Introduce ambitious brands to LayerNlooms and let us handle technical scoping, architecture, and delivery.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href="#register-partner"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-current hover:opacity-90 text-accent-current-foreground px-7 py-3.5 text-sm font-bold shadow-sm transition-all duration-300 cursor-pointer"
                >
                  <Handshake className="size-4" />
                  Become a Partner
                </a>
                <Link
                  href="/partner-terms"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border/90 bg-card/70 hover:bg-secondary/70 hover:border-accent-current/40 text-foreground px-6 py-3.5 text-sm font-semibold transition-all duration-300 cursor-pointer"
                >
                  <FileText className="size-4 text-accent-current" />
                  Partner Terms
                  <ArrowUpRight className="size-4 text-muted-foreground" />
                </Link>
                <a
                  href="#calculator"
                  className="inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors px-3 py-2 cursor-pointer"
                >
                  <Calculator className="size-4 text-accent-current" />
                  Calculate Earnings
                </a>
              </div>
            </motion.div>

            {/* Right Column: Sleek 3-Row Vertical Stats Panel */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-3xl border border-white/90 ring-1 ring-neutral-200/70 dark:ring-0 dark:border-border/90 bg-white/85 dark:bg-neutral-950/80 backdrop-blur-md p-6 sm:p-8 shadow-xl shadow-neutral-900/5 dark:shadow-black/50 divide-y divide-border/80"
            >
              {/* Row 1: Min. 10% */}
              <div className="pb-6">
                <p className="text-4xl sm:text-5xl font-extrabold font-mono text-accent-current">Min. 10%</p>
                <p className="text-sm font-bold text-foreground mt-1">Guaranteed Referral Base</p>
                <p className="text-xs text-muted-foreground mt-1">
                  10% guaranteed baseline on net eligible fees, scaling upwards with enterprise contract scale and technical scope.
                </p>
              </div>

              {/* Row 2: 02 */}
              <div className="py-6">
                <p className="text-4xl sm:text-5xl font-extrabold font-mono text-foreground">02</p>
                <p className="text-sm font-bold text-foreground mt-1">Payout Settlement Options</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Choose between 14-day Turnkey settlement or 7-day Milestone disbursements.
                </p>
              </div>

              {/* Row 3: 90 Days */}
              <div className="pt-6">
                <p className="text-4xl sm:text-5xl font-extrabold font-mono text-foreground">90 Days</p>
                <p className="text-sm font-bold text-foreground mt-1">Follow-On Lead Protection</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Active lifecycle attribution plus 90-day extension on any scope expansion or renewal.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 1B: MOTION GRAPHICS PROCESS EXPLAINER             */}
        {/* ========================================================= */}
        <PartnerProcessMotion />

        {/* ========================================================= */}
        {/* SECTION 2: WHY PARTNER WITH LAYERNLOOMS? (4-CARD GRID)    */}
        {/* ========================================================= */}
        <section id="why-layernlooms" className="py-16 sm:py-24 border-b border-border/70">
          <div className="mb-12 sm:mb-16">
            <div className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent-current mb-2">
              WHY LAYERNLOOMS?
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              Why Partner with LayerNlooms?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground max-w-2xl">
              A transparent, high-yield referral programme built for technology consultants, agencies, and business leaders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {/* Card 1: Min. 10% */}
            <div className="p-7 sm:p-9 rounded-2xl border border-border/80 bg-card/60 backdrop-blur-sm hover:border-accent-current/40 transition-all duration-300 flex flex-col justify-between">
              <div>
                <span className="text-3xl sm:text-4xl font-extrabold font-mono text-accent-current">Min. 10%</span>
                <h3 className="text-lg font-bold text-foreground mt-3">Scalable Referral Reward</h3>
                <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Guaranteed minimum 10% baseline earned on eligible net engineering/service fees actually received and retained, excluding applicable GST, refunds, discounts, chargebacks, and pass-through costs. Rates can scale higher based on contract scale and technical scope.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border/70">
                <a
                  href="#calculator"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-current hover:underline"
                >
                  Calculate Earnings
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>

            {/* Card 2: 14d / 7d */}
            <div className="p-7 sm:p-9 rounded-2xl border border-border/80 bg-card/60 backdrop-blur-sm hover:border-accent-current/40 transition-all duration-300">
              <span className="text-3xl sm:text-4xl font-extrabold font-mono text-foreground">14d / 7d</span>
              <h3 className="text-lg font-bold text-foreground mt-3">Two Payout Options</h3>
              <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Choose between 14-day Turnkey settlement upon project sign-off or 7-day Milestone payouts as each phase invoice
                is cleared by the client.
              </p>
            </div>

            {/* Card 3: 90d+ */}
            <div className="p-7 sm:p-9 rounded-2xl border border-border/80 bg-card/60 backdrop-blur-sm hover:border-accent-current/40 transition-all duration-300">
              <span className="text-3xl sm:text-4xl font-extrabold font-mono text-accent-current">90d+</span>
              <h3 className="text-lg font-bold text-foreground mt-3">Lead Protection</h3>
              <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Full active project lifecycle protection plus an additional 90-day extension on any follow-on contracts, scope
                expansions, or retainer renewals.
              </p>
            </div>

            {/* Card 4: Agency Integrity */}
            <div className="p-7 sm:p-9 rounded-2xl border border-border/80 bg-card/60 backdrop-blur-sm hover:border-accent-current/40 transition-all duration-300 flex flex-col justify-between">
              <div>
                <span className="text-3xl sm:text-4xl font-extrabold font-mono text-foreground">Direct</span>
                <h3 className="text-lg font-bold text-foreground mt-3">Agency Integrity</h3>
                <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Direct partnership agreement with LayerNlooms executive founders. Clear written terms, zero intermediaries,
                  and no minimum payout accumulation thresholds.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border/70">
                <Link
                  href="/partner-terms"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-current hover:underline"
                >
                  Read Partner Terms
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 2B: INDIVIDUAL PARTNER ELIGIBILITY                */}
        {/* ========================================================= */}
        <section id="eligibility" className="py-16 sm:py-24 border-b border-border/70">
          <div className="mb-10 sm:mb-14">
            <div className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent-current mb-2">
              ELIGIBILITY
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              Open to Individuals & Independent Professionals
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground max-w-2xl">
              You can join the LayerNLooms Partner Programme in your personal capacity. Company incorporation, LLP
              registration, or a business bank account is not mandatory just to participate.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            <div className="p-6 sm:p-7 rounded-2xl border border-border/80 bg-card/60 backdrop-blur-sm">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-accent-current mb-2">
                PERSONAL CAPACITY
              </div>
              <h3 className="text-base sm:text-lg font-bold text-foreground mb-2">No Entity Required</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Individuals may apply without forming a company, registering an LLP, or holding a separate business bank
                account. The Company / Organisation field on our registration form is strictly optional.
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl border border-border/80 bg-card/60 backdrop-blur-sm">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-accent-current mb-2">
                WHO CAN JOIN
              </div>
              <h3 className="text-base sm:text-lg font-bold text-foreground mb-2">Professionals & Entities</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Freelancers, independent consultants, startup advisors, technology consultants, and individual
                professionals are eligible alongside sole proprietors, agencies, and registered companies—subject to
                applicable legal requirements.
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl border border-border/80 bg-card/60 backdrop-blur-sm">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-accent-current mb-2">
                PRIVACY & ONBOARDING
              </div>
              <h3 className="text-base sm:text-lg font-bold text-foreground mb-2">Safe, Simple Sign-Up</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                We do not collect PAN, full bank account details, or other sensitive financial information on the public
                registration form. Payout and tax details are collected securely only during onboarding after
                acceptance.
              </p>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 3: ESTIMATE YOUR REFERRAL EARNINGS (CALCULATOR)    */}
        {/* ========================================================= */}
        <section id="calculator" className="py-16 sm:py-24 border-b border-border/70">
          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-14 items-center">
            {/* Left Column: Title & Key Principles */}
            <div>
              <div className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent-current mb-2">
                COMMISSION CALCULATOR — CALCULATE EARNINGS
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
                Estimate Your <br />
                Referral Earnings
              </h2>
              <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
                Calculate your potential referral earnings with LayerNLooms. Switch between GST-inclusive and
                GST-exclusive project values, starting with our guaranteed minimum 10% baseline.
              </p>

              <div className="mt-8 space-y-4 text-xs sm:text-sm text-muted-foreground">
                <div className="flex items-start gap-3">
                  <Check className="size-4 text-accent-current shrink-0 mt-0.5" />
                  <span><strong>Minimum 10% Baseline:</strong> Calculated on eligible net engineering/service fees actually received and retained by LayerNLooms.</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="size-4 text-accent-current shrink-0 mt-0.5" />
                  <span><strong>GST-Inclusive & Exclusive:</strong> Toggle between invoice values inclusive of 18% GST (Gross ÷ 1.18) or net values exclusive of GST.</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="size-4 text-accent-current shrink-0 mt-0.5" />
                  <span><strong>Two Payout Tracks:</strong> Turnkey (14 business days) or Milestone-based (7 business days), with no minimum payout threshold.</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="size-4 text-accent-current shrink-0 mt-0.5" />
                  <span><strong>90-Day Extension:</strong> Earn on eligible follow-on contracts signed within 90 calendar days of project completion.</span>
                </div>
              </div>
            </div>

            {/* Right Column: Calculator Box with Editable Input & Slider */}
            <div className="rounded-3xl border border-border/90 bg-card/85 backdrop-blur-md p-6 sm:p-8 shadow-xl shadow-black/5 dark:shadow-black/50">
              {/* GST Basis Toggle */}
              <div className="mb-5 flex items-center justify-between gap-3 flex-wrap">
                <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground">
                  Project Value Basis
                </span>
                <div
                  role="group"
                  aria-label="GST Calculation Basis"
                  className="inline-flex rounded-full border border-border/80 bg-secondary/60 p-1"
                >
                  <button
                    type="button"
                    aria-pressed={gstMode === "inclusive"}
                    onClick={() => setGstMode("inclusive")}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      gstMode === "inclusive"
                        ? "bg-accent-current text-accent-current-foreground font-bold shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Inclusive of GST
                  </button>
                  <button
                    type="button"
                    aria-pressed={gstMode === "exclusive"}
                    onClick={() => setGstMode("exclusive")}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      gstMode === "exclusive"
                        ? "bg-accent-current text-accent-current-foreground font-bold shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Exclusive of GST
                  </button>
                </div>
              </div>

              {/* Presets Row */}
              <div className="mb-6">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                  {PRESET_AMOUNTS.map((preset) => {
                    const isActive = projectAmount === preset.value;
                    return (
                      <button
                        key={preset.value}
                        type="button"
                        onClick={() => handleSelectPreset(preset.value)}
                        className={`p-2.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer text-center ${
                          isActive
                            ? "bg-accent-current text-accent-current-foreground font-bold shadow-sm scale-[1.02]"
                            : "border border-border/80 bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary hover:border-accent-current/30"
                        }`}
                      >
                        {preset.sublabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Editable Project Value (Custom Amount) Box */}
              <div className="mb-6">
                <label
                  htmlFor="custom-calc-amount"
                  className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground mb-2"
                >
                  EDITABLE PROJECT VALUE ({gstMode === "inclusive" ? "INCL. 18% GST" : "EXCL. GST"})
                </label>

                {/* Big Input Box with Theme Accent Rupee */}
                <div className="flex items-center px-4 sm:px-6 py-4 rounded-xl border border-border bg-background focus-within:border-accent-current focus-within:ring-1 focus-within:ring-accent-current transition-all">
                  <span className="text-3xl sm:text-5xl font-extrabold font-mono text-accent-current mr-3 select-none">
                    ₹
                  </span>
                  <input
                    id="custom-calc-amount"
                    type="text"
                    inputMode="numeric"
                    value={customInputValue}
                    onChange={handleCustomInputChange}
                    onBlur={handleInputBlur}
                    placeholder="100000"
                    className="w-full bg-transparent border-none outline-none text-3xl sm:text-5xl font-extrabold font-mono text-foreground placeholder-muted-foreground focus:ring-0 p-0 tracking-tight"
                  />
                </div>

                {/* Min & Max Labels */}
                <div className="flex items-center justify-between text-xs font-mono mt-3 mb-2">
                  <span className="text-accent-current font-medium font-mono">₹1,00,000 (Min)</span>
                  <span className="text-accent-current font-medium font-mono">₹2,00,00,000 (Max)</span>
                </div>

                {/* Range Slider */}
                <input
                  type="range"
                  min={100000}
                  max={20000000}
                  step={50000}
                  value={Math.min(projectAmount, 20000000)}
                  onChange={handleSliderChange}
                  className="w-full accent-accent-current h-2 bg-secondary rounded-lg cursor-pointer"
                />
              </div>

              {/* Optional Partner Commission % Selector */}
              <div className="pt-4 pb-2 border-t border-border/80">
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="custom-commission-rate"
                    className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground"
                  >
                    Partner Commission % <span className="text-accent-current font-bold">(Optional Scale)</span>
                  </label>
                  <span className="text-[11px] font-mono text-muted-foreground">Min. 10% Guaranteed</span>
                </div>

                <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                  {[
                    { label: "10% (Base)", value: 10 },
                    { label: "12%", value: 12 },
                    { label: "15%", value: 15 },
                    { label: "20%", value: 20 },
                  ].map((tier) => {
                    const isActive = commissionRate === tier.value;
                    return (
                      <button
                        key={tier.value}
                        type="button"
                        onClick={() => handleSelectCommissionRate(tier.value)}
                        className={`py-2 px-1.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer text-center ${
                          isActive
                            ? "bg-accent-current text-accent-current-foreground font-bold shadow-sm scale-[1.02]"
                            : "border border-border/80 bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary hover:border-accent-current/30"
                        }`}
                      >
                        {tier.label}
                      </button>
                    );
                  })}

                  {/* Custom Rate Input */}
                  <div className="flex items-center px-2.5 py-1.5 rounded-xl border border-border bg-background focus-within:border-accent-current focus-within:ring-1 focus-within:ring-accent-current">
                    <input
                      id="custom-commission-rate"
                      type="text"
                      inputMode="numeric"
                      value={customCommissionRate}
                      onChange={handleCommissionRateChange}
                      onBlur={handleCommissionRateBlur}
                      placeholder="10"
                      className="w-full bg-transparent border-none outline-none text-xs font-mono font-bold text-foreground text-center focus:ring-0 p-0"
                    />
                    <span className="text-xs font-mono text-muted-foreground font-bold ml-1">%</span>
                  </div>
                </div>
              </div>

              {/* Summary Rows */}
              <div className="space-y-2.5 py-4 border-t border-border/80 text-xs sm:text-sm font-mono">
                <div className="flex justify-between text-muted-foreground">
                  <span>{gstMode === "inclusive" ? "Gross Invoice (Incl. 18% GST)" : "Gross Invoice (With 18% GST)"}</span>
                  <span className="text-foreground font-semibold">{formatINR(grossProjectTotal)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>GST Component (18% Assumed)</span>
                  <span className="text-foreground/90 font-medium">
                    {gstMode === "inclusive" ? `- ${formatINR(gstComponent)}` : `+ ${formatINR(gstComponent)}`}
                  </span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Eligible Net Service Fee</span>
                  <span className="text-foreground font-semibold">{formatINR(eligibleServiceFee)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Partner Commission %</span>
                  <span className="text-accent-current font-bold">
                    {commissionRate}% {commissionRate === 10 ? "(Base Guaranteed)" : "(Optional Scale)"}
                  </span>
                </div>
              </div>

              {/* Big Highlighted Commission Output Box */}
              <div className="mt-2 p-5 rounded-2xl border border-border/80 bg-secondary/40 text-center">
                <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-1">
                  Estimated Partner Commission ({commissionRate}%)
                </p>
                <p className="text-4xl sm:text-5xl font-extrabold font-mono text-accent-current">
                  {formatINR(partnerCommission)}
                </p>
                <p className="text-[11px] text-muted-foreground mt-2 font-mono">
                  {commissionRate === 10
                    ? "* Guaranteed minimum baseline. Scalable higher for enterprise scope & larger contract volumes."
                    : `* Estimated using optional ${commissionRate}% rate tailored to project scope & scale.`}
                </p>
              </div>

              {/* Calculation Assumptions */}
              <div className="mt-4 p-4 rounded-2xl border border-border/70 bg-background/60 text-[11px] text-muted-foreground leading-relaxed space-y-1.5">
                <p className="font-mono font-bold uppercase tracking-wider text-foreground">
                  Calculation Assumptions
                </p>
                <ul className="list-disc pl-4 space-y-1">
                  <li>
                    Commission is calculated solely on eligible net engineering/service fees actually received and
                    retained by LayerNLooms, excluding applicable GST, refunds, discounts, chargebacks, and separately
                    invoiced third-party pass-through expenses.
                  </li>
                  <li>
                    The <span className="font-mono text-foreground">Gross Invoice ÷ 1.18</span> formula applies only
                    when the entire eligible service amount is taxed at 18% GST.
                  </li>
                  <li>
                    Estimates shown are pre-TDS. Applicable TDS (Section 393(1), Table 1, Serial No. 1(ii) of the
                    Income-tax Act, 2025) and GST invoicing depend on partner tax status.
                  </li>
                </ul>
              </div>

              {/* Payout preview strip */}
              <div className="mt-4 pt-3 border-t border-border/70 flex items-center justify-between text-[11px] text-muted-foreground font-mono">
                <span>Turnkey: 14 business days</span>
                <span>Milestone: 7 business days</span>
                <span>No min. payout</span>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 4: CHOOSE HOW YOU GET PAID (2 PAYOUT CARDS)        */}
        {/* ========================================================= */}
        <section id="payout-options" className="py-16 sm:py-24 border-b border-border/70">
          <div className="mb-12 sm:mb-16">
            <div className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent-current mb-2">
              SETTLEMENT SCHEDULES
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              Choose How You Get Paid
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground max-w-2xl">
              Select the payout structure that best aligns with your financial planning and client project style.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1: 14 Days Turnkey */}
            <div className="p-7 sm:p-9 rounded-3xl border border-border/80 bg-card/60 backdrop-blur-sm flex flex-col justify-between">
              <div>
                <p className="text-4xl sm:text-5xl font-extrabold font-mono text-foreground mb-2">14 Days</p>
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-muted-foreground mb-4">
                  OPTION 01 — FULL PROJECT DELIVERY (TURNKEY)
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Ideal for fixed-scope software deliverables and rapid MVPs. Receive your full commission in a single
                  consolidated lump sum within <strong>14 business days</strong> after full client payment and project completion sign-off.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/80 text-xs font-mono text-muted-foreground">
                • Full single lump-sum transfer • Disbursed in 14 business days • No minimum payout threshold
              </div>
            </div>

            {/* Card 2: 7 Days Milestone */}
            <div className="p-7 sm:p-9 rounded-3xl border border-accent-current/40 bg-card/70 backdrop-blur-sm flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 px-3 py-1 bg-accent-current text-accent-current-foreground text-[10px] font-bold uppercase tracking-wider rounded-bl-xl">
                POPULAR
              </div>
              <div>
                <p className="text-4xl sm:text-5xl font-extrabold font-mono text-accent-current mb-2">7 Days</p>
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-accent-current mb-4">
                  OPTION 02 — MILESTONE-BASED DELIVERY
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Ideal for multi-phase enterprise architectures, AI integrations, and ongoing retainers. Receive proportionate
                  commission within <strong>7 business days</strong> after each corresponding client milestone payment clears.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/80 text-xs font-mono text-muted-foreground">
                • Pro-rata phased payouts • Disbursed in 7 business days per cleared milestone payment • No minimum payout threshold
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 5: LEAD REGISTRATION & PROTECTION                 */}
        {/* ========================================================= */}
        <section id="lead-protection" className="py-16 sm:py-24 border-b border-border/70">
          <div className="mb-12 sm:mb-16">
            <div className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent-current mb-2">
              ATTRIBUTION GUARANTEE
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              Lead Registration &amp; Protection
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground max-w-2xl">
              A clear, timestamped verification workflow that protects your client relationships across two commercial horizons.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
            <div className="p-6 rounded-2xl border border-border/80 bg-card/60 backdrop-blur-sm">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-accent-current mb-2">
                STEP 01 — SUBMIT LEAD
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Submit prospective client details through the partner portal on this page or by emailing{" "}
                <a href="mailto:contact@layernlooms.com" className="text-foreground font-semibold hover:text-accent-current underline underline-offset-2">
                  contact@layernlooms.com
                </a>.
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-border/80 bg-card/60 backdrop-blur-sm">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-accent-current mb-2">
                STEP 02 — CONFLICT CHECK
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                We verify within <strong>24–48 business hours</strong> that the lead is not an existing client, not in
                prior active discussions (preceding 90 days), and not already attributed to another partner.
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-border/80 bg-card/60 backdrop-blur-sm">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-accent-current mb-2">
                STEP 03 — ACCEPTANCE NOTICE
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Once cleared, LayerNLooms issues a formal written <strong>Lead Acceptance Notice</strong> timestamping
                your attribution and confirming any agreed commission rate above the 10% baseline.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Horizon 01 */}
            <div className="p-7 sm:p-9 rounded-3xl border border-border/80 bg-card/60 backdrop-blur-sm">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-muted-foreground mb-3">
                HORIZON 01 — ACTIVE PROJECT LIFECYCLE
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Once your referral is accepted, the client is protected and attributed to you throughout the entire sales,
                negotiation, and active project delivery lifecycle. Whether the project takes 4 weeks or 6 months, your
                attribution remains locked.
              </p>
            </div>

            {/* Horizon 02 */}
            <div className="p-7 sm:p-9 rounded-3xl border border-accent-current/40 bg-card/70 backdrop-blur-sm">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-accent-current mb-3">
                HORIZON 02 — 90-DAY FOLLOW-ON PROTECTION
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Protection continues after handover. Any follow-on contracts, scope expansions, retainer renewals, or
                phase-two roadmaps signed by that client within 90 calendar days following project completion earn
                commission according to our existing Partner Terms.
              </p>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 6: A TRANSPARENT & COMPLIANT MODEL (GOVERNANCE)   */}
        {/* ========================================================= */}
        <section id="governance" className="py-16 sm:py-24 border-b border-border/70">
          <div className="mb-12 sm:mb-16">
            <div className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent-current mb-2">
              CORPORATE GOVERNANCE &amp; TAXATION
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              A Transparent &amp; Compliant Model
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground max-w-2xl">
              Clear rules governing commission eligibility, independent status, GST treatment, and TDS compliance for
              payments from 1 April 2026 onward.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1: GST Information */}
            <div className="p-7 sm:p-9 rounded-3xl border border-border/80 bg-card/60 backdrop-blur-sm flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-accent-current mb-2">
                  GST GUIDELINES
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3">
                  GST for Registered &amp; Unregistered Partners
                </h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed list-disc pl-4">
                  <li>
                    <strong className="text-foreground">GST-Registered Partners:</strong> Provide a valid GSTIN and
                    issue a compliant GST invoice wherever legally applicable.
                  </li>
                  <li>
                    <strong className="text-foreground">Unregistered Partners:</strong> Cannot charge GST and may submit
                    a normal commission statement or payment claim for settlement.
                  </li>
                  <li>
                    <strong className="text-foreground">Maharashtra Threshold:</strong> Service providers in Maharashtra
                    generally have a ₹20 lakh annual aggregate turnover threshold for registration, subject to statutory
                    exceptions.
                  </li>
                  <li>
                    <strong className="text-foreground">Independent Introducer vs. Agent:</strong> Compulsory
                    registration exceptions may apply in certain statutory cases. Partners act strictly as independent
                    lead introducers—not as agents making supplies on behalf of LayerNLooms.
                  </li>
                </ul>
              </div>
              <div className="mt-5 pt-4 border-t border-border/70 flex items-center justify-between">
                <span className="text-[11px] font-mono text-muted-foreground">Subject to statutory exceptions &amp; CA review</span>
                <Link
                  href="/partner-terms"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-accent-current hover:underline"
                >
                  Partner Terms
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
            </div>

            {/* Card 2: TDS Information */}
            <div className="p-7 sm:p-9 rounded-3xl border border-border/80 bg-card/60 backdrop-blur-sm flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-accent-current mb-2">
                  TDS COMPLIANCE (FROM 1 APRIL 2026)
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3">
                  Partner Independence &amp; TDS Deduction
                </h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed list-disc pl-4">
                  <li>
                    <strong className="text-foreground">Applicable Provision:</strong> For payments from 1 April 2026
                    onward, TDS is referenced under <strong>Section 393(1), Table 1, Serial No. 1(ii) of the Income-tax Act, 2025</strong>,
                    subject to applicable provisions.
                  </li>
                  <li>
                    <strong className="text-foreground">Rate &amp; Threshold:</strong> 2% TDS rate where annual
                    aggregate commission exceeds ₹20,000, subject to applicable provisions. Once the threshold is crossed,
                    TDS is deducted on the entire relevant amount.
                  </li>
                  <li>
                    <strong className="text-foreground">PAN &amp; Tax Credit:</strong> Partners must provide a valid PAN
                    during secure onboarding after acceptance. Applicable TDS credit details will be provided.
                  </li>
                  <li>
                    <strong className="text-foreground">Direct Payment:</strong> Commissions are disbursed directly by
                    LayerNLooms via electronic bank transfer on net fees actually received and retained.
                  </li>
                </ul>
              </div>
              <div className="mt-5 pt-4 border-t border-border/70 flex items-center justify-between">
                <span className="text-[11px] font-mono text-muted-foreground">Governance Terms</span>
                <Link
                  href="/partner-terms"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-accent-current hover:underline"
                >
                  Partner Terms
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 7: FREQUENTLY ASKED QUESTIONS                     */}
        {/* ========================================================= */}
        <section id="partner-faq" className="py-16 sm:py-24 border-b border-border/70">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent-current mb-2">
              FREQUENTLY ASKED QUESTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground">
              Everything you need to know about partnering with LayerNlooms.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {partnerFaqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className={`overflow-hidden rounded-2xl border transition-colors duration-200 ${
                    isOpen
                      ? "border-accent-current/40 bg-card shadow-sm"
                      : "border-border/80 bg-card/60 hover:border-accent-current/20"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(index)}
                    className="flex min-h-16 w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold tracking-tight text-foreground">
                      {index + 1}. {faq.question}
                    </span>
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-full transition-colors ${
                        isOpen
                          ? "bg-accent-current/15 text-accent-current"
                          : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      <ChevronDown
                        className={`size-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-border/80 px-5 pb-5 pt-4 text-xs sm:text-sm leading-relaxed text-muted-foreground sm:px-6">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 8: JOIN THE PARTNER NETWORK (APPLICATION FORM)    */}
        {/* ========================================================= */}
        <section id="register-partner" className="py-16 sm:py-24 border-b border-border/70">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <div className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent-current mb-2">
              APPLICATION
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              Join the Partner Network
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground">
              Submit your details below to register as an official LayerNlooms referral partner.
            </p>
            <div className="mt-4 flex items-center justify-center gap-2">
              <Link
                href="/partner-terms"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-accent-current px-3 py-1.5 rounded-full border border-border/80 bg-secondary/50 transition-colors"
              >
                <FileText className="size-3.5 text-accent-current" />
                Review Partner Terms & Conditions
                <ArrowUpRight className="size-3 text-muted-foreground" />
              </Link>
            </div>
          </div>

          <div className="max-w-2xl mx-auto rounded-3xl border border-border/90 bg-card/85 backdrop-blur-md p-6 sm:p-10 shadow-xl shadow-black/5 dark:shadow-black/50">
            {formStatus === "success" ? (
              <div className="text-center py-8">
                <div className="size-16 rounded-full bg-emerald-500/15 text-emerald-500 grid place-items-center mx-auto mb-5">
                  <CheckCircle2 className="size-8" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Application Received!</h3>
                <p className="mt-3 text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                  Thank you for applying to the LayerNlooms Partner Programme, <strong>{formData.fullName}</strong>. We have
                  received your profile and referral interests.
                </p>

                <div className="my-6 p-4 rounded-2xl border border-border/80 bg-secondary/50 text-left text-xs sm:text-sm text-muted-foreground space-y-2 max-w-md mx-auto">
                  <p className="font-semibold text-foreground">What happens next?</p>
                  <p>1. Our executive team reviews your application within 24–48 business hours.</p>
                  <p>2. You will receive an official onboarding confirmation & partner channel access via email.</p>
                  <p>3. Introduce your first client opportunity to lock in your 10% referral commission.</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setFormStatus("idle");
                    setFormData({
                      fullName: "",
                      email: "",
                      phone: "",
                      partnerType: "Individual",
                      company: "",
                      payoutPreference: "Turnkey Settlement (14 Business Days)",
                      message: "",
                      agreedToTerms: false,
                    });
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-2.5 text-xs font-semibold text-foreground hover:bg-secondary cursor-pointer transition-colors"
                >
                  Submit Another Application
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-5">
                {formStatus === "error" && errorMessage && (
                  <div className="p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400 text-xs sm:text-sm flex items-start gap-2.5">
                    <AlertCircle className="size-5 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Full Name */}
                <div>
                  <label htmlFor={`${formId}-fullName`} className="block text-xs font-semibold uppercase tracking-wider text-foreground mb-1.5">
                    Full Name <span className="text-accent-current">*</span>
                  </label>
                  <input
                    id={`${formId}-fullName`}
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleFormChange}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-accent-current focus:border-accent-current transition-all"
                  />
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor={`${formId}-email`} className="block text-xs font-semibold uppercase tracking-wider text-foreground mb-1.5">
                      Work Email <span className="text-accent-current">*</span>
                    </label>
                    <input
                      id={`${formId}-email`}
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleFormChange}
                      placeholder="name@company.com"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-accent-current focus:border-accent-current transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor={`${formId}-phone`} className="block text-xs font-semibold uppercase tracking-wider text-foreground mb-1.5">
                      Phone / WhatsApp <span className="text-accent-current">*</span>
                    </label>
                    <input
                      id={`${formId}-phone`}
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleFormChange}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-accent-current focus:border-accent-current transition-all"
                    />
                  </div>
                </div>

                {/* Partner Classification & Company */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor={`${formId}-partnerType`} className="block text-xs font-semibold uppercase tracking-wider text-foreground mb-1.5">
                      Partner Classification
                    </label>
                    <select
                      id={`${formId}-partnerType`}
                      name="partnerType"
                      value={formData.partnerType}
                      onChange={handleFormChange}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-accent-current focus:border-accent-current transition-all cursor-pointer"
                    >
                      <option value="Individual">Individual</option>
                      <option value="Freelancer">Freelancer</option>
                      <option value="Independent Consultant">Independent Consultant</option>
                      <option value="Startup Advisor">Startup Advisor</option>
                      <option value="Technology Consultant">Technology Consultant</option>
                      <option value="Sole Proprietor">Sole Proprietor</option>
                      <option value="Agency">Agency</option>
                      <option value="Registered Company">Registered Company</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor={`${formId}-company`} className="block text-xs font-semibold uppercase tracking-wider text-foreground mb-1.5">
                      Company / Organization <span className="text-muted-foreground font-normal">(Optional)</span>
                    </label>
                    <input
                      id={`${formId}-company`}
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleFormChange}
                      placeholder="e.g. Apex Advisory"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-accent-current focus:border-accent-current transition-all"
                    />
                  </div>
                </div>

                {/* Message / Lead Details */}
                <div>
                  <label htmlFor={`${formId}-message`} className="block text-xs font-semibold uppercase tracking-wider text-foreground mb-1.5">
                    Referral Details or Partnership Goals <span className="text-muted-foreground font-normal">(Optional)</span>
                  </label>
                  <textarea
                    id={`${formId}-message`}
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleFormChange}
                    placeholder="Tell us about the clients you typically work with or specific prospective projects you'd like to introduce..."
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-accent-current focus:border-accent-current transition-all"
                  />
                </div>

                {/* Terms & Conditions Checkbox */}
                <div className="flex items-start gap-3 pt-2">
                  <input
                    id={`${formId}-terms`}
                    type="checkbox"
                    name="agreedToTerms"
                    checked={formData.agreedToTerms}
                    onChange={handleFormChange}
                    required
                    className="size-4.5 rounded border border-border accent-accent-current mt-0.5 cursor-pointer"
                  />
                  <label htmlFor={`${formId}-terms`} className="text-xs text-muted-foreground cursor-pointer leading-normal">
                    I understand and agree to the{" "}
                    <Link href="/partner-terms" target="_blank" className="text-accent-current hover:underline font-semibold">
                      LayerNlooms Partner Programme Terms & Conditions
                    </Link>{" "}
                    and{" "}
                    <Link href="/privacy" target="_blank" className="text-accent-current hover:underline font-semibold">
                      Privacy Policy
                    </Link>
                    . I acknowledge the minimum 10% commission framework (scalable based on scale & scope) and introduction-only scope.
                  </label>
                </div>

                {/* Secure Onboarding Notice */}
                <p className="text-[11px] text-muted-foreground leading-relaxed bg-secondary/40 border border-border/70 rounded-xl px-4 py-3">
                  For your security, we do <strong className="text-foreground">not</strong> collect PAN, full bank
                  account numbers, or other sensitive financial information on this public form. Those details are
                  collected separately during secure partner onboarding after your application is accepted.
                </p>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={formStatus === "submitting"}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-accent-current hover:opacity-90 py-3.5 px-6 text-sm font-bold text-accent-current-foreground shadow-sm disabled:opacity-50 transition-all cursor-pointer"
                >
                  {formStatus === "submitting" ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      Submitting Application...
                    </>
                  ) : (
                    <>
                      <Send className="size-4" />
                      Become a Partner
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 9: READY TO GET STARTED? (FINAL CTA)              */}
        {/* ========================================================= */}
        <section className="mt-16 sm:mt-24 rounded-3xl border border-border/80 bg-card/80 backdrop-blur-md p-8 sm:p-14 text-center relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto">
            <div className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent-current mb-3">
              GET STARTED
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground">
              Ready to Get Started?
            </h2>
            <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              Monetize your network by introducing high-value software and AI opportunities to LayerNlooms. Earn a guaranteed minimum 10% commission, scalable upward for enterprise scopes and larger contracts.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#register-partner"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-current hover:opacity-90 px-8 py-3.5 text-sm font-bold text-accent-current-foreground shadow-sm transition-all cursor-pointer"
              >
                <Handshake className="size-4" />
                Become a Partner
              </a>
              <Link
                href="/partner-terms"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border/90 bg-card/80 hover:bg-secondary/70 hover:border-accent-current/40 px-7 py-3.5 text-sm font-semibold text-foreground transition-all cursor-pointer"
              >
                <FileText className="size-4 text-accent-current" />
                Partner Terms
                <ArrowUpRight className="size-4 text-muted-foreground" />
              </Link>
              <a
                href="mailto:contact@layernlooms.com?subject=Partner%20Programme%20Inquiry"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border/70 bg-secondary/50 hover:bg-secondary hover:border-accent-current/40 px-5 py-3.5 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground transition-all cursor-pointer"
              >
                <Mail className="size-4 text-accent-current" />
                contact@layernlooms.com
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
