"use client";
import { useState } from "react";
import {
  Send,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const programs = [
  "MBA",
  "BBA",
  "B.Tech",
  "MCA",
  "BCA",
  "B.Com",
  "M.Com",
  "Ph.D",
  "Certificate Course",
  "Other",
];

export default function CTA() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    program: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="cta"
      className="section-padding bg-white relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-brand-50/60 via-white to-navy-50/40" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-brand-200/0 via-brand-200/50 to-brand-200/0" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 reveal">
          <span className="section-label">Get In Touch</span>
          <h2 className="mt-4 text-4xl lg:text-5xl font-bold font-display text-navy-900">
            Start Your <span className="gradient-text">Journey Today</span>
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            Applications for 2025–26 are open. Fill in your details and our
            admissions team will reach out within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <div className="reveal-left bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-100/80 p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-5 animate-fade-in">
                  <CheckCircle2 size={40} className="text-green-500" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2 font-display">
                  Thank You!
                </h3>
                <p className="text-gray-500">
                  Our admissions team will contact you within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: "",
                      email: "",
                      phone: "",
                      program: "",
                      message: "",
                    });
                  }}
                  className="mt-6 btn-outline text-sm"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-xl font-bold text-gray-900 mb-6 font-display">
                  Admission Enquiry
                </h3>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                      Phone *
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    Program of Interest
                  </label>
                  <select
                    value={form.program}
                    onChange={(e) =>
                      setForm({ ...form, program: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition-all bg-white"
                  >
                    <option value="">Select a program…</option>
                    {programs.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Any specific questions or requirements…"
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full justify-center py-3.5 text-base"
                >
                  Send Enquiry <Send size={16} />
                </button>
                <p className="text-center text-xs text-gray-400">
                  We reply within 24 hours · Your data is secure
                </p>
              </form>
            )}
          </div>

          {/* Info side */}
          <div className="reveal-right space-y-8">
            {/* Contact info */}
            <div className="space-y-5">
              {[
                {
                  icon: Phone,
                  label: "Phone",
                  value: "+91 79 6620 2030",
                  sub: "Mon–Sat, 9am–6pm IST",
                },
                {
                  icon: Mail,
                  label: "Email",
                  value: "admissions@jguni.in",
                  sub: "We reply within 24 hours",
                },
                {
                  icon: MapPin,
                  label: "Address",
                  value: "Ahmedabad, Gujarat",
                  sub: "Near ISKCON Cross Road, SG Highway",
                },
              ].map(({ icon: Icon, label, value, sub }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-brand-50 border border-brand-100 flex items-center justify-center flex-shrink-0">
                    <Icon size={20} className="text-brand-600" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-0.5">
                      {label}
                    </p>
                    <p className="font-semibold text-gray-900">{value}</p>
                    <p className="text-gray-400 text-sm">{sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Why apply now */}
            <div className="bg-gradient-to-br from-navy-900 to-navy-950 rounded-3xl p-7 relative overflow-hidden">
              <div className="absolute inset-0 hero-pattern opacity-20 rounded-3xl" />
              <div className="relative">
                <p className="text-brand-400 text-xs font-bold uppercase tracking-widest mb-3">
                  Why Apply Now?
                </p>
                <ul className="space-y-3">
                  {[
                    "Early admission scholarship available",
                    "Limited seats per batch",
                    "Free campus tour on application",
                    "Dedicated counsellor assigned",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <ArrowRight
                        size={14}
                        className="text-brand-400 flex-shrink-0"
                      />
                      <span className="text-gray-300 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Map embed placeholder */}
            <div className="rounded-2xl overflow-hidden border border-gray-100 h-48 bg-gradient-to-br from-blue-50 to-gray-100 flex items-center justify-center">
              <div className="text-center text-gray-400">
                <MapPin size={32} className="mx-auto mb-2 text-brand-400" />
                <p className="text-sm font-medium text-gray-600">
                  Ahmedabad, Gujrat
                </p>
                <p className="text-xs text-gray-400">Near SG Highway</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
