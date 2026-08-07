import hero1 from "../assets/images/hero1.jpg";
import hero2 from "../assets/images/hero2.jpg";
import hero3 from "../assets/images/hero3.jpg";

function AboutSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* Left: Circular image collage */}
        <div className="relative h-[400px] flex items-center justify-center">
          {/* Main image */}
          <img
            src={hero1}
            alt="Brothers Clothes"
            className="w-64 h-64 object-cover rounded-full shadow-lg"
          />

          {/* Top-right image */}
          <img
            src={hero2}
            alt="Premium Fabric"
            className="absolute top-0 right-10 w-36 h-36 object-cover rounded-full border-8 border-white shadow-lg"
          />

          {/* Bottom-left image */}
          <img
            src={hero3}
            alt="Clothing Fabric"
            className="absolute bottom-0 left-10 w-36 h-36 object-cover rounded-full border-8 border-white shadow-lg"
          />
        </div>

        {/* Right: Text */}
        <div>
          <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-2">
            Welcome to Brothers Clothes
          </p>

          <h2 className="text-3xl font-bold text-gray-900 leading-snug mb-4">
            Premium Quality Fabric Store in Peshawar!
          </h2>

          <p className="text-gray-500 text-sm leading-relaxed">
            Brothers Clothes is your trusted destination for premium
            unstitched fabrics in Peshawar. Located at Zangali Nehar, Kohat
            Road, we bring you a wide range of high-quality fabrics for Men,
            Women, and Kids — all at factory prices.
          </p>

          <p className="text-gray-500 text-sm leading-relaxed mt-4">
            Our mission is to give everyone the freedom to design and style
            their own clothing. From casual wear to formal attire, we have the
            perfect fabric for every occasion. Visit us in store or browse our
            collection online.
          </p>

          <a
            href="/contact"
            className="inline-block mt-6 border border-black px-6 py-2.5 text-sm font-medium hover:bg-black hover:text-white transition"
          >
            Find Us
          </a>
        </div>

      </div>
    </section>
  );
}

export default AboutSection;