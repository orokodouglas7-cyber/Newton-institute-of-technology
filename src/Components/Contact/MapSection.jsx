const MapSection = () => {
  return (
    <section className="map-section py-10 px-4 bg-[#F8F9FA]">
      <div className="container max-w-6xl mx-auto">
        <div className="section-title text-center mb-12">
          <h2 className="text-3xl font-bold text-[#001f3f] mb-4">Our Location</h2>
          <p className="text-[#64748b] max-w-2xl mx-auto">
            Find us easily with the map below. We're conveniently located in Migori with good transport links.
          </p>
        </div>
        <div className="map-container rounded-lg overflow-hidden shadow-sm border border-[#E9ECEF]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.808156227069!2d36.82121431475392!3d-1.292385835980273!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f10d664f5b3c3%3A0x1e3b9b7a1a0b0b0b!2sNewton%20Institute%20of%20Technology!5e0!3m2!1sen!2ske!4v1620000000000!5m2!1sen!2ske"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Newton Institute of Technology Location"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default MapSection;