import React from "react";
import { Link } from "react-router-dom";
import { Award, Scissors, Sparkles, ArrowRight } from "lucide-react";

export const About: React.FC = () => {
  return (
    <div className="atelier-surface">
      {/* Light Editorial Hero */}
      <section className="bg-[#F6F1E7] border-b border-[#E5DAC9] py-20 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#B58938] font-semibold">
            Our Heritage Since 1988
          </p>
          <h1 className="font-serif-display text-4xl sm:text-6xl font-semibold text-[#382920]">
            Crafted On Pakistani Looms,{" "}
            <span className="italic font-normal text-[#B58938]">Tailored To Your Measure</span>
          </h1>
          <p className="text-base sm:text-lg text-[#5C493C] leading-relaxed">
            Founded in Karachi&apos;s historic Tariq Road textile district, Zari &amp; Loom Textile
            House bridges three generations of weaving expertise with modern online convenience.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-2 gap-12 items-center">
        <div className="rounded-3xl overflow-hidden border border-[#E5DAC9] bg-white p-3">
          <img
            src="/images/fabrics/lawn-printed.jpg"
            alt="Pakistani textile loom craftsmanship"
            className="w-full h-[420px] object-cover rounded-2xl"
          />
        </div>
        <div className="space-y-5">
          <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#382920]">
            Honest Thread Counts &amp; Exact Meterage
          </h2>
          <p className="text-sm sm:text-base text-[#5C493C] leading-relaxed">
            Whether you are commissioning an executive Giza cotton shalwar kameez, choosing 90x88
            summer lawn for daily wear, or selecting heirloom Banarsi silk for a wedding trousseau,
            we believe fabric should be bought with complete transparency.
          </p>
          <p className="text-sm sm:text-base text-[#5C493C] leading-relaxed">
            Every fabric in our catalog lists exact composition, fabric width, seasonal suitability,
            and transparent PKR per-meter pricing—cut fresh from the thaan to your order.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 pt-4">
            {[
              { icon: Award, label: "35+ Years", sub: "Textile Heritage" },
              { icon: Scissors, label: "100% Custom", sub: "Cut Per Meter" },
              { icon: Sparkles, label: "120+ Cities", sub: "COD Delivery" },
            ].map((stat) => (
              <div key={stat.label} className="bg-white p-4 rounded-2xl border border-[#E5DAC9]">
                <stat.icon className="w-5 h-5 text-[#B58938] mb-2" />
                <p className="font-serif-display text-xl font-bold text-[#382920]">{stat.label}</p>
                <p className="text-xs text-[#7D6A5B]">{stat.sub}</p>
              </div>
            ))}
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#382920] text-[#FBF9F5] text-sm font-semibold hover:bg-[#5C493C] transition-colors mt-2"
          >
            Explore Our Collections <ArrowRight className="w-4 h-4 text-[#C9A45C]" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
