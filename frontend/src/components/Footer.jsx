import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="border-t bg-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-bold text-lg mb-3">Brothers Clothes</h3>
          <p className="text-sm text-gray-500 leading-relaxed">
            Premium quality unstitched fabric store located in Zangali Nehar, Kohat Road, Peshawar.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3 uppercase text-sm tracking-wide">Useful Links</h4>
          <ul className="text-sm text-gray-500 space-y-2">
            <li><Link to="/" className="hover:text-black">Home</Link></li>
            <li><Link to="/catalog" className="hover:text-black">All Products</Link></li>
            <li><Link to="/contact" className="hover:text-black">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3 uppercase text-sm tracking-wide">Categories</h4>
          <ul className="text-sm text-gray-500 space-y-2">
            <li><Link to="/catalog?category=Men" className="hover:text-black">Men</Link></li>
            <li><Link to="/catalog?category=Women" className="hover:text-black">Women</Link></li>
            <li><Link to="/catalog?category=Kids" className="hover:text-black">Kids</Link></li>
            <li><Link to="/catalog?newArrival=true" className="hover:text-black">New Arrivals</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3 uppercase text-sm tracking-wide">Follow Us</h4>
          <div className="flex gap-4 text-gray-500 text-xl">
            <a href="#" className="hover:text-black">f</a>
            <a href="https://wa.me/923120077482" target="_blank" rel="noreferrer" className="hover:text-black">W</a>
          </div>
          <p className="text-sm text-gray-500 mt-4">Zangali Nehar, Kohat Road, Peshawar</p>
        </div>
      </div>
      <div className="border-t text-center text-xs text-gray-400 py-4">
        © {new Date().getFullYear()} Brothers Clothes. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;