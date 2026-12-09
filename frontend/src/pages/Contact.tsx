import React, { useEffect, useState } from "react";
import { MapPin, Phone, Mail, MessageCircle, Clock, CheckCircle2 } from "lucide-react";
import api from "../api/client";
import type { ContactInfo } from "../types";

export const Contact: React.FC = () => {
  const [contact, setContact] = useState<ContactInfo>({
    address: "Plot 14-B, Tariq Road Cloth Market, PECHS Block 2, Karachi, Pakistan",
    phone: "+92 21 3453 8890",
    whatsapp: "+92 300 824 5590",
    email: "care@brotherfabrics.pk",
    hours: "Mon – Sat: 10:00 AM – 9:30 PM | Sun: 2:00 PM – 8:00 PM",
    googleMapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.634!2d67.0583!3d24.8732!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e9f!2sTariq%20Road%20Karachi!5e0!3m2!1sen!2spk!4v1700000000000",
  });

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Fabric Inquiry",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  useEffect(() => {
    api
      .get("/site")
      .then((res) => {
        if (res.data?.contactInfo) setContact(res.data.contactInfo);
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setStatusMsg("");
    try {
      const { data } = await api.post("/site/contact", form);
      setStatusMsg(data.message);
      setForm({ name: "", email: "", phone: "", subject: "Fabric Inquiry", message: "" });
    } catch {
      setStatusMsg("Could not send your message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-[#FAF7F2] py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs uppercase tracking-[0.22em] text-[#B8860B] font-semibold">
            Get In Touch
          </p>
          <h1 className="font-serif-display text-4xl font-semibold text-[#2C1E16]">
            Contact Our Textile Consultants
          </h1>
          <p className="text-sm text-[#6E5D53]">
            Have questions about bulk thaan orders, bridal fabric matching, or custom meterage?
            Reach out to our Karachi showroom.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-2xl border border-[#E6DDD0] p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#B8860B] shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-sm text-[#2C1E16]">Showroom Address</h3>
                  <p className="text-sm text-[#6E5D53] mt-0.5">{contact.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#B8860B] shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-sm text-[#2C1E16]">Phone</h3>
                  <p className="text-sm text-[#6E5D53] mt-0.5">{contact.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MessageCircle className="w-5 h-5 text-[#B8860B] shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-sm text-[#2C1E16]">WhatsApp Fabric Desk</h3>
                  <a
                    href={`https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-[#B8860B] hover:underline font-medium mt-0.5 inline-block"
                  >
                    {contact.whatsapp} (Chat on WhatsApp)
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#B8860B] shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-sm text-[#2C1E16]">Email</h3>
                  <p className="text-sm text-[#6E5D53] mt-0.5">{contact.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#B8860B] shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-sm text-[#2C1E16]">Showroom Hours</h3>
                  <p className="text-sm text-[#6E5D53] mt-0.5">{contact.hours}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E6DDD0] p-6 sm:p-8">
            <h2 className="font-serif-display text-2xl font-semibold text-[#2C1E16] mb-5">
              Send Us a Message
            </h2>

            {statusMsg && (
              <div className="mb-4 p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                {statusMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Your Full Name *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="px-4 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address *"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="px-4 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="tel"
                  placeholder="Phone / WhatsApp"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="px-4 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                />
                <input
                  type="text"
                  placeholder="Subject"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="px-4 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
                />
              </div>

              <textarea
                rows={4}
                required
                placeholder="Tell us which fabrics, colors, or meterage you need..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DDD0] rounded-lg"
              />

              <button
                type="submit"
                disabled={sending}
                className="px-8 py-3 rounded-full bg-[#2C1E16] hover:bg-[#4A3528] text-white text-sm font-semibold transition-colors"
              >
                {sending ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>

        {/* Configurable Google Maps */}
        {contact.googleMapsEmbedUrl && (
          <div className="rounded-2xl overflow-hidden border border-[#E6DDD0] bg-white h-80">
            <iframe
              title="Store Location Map"
              src={contact.googleMapsEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Contact;
