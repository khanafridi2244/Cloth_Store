import brand1 from "../assets/images/brand1.png";
import brand2 from "../assets/images/brand2.png";
import brand3 from "../assets/images/brand3.png";
import brand4 from "../assets/images/brand4.png";
import brand5 from "../assets/images/brand5.png";
import brand6 from "../assets/images/brand6.png";

const brands = [brand1, brand2, brand3, brand4, brand5, brand6];

function BrandsSection() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Title with lines */}
      <div className="flex items-center gap-4 mb-10">
        <div className="flex-1 border-t border-gray-300"></div>
        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-800 whitespace-nowrap">
          Brands We Carry
        </h2>
        <div className="flex-1 border-t border-gray-300"></div>
      </div>

      {/* Logos row */}
      <div className="flex flex-wrap justify-center items-center gap-10">
        {brands.map((logo, i) => (
          <img
            key={i}
            src={logo}
            alt={"brand " + (i + 1)}
            className="h-16 object-contain grayscale hover:grayscale-0 transition duration-300"
          />
        ))}
      </div>
    </div>
  );
}

export default BrandsSection;