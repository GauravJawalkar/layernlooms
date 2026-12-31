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
  Percent,
  Clock,
  ShieldCheck,
  Mail,
  Send,
  Loader2,
  AlertCircle,
  ArrowUpRight,
  FileText,
} from "lucide-react";
import JsonLd, { getBreadcrumbSchema, getFAQPageSchema } from "@/app/components/JsonLd";
import PartnerProcessMotion from "@/app/components/PartnerProcessMotion";
import CustomSelect from "@/app/components/CustomSelect";

const PARTNER_CLASSIFICATIONS = [
  "Individual",
  "Freelancer",
  "Independent Consultant",
  "Startup Advisor",
  "Technology Consultant",
  "Sole Proprietor",
  "Agency",
  "Registered Company",
  "Other",
].map((label) => ({ value: label, label }));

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
  {
    question: "Is the programme non-exclusive, and can I leave anytime?",
    answer:
      "Yes. Participation is completely non-exclusive with no lock-in period or termination penalty. You are free to collaborate with other agencies or step away at any time, while any previously accepted and attributed leads remain protected under your existing written Lead Acceptance Notice.",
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {/* Card 1: Min. 10% */}
            <div className="h-full p-5 sm:p-6 rounded-2xl border border-border/80 bg-card/60 backdrop-blur-sm hover:border-accent-current/40 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-border/80 bg-secondary/70 text-foreground">
                    <Percent className="size-4" />
                  </span>
                  <span className="text-xl font-extrabold font-mono text-accent-current">Min. 10%</span>
                </div>
                <h3 className="text-base font-bold text-foreground">Scalable Referral Reward</h3>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                  Guaranteed minimum 10% baseline on eligible net engineering fees retained (excl. GST, refunds, discounts &amp; pass-through costs), scaling higher with scope.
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
            <div className="h-full p-5 sm:p-6 rounded-2xl border border-border/80 bg-card/60 backdrop-blur-sm hover:border-accent-current/40 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-border/80 bg-secondary/70 text-foreground">
                    <Clock className="size-4" />
                  </span>
                  <span className="text-xl font-extrabold font-mono text-foreground">14d / 7d</span>
                </div>
                <h3 className="text-base font-bold text-foreground">Two Payout Options</h3>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                  Choose between 14-day Turnkey settlement upon project sign-off or 7-day Milestone payouts as each phase invoice clears.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border/70">
                <a
                  href="#payout-options"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground/80 hover:text-accent-current hover:underline"
                >
                  View Payout Tracks
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>

            {/* Card 3: 90d+ */}
            <div className="h-full p-5 sm:p-6 rounded-2xl border border-border/80 bg-card/60 backdrop-blur-sm hover:border-accent-current/40 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-border/80 bg-secondary/70 text-foreground">
                    <ShieldCheck className="size-4" />
                  </span>
                  <span className="text-xl font-extrabold font-mono text-accent-current">90d+</span>
                </div>
                <h3 className="text-base font-bold text-foreground">Lead Protection</h3>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                  Full active lifecycle protection plus a 90-day extension on follow-on contracts, scope expansions, or retainer renewals.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border/70">
                <a
                  href="#lead-protection"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground/80 hover:text-accent-current hover:underline"
                >
                  Protection Policy
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>

            {/* Card 4: Agency Integrity */}
            <div className="h-full p-5 sm:p-6 rounded-2xl border border-border/80 bg-card/60 backdrop-blur-sm hover:border-accent-current/40 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-border/80 bg-secondary/70 text-foreground">
                    <Handshake className="size-4" />
                  </span>
                  <span className="text-xl font-extrabold font-mono text-foreground">Direct</span>
                </div>
                <h3 className="text-base font-bold text-foreground">Agency Integrity</h3>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                  Direct partnership agreement with LayerNLooms leadership. Clear written terms, zero intermediaries, and no payout threshold.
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
        <section id="calculator" className="py-12 sm:py-16 border-b border-border/70">
          {/* Top Info Component */}
          <div className="mx-auto max-w-5xl mb-8">
            <div className="text-center max-w-2xl mx-auto">
              <div className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-accent-current mb-2">
                COMMISSION CALCULATOR
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
                Estimate Your Referral Earnings
              </h2>
              <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">
                Switch between GST-inclusive and GST-exclusive project values, starting with our guaranteed minimum 10% baseline.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs text-muted-foreground">
              <div className="flex items-start gap-2.5 rounded-xl border border-border/70 bg-card/60 p-3">
                <Check className="size-3.5 text-accent-current shrink-0 mt-0.5" />
                <span><strong className="text-foreground">Min. 10% Base:</strong> Earned on eligible net engineering fees retained.</span>
              </div>
              <div className="flex items-start gap-2.5 rounded-xl border border-border/70 bg-card/60 p-3">
                <Check className="size-3.5 text-accent-current shrink-0 mt-0.5" />
                <span><strong className="text-foreground">GST Toggle:</strong> Inclusive (Gross ÷ 1.18) or exclusive of 18% GST.</span>
              </div>
              <div className="flex items-start gap-2.5 rounded-xl border border-border/70 bg-card/60 p-3">
                <Check className="size-3.5 text-accent-current shrink-0 mt-0.5" />
                <span><strong className="text-foreground">Two Payouts:</strong> Turnkey (14d) or Milestone (7d), no min. payout.</span>
              </div>
              <div className="flex items-start gap-2.5 rounded-xl border border-border/70 bg-card/60 p-3">
                <Check className="size-3.5 text-accent-current shrink-0 mt-0.5" />
                <span><strong className="text-foreground">90-Day Shield:</strong> Follow-on contracts signed within 90 days qualify.</span>
              </div>
            </div>
          </div>

          {/* Single Compact 2-Column Calculator Component */}
          <div className="mx-auto max-w-5xl rounded-2xl border border-border/90 bg-card/85 backdrop-blur-md shadow-xl shadow-black/5 dark:shadow-black/50 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] divide-y lg:divide-y-0 lg:divide-x divide-border/80">
              {/* Left Column: Controls & Inputs */}
              <div className="p-5 sm:p-6 space-y-5">
                {/* GST Basis Toggle */}
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground">
                    Project Value Basis
                  </span>
                  <div
                    role="group"
                    aria-label="GST Calculation Basis"
                    className="inline-flex rounded-full border border-border/80 bg-secondary/60 p-0.5"
                  >
                    <button
                      type="button"
                      aria-pressed={gstMode === "inclusive"}
                      onClick={() => setGstMode("inclusive")}
                      className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                        gstMode === "inclusive"
                          ? "bg-accent-current text-accent-current-foreground font-bold shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      Incl. GST
                    </button>
                    <button
                      type="button"
                      aria-pressed={gstMode === "exclusive"}
                      onClick={() => setGstMode("exclusive")}
                      className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                        gstMode === "exclusive"
                          ? "bg-accent-current text-accent-current-foreground font-bold shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      Excl. GST
                    </button>
                  </div>
                </div>

                {/* Editable Project Value + Slider */}
                <div>
                  <label
                    htmlFor="custom-calc-amount"
                    className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground mb-1.5"
                  >
                    Project Value ({gstMode === "inclusive" ? "Incl. 18% GST" : "Excl. GST"})
                  </label>

                  <div className="flex items-center px-3.5 py-2.5 rounded-xl border border-border bg-background focus-within:border-accent-current focus-within:ring-1 focus-within:ring-accent-current transition-all">
                    <span className="text-2xl sm:text-3xl font-extrabold font-mono text-accent-current mr-2 select-none">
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
                      className="w-full bg-transparent border-none outline-none text-2xl sm:text-3xl font-extrabold font-mono text-foreground placeholder-muted-foreground focus:ring-0 p-0 tracking-tight"
                    />
                  </div>

                  {/* Presets Row */}
                  <div className="mt-2.5 grid grid-cols-3 sm:grid-cols-5 gap-1.5">
                    {PRESET_AMOUNTS.map((preset) => {
                      const isActive = projectAmount === preset.value;
                      return (
                        <button
                          key={preset.value}
                          type="button"
                          onClick={() => handleSelectPreset(preset.value)}
                          className={`py-1.5 px-2 rounded-lg text-[11px] font-semibold transition-all duration-150 cursor-pointer text-center ${
                            isActive
                              ? "bg-accent-current text-accent-current-foreground font-bold shadow-sm"
                              : "border border-border/80 bg-secondary/40 text-muted-foreground hover:text-foreground hover:bg-secondary hover:border-accent-current/30"
                          }`}
                        >
                          {preset.sublabel}
                        </button>
                      );
                    })}
                  </div>

                  {/* Range Slider */}
                  <div className="mt-3">
                    <input
                      type="range"
                      min={100000}
                      max={20000000}
                      step={50000}
                      value={Math.min(projectAmount, 20000000)}
                      onChange={handleSliderChange}
                      aria-label="Project value slider"
                      className="w-full accent-accent-current h-1.5 bg-secondary rounded-lg cursor-pointer"
                    />
                    <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground mt-1">
                      <span>₹1L (Min)</span>
                      <span>₹2Cr (Max)</span>
                    </div>
                  </div>
                </div>

                {/* Partner Commission % Selector */}
                <div className="pt-4 border-t border-border/70">
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="custom-commission-rate"
                      className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      Commission Rate
                    </label>
                    <span className="text-[10px] font-mono text-muted-foreground">Min. 10% Guaranteed</span>
                  </div>

                  <div className="grid grid-cols-5 gap-1.5">
                    {[
                      { label: "10%", value: 10 },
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
                          className={`py-1.5 px-1 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer text-center ${
                            isActive
                              ? "bg-accent-current text-accent-current-foreground font-bold shadow-sm"
                              : "border border-border/80 bg-secondary/40 text-muted-foreground hover:text-foreground hover:bg-secondary hover:border-accent-current/30"
                          }`}
                        >
                          {tier.label}
                        </button>
                      );
                    })}

                    <div className="flex items-center px-2 py-1 rounded-lg border border-border bg-background focus-within:border-accent-current focus-within:ring-1 focus-within:ring-accent-current">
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
                      <span className="text-[11px] font-mono text-muted-foreground font-bold ml-0.5">%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Live Commission Output & Breakdown */}
              <div className="bg-secondary/25 p-5 sm:p-6 flex flex-col justify-between gap-4">
                {/* Highlighted Output */}
                <div className="rounded-xl border border-border/80 bg-background/80 p-4 text-center">
                  <p className="text-[10px] font-mono font-semibold uppercase tracking-wider text-muted-foreground">
                    Estimated Partner Commission ({commissionRate}%)
                  </p>
                  <p className="mt-1 text-3xl sm:text-4xl font-extrabold font-mono text-accent-current tracking-tight">
                    {formatINR(partnerCommission)}
                  </p>
                  <p className="mt-1 text-[10px] font-mono text-muted-foreground">
                    {commissionRate === 10
                      ? "Guaranteed minimum baseline • scalable higher"
                      : `Optional ${commissionRate}% rate based on scope & scale`}
                  </p>
                </div>

                {/* Breakdown Rows */}
                <div className="space-y-2 text-xs font-mono">
                  <div className="flex justify-between gap-2 text-muted-foreground">
                    <span>Gross Invoice (18% GST)</span>
                    <span className="text-foreground font-semibold">{formatINR(grossProjectTotal)}</span>
                  </div>
                  <div className="flex justify-between gap-2 text-muted-foreground">
                    <span>GST Component (18%)</span>
                    <span className="text-foreground/90 font-medium">
                      {gstMode === "inclusive" ? `- ${formatINR(gstComponent)}` : `+ ${formatINR(gstComponent)}`}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2 text-muted-foreground pt-2 border-t border-border/70">
                    <span>Eligible Net Service Fee</span>
                    <span className="text-foreground font-semibold">{formatINR(eligibleServiceFee)}</span>
                  </div>
                  <div className="flex justify-between gap-2 text-muted-foreground">
                    <span>Commission Rate</span>
                    <span className="text-accent-current font-bold">
                      {commissionRate}% {commissionRate === 10 ? "(Base)" : "(Scaled)"}
                    </span>
                  </div>
                </div>

                {/* Compact Assumptions & Payout Footer */}
                <div className="space-y-2.5 pt-3 border-t border-border/70 text-[10px] text-muted-foreground leading-relaxed">
                  <p>
                    <strong className="text-foreground font-mono uppercase tracking-wider">Assumptions:</strong>{" "}
                    Based on net engineering fees retained (excl. GST, refunds, discounts &amp; pass-through costs).{" "}
                    <span className="font-mono text-foreground">Gross ÷ 1.18</span> applies when fully taxed at 18% GST. Pre-TDS (Sec. 393(1), Income-tax Act, 2025).
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-foreground/80 pt-2 border-t border-border/60">
                    <span>Turnkey: 14d</span>
                    <span>Milestone: 7d</span>
                    <span>No min. payout</span>
                  </div>
                </div>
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
        <section id="partner-faq" className="py-12 sm:py-16 border-b border-border/70">
          <div className="mx-auto max-w-5xl">
            <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-accent-current mb-1.5">
                  FAQ
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                  Frequently Asked Questions
                </h2>
              </div>
              <p className="text-xs font-mono text-muted-foreground">
                {String(partnerFaqs.length).padStart(2, "0")} quick answers
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 items-start">
              {[
                partnerFaqs.slice(0, Math.ceil(partnerFaqs.length / 2)),
                partnerFaqs.slice(Math.ceil(partnerFaqs.length / 2)),
              ].map((column, colIdx) => (
                <div key={colIdx} className="flex flex-col gap-2.5">
                  {column.map((faq, localIdx) => {
                    const index =
                      colIdx === 0
                        ? localIdx
                        : Math.ceil(partnerFaqs.length / 2) + localIdx;
                    const isOpen = openFaqIndex === index;
                    return (
                      <div
                        key={index}
                        className={`overflow-hidden rounded-xl border transition-colors duration-200 ${
                          isOpen
                            ? "border-accent-current/40 bg-card shadow-sm"
                            : "border-border/75 bg-card/50 hover:border-accent-current/25"
                        }`}
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => toggleFaq(index)}
                          className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left cursor-pointer"
                        >
                          <span className="flex items-start gap-2.5 text-xs sm:text-[13px] font-semibold leading-snug text-foreground">
                            <span className="font-mono text-[10px] text-muted-foreground pt-0.5 shrink-0">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span>{faq.question}</span>
                          </span>
                          <span
                            className={`grid size-6 shrink-0 place-items-center rounded-full transition-colors ${
                              isOpen
                                ? "bg-foreground text-background"
                                : "bg-secondary text-muted-foreground"
                            }`}
                          >
                            <ChevronDown
                              className={`size-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                            />
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <p className="border-t border-border/70 px-4 pb-3.5 pt-2.5 text-xs leading-relaxed text-muted-foreground">
                                {faq.answer}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 8: JOIN THE PARTNER NETWORK (APPLICATION FORM)    */}
        {/* ========================================================= */}
        <section id="register-partner" className="py-12 sm:py-16 border-b border-border/70">
          <div className="mx-auto max-w-5xl rounded-2xl border border-border/90 bg-card/85 backdrop-blur-md shadow-xl shadow-black/5 dark:shadow-black/50 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] divide-y lg:divide-y-0 lg:divide-x divide-border/80">
              {/* Left Column: Application Info & Trust Notes */}
              <div className="bg-secondary/25 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <div className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-accent-current mb-2">
                    APPLICATION
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground leading-tight">
                    Join the Partner Network
                  </h2>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    Register as an official LayerNLooms referral partner. Free to join, zero quotas, and introduction-only scope.
                  </p>

                  <div className="mt-6 space-y-3 text-xs text-muted-foreground">
                    <div className="flex items-start gap-2.5">
                      <span className="font-mono font-bold text-foreground shrink-0">01</span>
                      <span>Submit your profile &amp; referral focus in under a minute.</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <span className="font-mono font-bold text-foreground shrink-0">02</span>
                      <span>Our team reviews &amp; confirms within 24–48 business hours.</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <span className="font-mono font-bold text-foreground shrink-0">03</span>
                      <span>Introduce leads to earn a guaranteed minimum 10% commission.</span>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-border/70 pt-5 text-[11px]">
                    <div>
                      <p className="font-mono font-bold uppercase tracking-wider text-foreground">Zero Quota</p>
                      <p className="mt-0.5 text-muted-foreground">No lock-in or joining fee</p>
                    </div>
                    <div>
                      <p className="font-mono font-bold uppercase tracking-wider text-foreground">Direct Desk</p>
                      <a href="mailto:contact@layernlooms.com" className="mt-0.5 block truncate text-muted-foreground hover:text-accent-current">
                        contact@layernlooms.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <Link
                    href="/partner-terms"
                    className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-foreground hover:text-accent-current px-3 py-1.5 rounded-full border border-border/80 bg-background/70 transition-colors"
                  >
                    <FileText className="size-3.5 text-accent-current" />
                    Partner Terms &amp; Conditions
                    <ArrowUpRight className="size-3 text-muted-foreground" />
                  </Link>

                  <p className="text-[11px] text-muted-foreground leading-relaxed bg-background/60 border border-border/70 rounded-xl px-3.5 py-2.5">
                    For your security, we do <strong className="text-foreground">not</strong> collect PAN, bank
                    account numbers, or sensitive financial details on this public form.
                  </p>
                </div>
              </div>

              {/* Right Column: Clean Form */}
              <div className="p-6 sm:p-8">
                {formStatus === "success" ? (
                  <div className="text-center py-6 h-full flex flex-col items-center justify-center">
                    <div className="size-14 rounded-full bg-secondary text-foreground border border-border grid place-items-center mx-auto mb-4">
                      <CheckCircle2 className="size-7" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">Application Received!</h3>
                    <p className="mt-2 text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
                      Thank you for applying, <strong className="text-foreground">{formData.fullName}</strong>. Our team will reach out within 24–48 business hours.
                    </p>

                    <div className="my-5 p-4 rounded-xl border border-border/80 bg-secondary/40 text-left text-xs text-muted-foreground space-y-1.5 max-w-sm w-full">
                      <p className="font-semibold text-foreground">What happens next?</p>
                      <p>1. Application review within 24–48 business hours.</p>
                      <p>2. Onboarding confirmation &amp; partner channel access via email.</p>
                      <p>3. Introduce your first lead to lock in your 10%+ commission.</p>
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
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2 text-xs font-semibold text-foreground hover:bg-secondary cursor-pointer transition-colors"
                    >
                      Submit Another Application
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    {formStatus === "error" && errorMessage && (
                      <div className="p-3.5 rounded-xl border border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400 text-xs flex items-start gap-2">
                        <AlertCircle className="size-4 shrink-0 mt-0.5" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    {/* Full Name */}
                    <div>
                      <label htmlFor={`${formId}-fullName`} className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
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
                        className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-accent-current focus:border-accent-current transition-all"
                      />
                    </div>

                    {/* Email & Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label htmlFor={`${formId}-email`} className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                          Work Email <span className="text-accent-current">*</span>
                        </label>
                        <input
                          id={`${formId}-email`}
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleFormChange}
                          placeholder="Enter your work email"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-accent-current focus:border-accent-current transition-all"
                        />
                      </div>

                      <div>
                        <label htmlFor={`${formId}-phone`} className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                          Phone / WhatsApp <span className="text-accent-current">*</span>
                        </label>
                        <input
                          id={`${formId}-phone`}
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleFormChange}
                          placeholder="e.g. +91 98765 43XXX"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-accent-current focus:border-accent-current transition-all"
                        />
                      </div>
                    </div>

                    {/* Partner Classification & Company */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label htmlFor={`${formId}-partnerType`} className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                          Classification
                        </label>
                        <CustomSelect
                          id={`${formId}-partnerType`}
                          name="partnerType"
                          value={formData.partnerType}
                          options={PARTNER_CLASSIFICATIONS}
                          onChange={(val) =>
                            setFormData((prev) => ({ ...prev, partnerType: val }))
                          }
                        />
                      </div>

                      <div>
                        <label htmlFor={`${formId}-company`} className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                          Company <span className="font-normal normal-case">(optional)</span>
                        </label>
                        <input
                          id={`${formId}-company`}
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleFormChange}
                          placeholder="e.g. Apex Advisory"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-accent-current focus:border-accent-current transition-all"
                        />
                      </div>
                    </div>

                    {/* Message / Lead Details */}
                    <div>
                      <label htmlFor={`${formId}-message`} className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                        Referral Details <span className="font-normal normal-case">(optional)</span>
                      </label>
                      <textarea
                        id={`${formId}-message`}
                        name="message"
                        rows={3}
                        value={formData.message}
                        onChange={handleFormChange}
                        placeholder="Share your referral details or partnership goals"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-accent-current focus:border-accent-current transition-all resize-none"
                      />
                    </div>

                    {/* Terms & Conditions Checkbox */}
                    <div className="flex items-start gap-2.5 pt-1">
                      <input
                        id={`${formId}-terms`}
                        type="checkbox"
                        name="agreedToTerms"
                        checked={formData.agreedToTerms}
                        onChange={handleFormChange}
                        required
                        className="size-4 rounded border border-border accent-accent-current mt-0.5 cursor-pointer shrink-0"
                      />
                      <label htmlFor={`${formId}-terms`} className="text-[11px] text-muted-foreground cursor-pointer leading-relaxed">
                        I agree to the{" "}
                        <Link href="/partner-terms" target="_blank" className="text-foreground underline underline-offset-2 hover:text-accent-current font-medium">
                          Partner Terms &amp; Conditions
                        </Link>{" "}
                        and{" "}
                        <Link href="/privacy" target="_blank" className="text-foreground underline underline-offset-2 hover:text-accent-current font-medium">
                          Privacy Policy
                        </Link>
                        , acknowledging the min. 10% commission and introduction-only scope.
                      </label>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={formStatus === "submitting"}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-accent-current hover:opacity-90 py-3 px-6 text-sm font-bold text-accent-current-foreground shadow-sm disabled:opacity-50 transition-all cursor-pointer"
                    >
                      {formStatus === "submitting" ? (
                        <>
                          <Loader2 className="size-4 animate-spin" />
                          Submitting...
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
            </div>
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
