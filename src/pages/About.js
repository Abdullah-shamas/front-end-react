export default function About() {
  return (
    <section className="bg-gray-100 text-black py-20 px-6 md:px-20">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">About Us</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We are Glint — a creative group of people who design influential brands
            and digital experiences.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-semibold mb-4">We help brands thrive</h3>
            <p className="text-gray-700 mb-4">
              Our work is grounded in deep strategy and exceptional creativity.
              We create experiences that connect, captivate, and inspire.
            </p>
            <p className="text-gray-700">
              Whether it’s building a brand, designing a website, or launching
              a campaign, we’re here to help you grow.
            </p>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1581093458790-823205dd637c"
              alt="Team working"
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
