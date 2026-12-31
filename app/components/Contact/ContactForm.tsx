"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import FloatInput from "./Floatinput";
import CustomSelect from "../CustomSelect";
import { Send, CheckCircle2, X, Loader2, AlertCircle, ClipboardList } from "lucide-react";

const defaultProjectTypes = [
    "Web Development",
    "Mobile App Development",
    "AI & ML Solutions",
    "SaaS & Cloud",
    "UI/UX & Branding",
    "E-Commerce",
];

export default function ContactForm() {
    const searchParams = useSearchParams();
    const [form, setForm] = useState({
        name: "",
        email: "",
        company: "",
        projectType: "",
        budget: "",
        message: "",
    });
    const [focused, setFocused] = useState<string | null>(null);
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [submitError, setSubmitError] = useState("");
    const [showCustomInput, setShowCustomInput] = useState(false);
    const [customType, setCustomType] = useState("");
    const [projectTypes, setProjectTypes] = useState(defaultProjectTypes);

    useEffect(() => {
        const plan = searchParams?.get("plan");
        const type = searchParams?.get("type");
        if (plan) {
            setForm((prev) => ({
                ...prev,
                budget: prev.budget || plan,
                message: prev.message || `Inquiring about ${plan} engagement model.`,
            }));
        } else if (type === "consultation") {
            setForm((prev) => ({
                ...prev,
                message: prev.message || "Requesting a free 30-minute discovery consultation.",
            }));
        }
    }, [searchParams]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;

        if (name === "projectType" && value === "__add_new__") {
            setShowCustomInput(true);
            return;
        }

        setForm({ ...form, [name]: value });
    };

    const handleAddCustomType = () => {
        if (customType.trim() && !projectTypes.includes(customType.trim())) {
            const newType = customType.trim();
            setProjectTypes([...projectTypes, newType]);
            setForm({ ...form, projectType: newType });
            setCustomType("");
            setShowCustomInput(false);
        }
    };

    const handleCancelCustom = () => {
        setShowCustomInput(false);
        setCustomType("");
        setForm({ ...form, projectType: "" });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitError("");

        const payload = { ...form };

        // Instant optimistic UI response (0ms wait for user)
        setSubmitted(true);
        setLoading(false);
        setForm({ name: "", email: "", company: "", projectType: "", budget: "", message: "" });
        setProjectTypes(defaultProjectTypes);
        setTimeout(() => setSubmitted(false), 5000);

        // Save to Firestore and send email notification in the background (non-blocking)
        void Promise.all([
            import("../../lib/admin/contacts"),
            import("../../lib/email"),
        ]).then(([{ saveContact }, { sendEmailNotification }]) => {
            void saveContact(payload).catch((firestoreErr) => {
                console.warn("Firestore save fallback:", firestoreErr);
            });

            void sendEmailNotification({
                subject: `LayerNLooms Contact: ${payload.name}${payload.projectType ? ` — ${payload.projectType}` : ""}`,
                fromName: payload.name,
                email: payload.email,
                fields: {
                    Name: payload.name,
                    Email: payload.email,
                    Company: payload.company,
                    "Project Type": payload.projectType,
                    Budget: payload.budget,
                    Message: payload.message,
                },
            }).catch((emailErr) => {
                console.warn("FormSubmit email fallback:", emailErr);
            });
        });
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="flex w-full flex-col gap-4 rounded-2xl border border-border/90 bg-card/85 p-6 shadow-xl shadow-black/5 dark:shadow-black/40 backdrop-blur-xl sm:gap-5 sm:p-7"
        >
            {/* Form Header */}
            <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                    <div className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-accent-current">
                        Project Brief
                    </div>
                    <h2 className="mt-0.5 text-lg font-bold tracking-tight text-foreground sm:text-xl">
                        Start a Conversation
                    </h2>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                        Tell us about your goals, scope, or timeline and our team will reply within 24 hours.
                    </p>
                </div>
                <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-border/80 bg-secondary/60 text-foreground">
                    <ClipboardList className="size-4" />
                </span>
            </div>

            {/* Compact Trust Strip */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-xl border border-border/70 bg-secondary/35 px-3 py-2 text-[10.5px] font-medium text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 text-foreground/85">
                    <CheckCircle2 className="size-3 shrink-0" />
                    Free discovery call
                </span>
                <span aria-hidden="true" className="text-border">•</span>
                <span>NDA available on request</span>
                <span aria-hidden="true" className="text-border">•</span>
                <span>No obligation quote</span>
            </div>

            {/* Name + Email */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <FloatInput label="Full Name" name="name" type="text" value={form.name} focused={focused} onChange={handleChange} onFocus={() => setFocused("name")} onBlur={() => setFocused(null)} required />
                <FloatInput label="Email Address" name="email" type="email" value={form.email} focused={focused} onChange={handleChange} onFocus={() => setFocused("email")} onBlur={() => setFocused(null)} required />
            </div>

            {/* Company */}
            <FloatInput label="Company / Organization" name="company" type="text" value={form.company} focused={focused} onChange={handleChange} onFocus={() => setFocused("company")} onBlur={() => setFocused(null)} />

            {/* Project Type + Budget */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <CustomSelect
                    id="projectType"
                    name="projectType"
                    value={form.projectType}
                    variant="floating"
                    floatingLabel="Project Specialty"
                    options={[
                        ...projectTypes.map((p) => ({ value: p, label: p })),
                        { value: "__add_new__", label: "+ Other Specialty", highlight: true },
                    ]}
                    onFocusChange={(isOpen) => setFocused(isOpen ? "projectType" : null)}
                    onChange={(val) =>
                        handleChange({
                            target: { name: "projectType", value: val },
                        } as React.ChangeEvent<HTMLSelectElement>)
                    }
                />

                <FloatInput label="Estimated Budget" name="budget" type="text" value={form.budget} focused={focused} onChange={handleChange} onFocus={() => setFocused("budget")} onBlur={() => setFocused(null)} placeholder="e.g. $10k - $25k" />
            </div>

            {/* Custom Input */}
            <AnimatePresence>
                {showCustomInput && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="rounded-xl border border-accent-current/20 bg-accent-current/[0.04] p-2.5">
                            <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
                                <div className="w-full sm:flex-1">
                                    <FloatInput label="Describe Specialty" name="customType" type="text" value={customType} focused={focused} onChange={(e) => setCustomType(e.target.value)} onFocus={() => setFocused("customType")} onBlur={() => setFocused(null)} />
                                </div>
                                <div className="grid grid-cols-2 sm:flex gap-2 w-full sm:w-auto">
                                    <button type="button" onClick={handleCancelCustom} aria-label="Cancel" className="flex items-center justify-center gap-1.5 rounded-xl border border-border bg-card px-3.5 py-2.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground">
                                        <X className="size-4" />
                                        <span className="sm:hidden">Cancel</span>
                                    </button>
                                    <button type="button" onClick={handleAddCustomType} className="flex items-center justify-center rounded-xl bg-accent-current px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-accent-current-foreground transition-opacity hover:opacity-90">
                                        Add
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Message */}
            <div className="relative group">
                <label
                    htmlFor="message"
                    className={`absolute left-3.5 transition-all duration-200 pointer-events-none z-10 ${focused === "message" || form.message
                            ? "top-1.5 text-[9.5px] tracking-widest uppercase font-bold text-accent-current"
                            : "top-3 text-[13px] text-muted-foreground group-hover:text-foreground"
                        }`}
                >
                    Project Details
                </label>
                <textarea
                    id="message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    onFocus={() => setFocused("message")}
                    onBlur={() => setFocused(null)}
                    className={`min-h-[104px] w-full resize-none rounded-xl border bg-background/80 px-3.5 pb-3 pt-6 text-sm text-foreground outline-none transition-all duration-200 placeholder:text-xs placeholder:text-muted-foreground/65 ${focused === "message" ? "border-accent-current ring-1 ring-accent-current bg-background" : "border-border/80 hover:border-accent-current/35"}`}
                    placeholder={focused === "message" || form.message ? "Tell us about your goals, scope and timeline..." : ""}
                />
            </div>

            {/* Submit & Status Feedback */}
            <div className="flex flex-col gap-2.5 pt-1">
                <AnimatePresence>
                    {submitError && (
                        <motion.div
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            className="flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs leading-relaxed text-destructive"
                            role="alert"
                        >
                            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>{submitError}</span>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2 text-[11px] font-mono text-muted-foreground">
                        <span className="size-1.5 rounded-full bg-foreground animate-pulse" />
                        <span>Response in &lt; 24h</span>
                    </div>

                    <motion.button
                        type="submit"
                        whileHover={{ scale: loading || submitted ? 1 : 1.01 }}
                        whileTap={{ scale: loading || submitted ? 1 : 0.99 }}
                        disabled={submitted || loading}
                        className={`inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] transition-all duration-200 ${submitted
                                ? "cursor-default bg-foreground text-background"
                                : loading
                                ? "cursor-wait bg-accent-current/70 text-accent-current-foreground"
                                : "cursor-pointer bg-accent-current text-accent-current-foreground shadow-sm hover:opacity-90"
                            }`}
                    >
                        {submitted ? (
                            <>
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Sent Successfully
                            </>
                        ) : loading ? (
                            <>
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                Sending...
                            </>
                        ) : (
                            <>
                                <Send className="w-3.5 h-3.5" />
                                Send Message
                            </>
                        )}
                    </motion.button>
                </div>
            </div>
        </form>
    );
}
