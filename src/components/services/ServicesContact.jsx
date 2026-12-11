import { useEffect, useState } from "react";
import { m } from "motion/react";
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
  MessageCircle,
  User,
  BriefcaseBusiness,
  Wallet,
  CalendarDays,
} from "lucide-react";

import { validateContact } from "../../validation/contact.schema";
import { submitContactForm } from "../../services/contact.service";

const WHATSAPP_NUMBER = "917080137287";

const initialFormData = {
  name: "",
  email: "",
  message: "",
};

const services = [
  "Frontend Development",
  "Backend Development",
  "Full Stack Development",
  "Responsive Web Design",
  "Website Improvement",
  "Other",
];

const budgets = [
  "Under ₹5,000",
  "₹5,000 – ₹10,000",
  "₹10,000 – ₹20,000",
  "₹20,000 – ₹50,000",
  "₹50,000+",
  "Not decided yet",
];

const timelines = [
  "Within 1 week",
  "1–2 weeks",
  "2–4 weeks",
  "1–2 months",
  "Flexible",
];

const Contact = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [service, setService] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [selectedPackage, setSelectedPackage] = useState("");

  // Read selected package safely
  useEffect(() => {
    try {
      const packageName = sessionStorage.getItem("selectedPackage");

      if (packageName) {
        setSelectedPackage(packageName);
      }
    } catch (error) {
      console.error("Unable to read selected package:", error);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
      form: "",
    }));

    setSuccess("");
  };

  const handleServiceChange = (e) => {
    setService(e.target.value);
    setErrors((prev) => ({ ...prev, form: "" }));
    setSuccess("");
  };

  const getSubmissionData = () => {
    const projectDetails = [
      `Selected Service: ${service || "Not specified"}`,
      `Selected Package: ${selectedPackage || "Not specified"}`,
      `Project Budget: ${budget || "Not specified"}`,
      `Project Timeline: ${timeline || "Not specified"}`,
      "",
      "Project Message:",
      formData.message,
    ].join("\n");

    return {
      ...formData,
      message: projectDetails,
    };
  };

  // Submit enquiry
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setErrors({});
    setSuccess("");

    const validationErrors = validateContact(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setLoading(true);

      await submitContactForm(getSubmissionData());

      setSuccess("Your message has been sent successfully!");

      setFormData(initialFormData);
      setService("");
      setBudget("");
      setTimeline("");
      setSelectedPackage("");

      try {
        sessionStorage.removeItem("selectedPackage");
      } catch (error) {
        console.error("Unable to clear selected package:", error);
      }
    } catch (error) {
      console.error("Contact form error:", error);

      setErrors({
        form: "Unable to send your message. Please try again or contact me on WhatsApp.",
      });
    } finally {
      setLoading(false);
    }
  };

  // WhatsApp enquiry
  const handleWhatsApp = () => {
    const message = [
      "Hello Rahul!",
      "",
      `Name: ${formData.name || "Not provided"}`,
      `Email: ${formData.email || "Not provided"}`,
      `Service: ${service || "Not selected"}`,
      `Package: ${selectedPackage || "Not selected"}`,
      `Budget: ${budget || "Not decided"}`,
      `Timeline: ${timeline || "Not decided"}`,
      "",
      "Project Details:",
      formData.message || "I would like to discuss a project.",
    ].join("\n");

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  // Theme-aware styles
  const cardClass =
    "min-w-0 border border-[var(--text)]/10 bg-[var(--bg)] text-[var(--text)] transition-colors duration-300";

  const inputClass =
    "w-full min-w-0 border bg-gray-50 dark:bg-black border-[var(--text)]/15 bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] outline-none transition placeholder:text-[var(--text)]/40 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600/20";

  const labelClass =
    "mb-2 flex items-center gap-2 text-xs font-medium text-[var(--text)]/75";

  const iconClass = "h-4 w-4 shrink-0 text-emerald-600";

  const detailLinkClass =
    "group flex min-w-0 items-center gap-4 border-b border-[var(--text)]/15 py-5";

  const socialLinkClass =
    "flex h-12 w-12 shrink-0 items-center justify-center border border-[var(--text)]/15 transition hover:border-emerald-600 hover:text-emerald-600";

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-[var(--bg)] px-4 py-20 text-[var(--text)] transition-colors duration-300 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
    >
      {/* Background Decorative Rings */}

      {/* Left Side Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-32 h-80 w-80 rounded-full border border-black/[0.07] dark:border-white/[0.08]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-44 h-56 w-56 rounded-full border border-black/[0.07] dark:border-white/[0.08]"
      />

      {/* Right Side Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-20 h-80 w-80 rounded-full border border-black/[0.07] dark:border-white/[0.08]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-32 h-56 w-56 rounded-full border border-black/[0.07] dark:border-white/[0.08]"
      />

      <div className="mx-auto w-full max-w-6xl min-w-0">
        {/* Section Heading */}
        <m.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-10 sm:mb-14"
        >
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-emerald-600">
            Get in touch
          </p>
        </m.div>

        <div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.65fr)] lg:gap-10 xl:gap-16">
          {/* Contact Form */}
          <m.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
            className={`${cardClass} rounded-2xl bg-gray-100 dark:bg-black/50 p-5 shadow-[0_15px_60px_rgba(0,0,0,0.05)] sm:p-8 lg:p-9`}
          >
            <div className="mb-8 flex min-w-0 items-start justify-between gap-4">
              <div className="min-w-0">
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  Tell me about your project
                </h3>

                <p className="mt-2 text-xs leading-5 opacity-50">
                  Fill in the details below to get started.
                </p>
              </div>

              <div className="hidden h-11 w-11 shrink-0 items-center justify-center bg-emerald-600 text-white sm:flex">
                <MessageCircle size={20} />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="min-w-0 space-y-6">
              {/* Name and Email */}
              <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="min-w-0">
                  <label htmlFor="name" className={labelClass}>
                    <User className={iconClass} />
                    Your Name *
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={inputClass}
                  />

                  {errors.name && (
                    <p className="mt-2 text-xs text-red-500">{errors.name}</p>
                  )}
                </div>

                <div className="min-w-0">
                  <label htmlFor="email" className={labelClass}>
                    <Mail className={iconClass} />
                    Email Address *
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={inputClass}
                  />

                  {errors.email && (
                    <p className="mt-2 text-xs text-red-500">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Service */}
              <div className="min-w-0">
                <label htmlFor="service" className={labelClass}>
                  <BriefcaseBusiness className={iconClass} />
                  What do you need?
                </label>

                <select
                  id="service"
                  value={service}
                  onChange={handleServiceChange}
                  className={`${inputClass} appearance-none`}
                >
                  <option value="">Select a service</option>

                  {services.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              {/* Selected Package */}
              {selectedPackage && (
                <div className="flex min-w-0 items-center justify-between gap-3 border border-emerald-600/30 bg-emerald-600/5 px-4 py-3">
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wider text-emerald-600">
                      Selected Package
                    </p>

                    <p className="mt-1 break-words text-sm font-semibold">
                      {selectedPackage}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPackage("");

                      try {
                        sessionStorage.removeItem("selectedPackage");
                      } catch (error) {
                        console.error("Unable to clear package:", error);
                      }
                    }}
                    className="shrink-0 text-xs opacity-50 transition hover:text-red-500 hover:opacity-100"
                  >
                    Remove
                  </button>
                </div>
              )}

              {/* Budget and Timeline */}
              <div className="grid min-w-0  grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="min-w-0">
                  <label htmlFor="budget" className={labelClass}>
                    <Wallet className={iconClass} />
                    Estimated Budget
                  </label>

                  <select
                    id="budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className={`${inputClass} appearance-none`}
                  >
                    <option value="">Select your budget</option>

                    {budgets.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="min-w-0">
                  <label htmlFor="timeline" className={labelClass}>
                    <CalendarDays className={iconClass} />
                    Project Timeline
                  </label>

                  <select
                    id="timeline"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className={`${inputClass} appearance-none`}
                  >
                    <option value="">Select timeline</option>

                    {timelines.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Message */}
              <div className="min-w-0">
                <label htmlFor="message" className={labelClass}>
                  <MessageCircle className={iconClass} />
                  Project Details *
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your idea, requirements or the problem you want to solve..."
                  className={`${inputClass} resize-y`}
                />

                {errors.message && (
                  <p className="mt-2 text-xs text-red-500">{errors.message}</p>
                )}
              </div>

              {/* Status Messages */}
              {errors.form && (
                <p
                  role="alert"
                  className="break-words border border-red-500/20 bg-red-500/5 p-3 text-xs text-red-500"
                >
                  {errors.form}
                </p>
              )}

              {success && (
                <p
                  role="status"
                  className="border border-emerald-600/20 bg-emerald-600/5 p-3 text-xs text-emerald-600"
                >
                  {success}
                </p>
              )}

              {/* Buttons */}
              <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex min-w-0 items-center justify-center gap-3 px-4 py-4 text-sm font-medium transition-colors bg-emerald-700 text-white hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send size={16} />
                  {loading ? "Sending..." : "Send Enquiry"}
                </button>

                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="flex min-w-0 items-center bg-black/20 justify-center gap-3 border border-[var(--text)]/20 px-4 py-4 text-sm font-medium transition hover:border-emerald-600 hover:text-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                >
                  <MessageCircle size={17} />
                  WhatsApp Me
                  <ArrowUpRight size={15} />
                </button>
              </div>

              <p className="text-center text-[10px] leading-5 opacity-40">
                Your project details will only be used to respond to your
                enquiry.
              </p>
            </form>
          </m.div>

          {/* Contact Information */}
          <m.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className={`${cardClass} rounded-2xl bg-gray-100 dark:bg-black/50 flex min-w-0 flex-col p-5 sm:p-8`}
          >
            {/* Heading */}
            <div className="mb-8">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-600">
                Contact Information
              </p>

              <h3 className="text-2xl font-semibold tracking-tight">
                Let's start a conversation.
              </h3>

              <p className="mt-3 max-w-sm text-sm leading-6 opacity-50">
                Prefer a direct conversation? Reach out through any of these
                channels.
              </p>
            </div>

            {/* Contact Details */}
            <div className="min-w-0 border-y border-[var(--text)]/15">
              {/* Email */}
              <a
                href="mailto:rahulyadav40777@gmail.com"
                className={detailLinkClass}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[var(--text)]/15 transition group-hover:border-emerald-600 group-hover:text-emerald-600">
                  <Mail size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="mb-1 text-[10px] uppercase tracking-wider opacity-40">
                    Email
                  </p>

                  <p className="break-all text-sm font-medium">
                    rahulyadav40777@gmail.com
                  </p>
                </div>

                <ArrowUpRight
                  size={17}
                  className="shrink-0 opacity-35 transition group-hover:text-emerald-600"
                />
              </a>

              {/* Phone */}
              <a href="tel:+917080137287" className={detailLinkClass}>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[var(--text)]/15 transition group-hover:border-emerald-600 group-hover:text-emerald-600">
                  <Phone size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="mb-1 text-[10px] uppercase tracking-wider opacity-40">
                    Phone / WhatsApp
                  </p>

                  <p className="text-sm font-medium">+91 7080137287</p>
                </div>

                <ArrowUpRight
                  size={17}
                  className="shrink-0 opacity-35 transition group-hover:text-emerald-600"
                />
              </a>

              {/* Location */}
              <div className="flex min-w-0 items-center gap-4 py-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[var(--text)]/15">
                  <MapPin size={19} />
                </div>

                <div className="min-w-0">
                  <p className="mb-1 text-[10px] uppercase tracking-wider opacity-40">
                    Location
                  </p>

                  <p className="text-sm font-medium">
                    Ayodhya, Uttar Pradesh, India
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-9">
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] opacity-40">
                Find me online
              </p>

              <div className="flex gap-3">
                <a
                  href="https://github.com/ydvrahul160-netizen"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className={socialLinkClass}
                >
                  <Code2 size={18} />
                </a>

                <a
                  href="https://www.linkedin.com/in/rahulyadav-77dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className={socialLinkClass}
                >
                  <ExternalLink size={18} />
                </a>

                <a
                  href="mailto:rahulyadav40777@gmail.com"
                  aria-label="Email"
                  className={socialLinkClass}
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>

            {/* Availability Note */}
            <div className="mt-auto pt-12">
              <div className="flex items-center gap-3 border-l-2 border-emerald-600 bg-emerald-600/5 px-4 py-4">
                <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-emerald-600" />

                <p className="text-xs leading-5 opacity-65">
                  Open to freelance projects and collaboration.
                </p>
              </div>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
