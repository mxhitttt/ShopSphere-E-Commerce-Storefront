
import { useState, type ChangeEvent, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageSquare,
  Send,
} from "lucide-react";
import { Link } from "react-router-dom";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const CONTACT_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE_ID;
const AUTOREPLY_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

type FormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const initialForm: FormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function Contact() {
  const [formData, setFormData] = useState<FormData>(initialForm);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"success" | "partial" | "error" | null>(
    null
  );

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus(null);

    if (
      !SERVICE_ID ||
      !CONTACT_TEMPLATE_ID ||
      !AUTOREPLY_TEMPLATE_ID ||
      !PUBLIC_KEY
    ) {
      setStatus("error");
      return;
    }

    setLoading(true);

    const templateParams = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    };

    try {
      await emailjs.send(SERVICE_ID, CONTACT_TEMPLATE_ID, templateParams, {
        publicKey: PUBLIC_KEY,
      });

      try {
        await emailjs.send(SERVICE_ID, AUTOREPLY_TEMPLATE_ID, templateParams, {
          publicKey: PUBLIC_KEY,
        });

        setStatus("success");
        setFormData(initialForm);
      } catch (error) {
        console.error("ShopSphere auto-reply error:", error);
        setStatus("partial");
        setFormData(initialForm);
      }
    } catch (error) {
      console.error("ShopSphere contact email error:", error);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="w-full bg-white px-[5px] py-12 text-[#16264C] sm:py-16">
      <div className="w-full">
        <section className="relative mb-10 overflow-hidden border-b border-[#E9D6B1] pb-9 sm:mb-12 sm:pb-11">
          <div className="absolute right-0 top-0 hidden h-28 w-28 rounded-full border-[18px] border-[#E9D6B1]/30 sm:block" />

          <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-[#16264C]">
            We're Here to Help
          </p>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Let's start a
            text-[#16264C]<span className="text-[#16264C]"> conversation.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#16264C]/70 sm:text-base">
            Questions about your shopping experience? Need assistance with an
            order? Send us a message. We'd love to hear from you.
          </p>
        </section>

        <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.5fr] lg:gap-12">
          <aside className="flex flex-col">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                Get in Touch
              </h2>

              <p className="mt-3 max-w-md text-sm leading-7 text-[#16264C]/65">
                Your experience matters to us. Reach out with your questions,
                suggestions, or feedback.
              </p>
            </div>

            <div className="mt-7 space-y-3">
              <a
                href="mailto:mxhitttt.09@gmail.com"
                className="group flex items-center gap-4 border border-[#E9D6B1] p-4 transition-all duration-200 hover:border-[#F58A1F] hover:bg-[#E9D6B1]/15"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#16264C] text-white transition-colors group-hover:bg-[#F58A1F]">
                  <Mail size={21} />
                </span>

                <span className="min-w-0">
                  <span className="block text-sm font-bold">Email Support</span>
                  <span className="mt-1 block break-all text-sm text-[#16264C]/65">
                    mxhitttt.09@gmail.com
                  </span>
                </span>
              </a>

              <div className="flex items-center gap-4 border border-[#E9D6B1] p-4 transition-colors hover:border-[#F58A1F]">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#16264C] text-white">
                  <MapPin size={21} />
                </span>

                <span>
                  <span className="block text-sm font-bold">Our Location</span>
                  <span className="mt-1 block text-sm text-[#16264C]/65">
                    New Delhi, India
                  </span>
                </span>
              </div>

              <div className="flex items-center gap-4 border border-[#E9D6B1] p-4 transition-colors hover:border-[#F58A1F]">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#16264C] text-white">
                  <MessageSquare size={21} />
                </span>

                <span>
                  <span className="block text-sm font-bold">
                    Customer Support
                  </span>
                  <span className="mt-1 block text-sm text-[#16264C]/65">
                    Send your enquiry anytime.
                  </span>
                </span>
              </div>
            </div>

            <div className="mt-7 border-l-[3px] border-[#F58A1F] bg-[#E9D6B1]/20 p-5">
              <h3 className="font-bold">Every message matters.</h3>
              <p className="mt-2 text-sm leading-6 text-[#16264C]/70">
                We appreciate your interest in ShopSphere. Share your thoughts
                and help us make your experience better.
              </p>
            </div>
          </aside>

          <section className="w-full border border-[#E9D6B1] bg-white p-[21px] sm:p-[33px]">
            <div className="mb-8 flex items-start justify-between gap-4">
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#16264C]">
                  Contact Form
                </p>

                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Send us a message
                </h2>

                <p className="mt-2 text-sm leading-6 text-[#16264C]">
                  Fill in the details and we'll get back to you.
                </p>
              </div>

              <div className="hidden h-12 w-12 shrink-0 items-center justify-center bg-[#E9D6B1]/35 text-[#16264C] sm:flex">
                <Send size={22} />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Full Name text-[#16264C]<span className="text-[#16264C]">*</span>
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    autoComplete="name"
                    maxLength={100}
                    required
                    className="w-full border border-[#E9D6B1] bg-[#FFFEFC] px-4 py-3.5 text-sm text-[#16264C] outline-none transition-all placeholder:text-[#16264C]/40 hover:border-[#16264C]/40 focus:border-[#F58A1F] focus:ring-2 focus:ring-[#F58A1F]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Email Address text-[#16264C]<span className="text-[#16264C]">*</span>
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your email address"
                    autoComplete="email"
                    maxLength={254}
                    required
                    className="w-full border border-[#E9D6B1] bg-[#FFFEFC] px-4 py-3.5 text-sm text-[#16264C] outline-none transition-all placeholder:text-[#16264C]/40 hover:border-[#16264C]/40 focus:border-[#F58A1F] focus:ring-2 focus:ring-[#F58A1F]/10"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-semibold"
                >
                  Subject text-[#16264C]<span className="text-[#16264C]">*</span>
                </label>

                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  maxLength={150}
                  required
                  className="w-full border border-[#E9D6B1] bg-[#FFFEFC] px-4 py-3.5 text-sm text-[#16264C] outline-none transition-all placeholder:text-[#16264C]/40 hover:border-[#16264C]/40 focus:border-[#F58A1F] focus:ring-2 focus:ring-[#F58A1F]/10"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold"
                  >
                    Your Message text-[#16264C]<span className="text-[#16264C]">*</span>
                  </label>

                  <span className="text-xs text-[#16264C]/45">
                    {formData.message.length}/3000
                  </span>
                </div>

                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can assist you..."
                  rows={7}
                  maxLength={3000}
                  required
                  className="w-full resize-y border border-[#E9D6B1] bg-[#FFFEFC] px-4 py-3.5 text-sm leading-7 text-[#16264C] outline-none transition-all placeholder:text-[#16264C]/40 hover:border-[#16264C]/40 focus:border-[#F58A1F] focus:ring-2 focus:ring-[#F58A1F]/10"
                />
              </div>

              {status === "success" && (
                <div
                  role="status"
                  className="flex items-start gap-3 border border-green-200 bg-green-50 p-4 text-sm text-green-800"
                >
                  <CheckCircle2 size={20} className="shrink-0" />
                  <p>
                    Your message has been sent successfully. A confirmation
                    email has also been sent to your inbox.
                  </p>
                </div>
              )}

              {status === "partial" && (
                <div
                  role="status"
                  className="border border-[#E9D6B1] bg-[#E9D6B1]/20 p-4 text-sm text-[#16264C]"
                >
                  Your message has reached us, but the automatic confirmation
                  email could not be sent.
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                  We couldn't send your message. Please check your
                  configuration and try again.
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-3 bg-[#F58A1F] px-7 py-4 text-sm font-bold text-white transition-colors duration-200 hover:bg-[#16264C] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {loading ? "Sending Message..." : "Send Message"}
                {!loading && (
                  <Send
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                )}
              </button>
            </form>
          </section>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E9D6B1] pt-7 sm:flex-row sm:items-center">
          <p className="text-sm text-[#16264C]/65">
            Ready to explore ShopSphere?
          </p>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#16264C] transition-colors hover:text-[#16264C]"
          >
            Explore Shop
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </main>
  );
}

export default Contact;
