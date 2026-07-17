import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import businessInfo from "@/data/businessInfo";

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-purple-700">
            Contact Us
          </h1>

          <p className="text-gray-500 mt-4">
            We'd love to hear from you. Get in touch with us.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Left Side */}
          <div>

            {/* Contact Information */}
            <div className="bg-white shadow-xl rounded-3xl p-8">

              <h2 className="text-3xl font-bold mb-8">
                Contact Information
              </h2>

              <div className="space-y-6">

                {/* Address */}
                <div>
                  <h3 className="font-bold text-purple-700">
                    📍 Address
                  </h3>

                  <p className="text-gray-600">
                    {businessInfo.address}
                  </p>
                </div>

                {/* Phone */}
                <div>
                  <h3 className="font-bold text-purple-700">
                    📞 Phone
                  </h3>

                  <a
                    href={`tel:${businessInfo.phone}`}
                    className="text-gray-600 hover:text-purple-700"
                  >
                    {businessInfo.phone}
                  </a>
                </div>

                {/* Email */}
                <div>
                  <h3 className="font-bold text-purple-700">
                    ✉️ Email
                  </h3>

                  <a
                    href={`mailto:${businessInfo.email}`}
                    className="text-gray-600 hover:text-purple-700"
                  >
                    {businessInfo.email}
                  </a>
                </div>

                {/* Working Hours */}
                <div>
                  <h3 className="font-bold text-purple-700">
                    🕒 Working Hours
                  </h3>

                  <p className="text-gray-600">
                    {businessInfo.workingDays}
                  </p>

                  <p className="text-gray-600">
                    {businessInfo.workingHours}
                  </p>
                </div>

              </div>

            </div>

            {/* Google Map */}
            <div className="mt-8 bg-white shadow-xl rounded-3xl overflow-hidden">

              <iframe
                src={businessInfo.googleMaps}
                width="100%"
                height="350"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />

            </div>

          </div>

          {/* Right Side */}
          <ContactForm />

        </div>

      </section>

      <Footer />
    </>
  );
}