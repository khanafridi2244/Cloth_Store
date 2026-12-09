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
    <footer className="bg-[#2C1E16] text-[#EFE9DF] border-t border-[#4A3528]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#FAF7F2] text-[#2C1E16] flex items-center justify-center font-serif-display text-lg font-bold">
                ZL
              </div>
              <div>
                <h3 className="font-serif-display text-xl font-semibold text-white">
                  Zari &amp; Loom
                </h3>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37]">
                  Pakistani Textile House
                </p>
              </div>
            </div>
            <p className="text-sm text-[#D6C8B8] leading-relaxed">
              Curating authentic Pakistani cottons, summer lawns, hand-loomed khaddar, and heirloom
              Banarsi silks—cut to your exact meterage with nationwide Cash on Delivery.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full bg-[#3D2B1F] hover:bg-[#B8860B] text-white transition-colors"
                aria-label="Instagram"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full bg-[#3D2B1F] hover:bg-[#B8860B] text-white transition-colors"
                aria-label="Facebook"
              >
                <Share2 className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full bg-[#3D2B1F] hover:bg-[#B8860B] text-white transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Fabric Categories */}
          <div>
            <h4 className="font-serif-display text-base font-semibold text-white mb-4">
              Fabric Collections
            </h4>
            <ul className="space-y-2.5 text-sm text-[#D6C8B8]">
              <li><Link to="/category/cotton-fabrics" className="hover:text-[#D4AF37] transition-colors">Cotton Fabrics</Link></li>
              <li><Link to="/category/lawn-fabrics" className="hover:text-[#D4AF37] transition-colors">Lawn Fabrics</Link></li>
              <li><Link to="/category/silk-fabrics" className="hover:text-[#D4AF37] transition-colors">Silk &amp; Banarsi</Link></li>
              <li><Link to="/category/chiffon-fabrics" className="hover:text-[#D4AF37] transition-colors">Chiffon Fabrics</Link></li>
              <li><Link to="/category/khaddar-winter-fabrics" className="hover:text-[#D4AF37] transition-colors">Khaddar &amp; Winter</Link></li>
              <li><Link to="/category/other-fabrics" className="hover:text-[#D4AF37] transition-colors">Velvet, Organza &amp; Linen</Link></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="font-serif-display text-base font-semibold text-white mb-4">
              Customer Care
            </h4>
            <ul className="space-y-2.5 text-sm text-[#D6C8B8]">
              <li><Link to="/shop" className="hover:text-[#D4AF37] transition-colors">Browse All Fabrics</Link></li>
              <li><Link to="/track-order" className="hover:text-[#D4AF37] transition-colors">Track Your Order</Link></li>
              <li><Link to="/account" className="hover:text-[#D4AF37] transition-colors">My Account &amp; Orders</Link></li>
              <li><Link to="/about" className="hover:text-[#D4AF37] transition-colors">Our Heritage &amp; Craft</Link></li>
              <li><Link to="/contact" className="hover:text-[#D4AF37] transition-colors">Contact &amp; Wholesale</Link></li>
              <li><Link to="/admin/login" className="hover:text-[#D4AF37] transition-colors">Admin Portal</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif-display text-base font-semibold text-white mb-4">
              Visit Our Showroom
            </h4>
            <ul className="space-y-3 text-sm text-[#D6C8B8]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                <span>{contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{contact.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>WhatsApp: {contact.whatsapp}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{contact.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#4A3528] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B9A896]">
          <p>&copy; {new Date().getFullYear()} Zari &amp; Loom Textile House. All rights reserved.</p>
          <p>Prices listed in Pakistani Rupees (PKR) per meter. Cash on Delivery Nationwide.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
