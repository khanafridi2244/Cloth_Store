function Contact() {
  return (
    <div className="px-6 py-8 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Visit Us</h1>
      <p className="text-gray-700">Zangali Bazar</p>
      <p className="text-gray-700 mt-2">WhatsApp: +92 312 0077482</p>

      <div className="mt-6 aspect-video w-full">
        <iframe
          title="store-location"
          className="w-full h-full rounded-lg border"
          src="https://www.google.com/maps?q=Zangali+Nehar+Kohat+Road+Peshawar&output=embed"          
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}

export default Contact;