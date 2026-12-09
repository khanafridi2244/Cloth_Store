import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle, Globe, Share2 } from "lucide-react";
import api from "../api/client";
import type { ContactInfo } from "../types";

export const Footer: React.FC = () => {
  const [contact, setContact] = useState<ContactInfo>({
    address: "Plot 14-B, Tariq Road Cloth Market, PECHS Block 2, Karachi, Pakistan",
    phone: "+92 21 3453 8890",
    whatsapp: "+92 300 824 5590",
    email: "care@zariandloom.pk",
    hours: "Mon – Sat: 10:00 AM – 9:30 PM",
    googleMapsEmbedUrl: "",
  });

  useEffect(() => {
    api
      .get("/site")
      .then((res) => {
        if (res.data?.contactInfo) setContact(res.data.contactInfo);
      })
      .catch(() => {});
  }, []);

  return (
    <footer className="bg-[#F2ECE1] text-[#382920] border-t border-[#E5DAC9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Editorial Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-[#FFFFFF] border border-[#C9A45C] flex items-center justify-center font-serif-display text-lg font-bold text-[#382920]">
                Z&amp;L
              </div>
              <div>
                <h3 className="font-serif-display text-2xl font-semibold text-[#382920]">
                  Zari &amp; Loom
                </h3>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#B58938] font-semibold">
                  Heritage Textile Atelier
                </p>
              </div>
            </div>
            <p className="text-sm text-[#5C493C] leading-relaxed">
              Three generations of Pakistani weaving expertise—offering mercerized cottons, summer
              lawns, pure mulberry silks, hand-spun khaddar, and heirloom Banarsi brocades cut to
              your exact meterage.
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-white border border-[#E5DAC9] hover:border-[#B58938] text-[#382920] transition-colors"
                aria-label="Instagram"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-white border border-[#E5DAC9] hover:border-[#B58938] text-[#382920] transition-colors"
                aria-label="Facebook"
              >
                <Share2 className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-white border border-[#E5DAC9] hover:border-[#B58938] text-[#382920] transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Fabric Weaves */}
          <div className="lg:col-span-3">
            <h4 className="font-serif-display text-lg font-semibold text-[#382920] mb-4">
              Fabric Chapters
            </h4>
            <ul className="space-y-2.5 text-sm text-[#5C493C]">
              <li><Link to="/category/cotton-fabrics" className="hover:text-[#B58938] transition-colors">Cotton &amp; Giza Weaves</Link></li>
              <li><Link to="/category/lawn-fabrics" className="hover:text-[#B58938] transition-colors">Summer &amp; Embroidered Lawn</Link></li>
              <li><Link to="/category/silk-fabrics" className="hover:text-[#B58938] transition-colors">Pure &amp; Banarsi Silk</Link></li>
              <li><Link to="/category/chiffon-fabrics" className="hover:text-[#B58938] transition-colors">Crinkle &amp; Pure Chiffon</Link></li>
              <li><Link to="/category/khaddar-winter-fabrics" className="hover:text-[#B58938] transition-colors">Khaddar &amp; Winter Marina</Link></li>
              <li><Link to="/category/other-fabrics" className="hover:text-[#B58938] transition-colors">Velvet, Linen, Organza &amp; Denim</Link></li>
            </ul>
          </div>

          {/* Client Services */}
          <div className="lg:col-span-2">
            <h4 className="font-serif-display text-lg font-semibold text-[#382920] mb-4">
              Client Care
            </h4>
            <ul className="space-y-2.5 text-sm text-[#5C493C]">
              <li><Link to="/shop" className="hover:text-[#B58938] transition-colors">All Fabrics</Link></li>
              <li><Link to="/track-order" className="hover:text-[#B58938] transition-colors">Track Parcel</Link></li>
              <li><Link to="/account" className="hover:text-[#B58938] transition-colors">My Account</Link></li>
              <li><Link to="/about" className="hover:text-[#B58938] transition-colors">Our Heritage</Link></li>
              <li><Link to="/contact" className="hover:text-[#B58938] transition-colors">Showroom &amp; Inquiries</Link></li>
              <li><Link to="/admin/login" className="hover:text-[#B58938] transition-colors">Admin Portal</Link></li>
            </ul>
          </div>

          {/* Showroom */}
          <div className="lg:col-span-3">
            <h4 className="font-serif-display text-lg font-semibold text-[#382920] mb-4">
              Karachi Atelier
            </h4>
            <ul className="space-y-3 text-sm text-[#5C493C]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B58938] shrink-0 mt-1" />
                <span>{contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B58938] shrink-0" />
                <span>{contact.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#B58938] shrink-0" />
                <span>WhatsApp: {contact.whatsapp}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B58938] shrink-0" />
                <span>{contact.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#DFD2BE] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7D6A5B]">
          <p>&copy; {new Date().getFullYear()} Zari &amp; Loom Textile House. All rights reserved.</p>
          <p>All prices in Pakistani Rupees (PKR) per meter &bull; Cash on Delivery Nationwide.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
