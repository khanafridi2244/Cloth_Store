import React from "react";
import { Link } from "react-router-dom";
import { Award, Scissors, Sparkles, ArrowRight } from "lucide-react";

export const About: React.FC = () => {
  return (
    <div className="bg-[#FAF7F2]">
      {/* Hero */}
      <section className="bg-[#2C1E16] text-[#FAF7F2] py-20 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <p className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
            Our Heritage Since 1988
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold">
            Crafted On Pakistani Looms, Tailored To Your Measure
          </h1>
          <p className="text-base text-[#D6C8B8] leading-relaxed">
            Founded in Karachi&apos;s historic Tariq Road textile district, Zari &amp; Loom Textile
            House bridges three generations of weaving expertise with modern online convenience.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-2 gap-12 items-center">
        <div className="rounded-2xl overflow-hidden border border-[#E6DDD0] bg-white">
          <img
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=80"
            alt="Pakistani textile loom craftsmanship"
            className="w-full h-[420px] object-cover"
          />
        </div>
        <div className="space-y-5">
          <h2 className="font-serif-display text-3xl font-semibold text-[#2C1E16]">
            Honest Thread Counts &amp; Exact Meterage
          </h2>
          <p className="text-sm sm:text-base text-[#6E5D53] leading-relaxed">
            Whether you are commissioning an executive Giza cotton shalwar kameez, choosing 90x88
            summer lawn for daily wear, or selecting heirloom Banarsi silk for a wedding trousseau,
            we believe fabric should be bought with complete transparency.
          </p>
          <p className="text-sm sm:text-base text-[#6E5D53] leading-relaxed">
            Every fabric in our catalog lists exact composition, fabric width, seasonal suitability,
            and transparent PKR per-meter pricing—cut fresh from the thaan to your order.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 pt-4">
            {[
              { icon: Award, label: "35+ Years", sub: "Textile Heritage" },
              { icon: Scissors, label: "100% Custom", sub: "Cut Per Meter" },
              { icon: Sparkles, label: "120+ Cities", sub: "COD Delivery" },
            ].map((stat) => (
              <div key={stat.label} className="bg-white p-4 rounded-xl border border-[#E6DDD0]">
                <stat.icon className="w-5 h-5 text-[#B8860B] mb-2" />
                <p className="font-serif-display text-lg font-bold text-[#2C1E16]">{stat.label}</p>
                <p className="text-xs text-[#6E5D53]">{stat.sub}</p>
              </div>
            ))}
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2C1E16] text-white text-sm font-semibold hover:bg-[#4A3528] transition-colors mt-2"
          >
            Explore Our Collections <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
