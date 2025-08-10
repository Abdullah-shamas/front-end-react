export default function Services() {
  const services = [
    {
      title: "Brand Identity",
      description:
        "We create strong, memorable brand identities that connect with audiences and stand the test of time.",
    },
    {
      title: "Web Design",
      description:
        "Modern, responsive, and user-friendly website designs that engage visitors and drive conversions.",
    },
    {
      title: "Graphic Design",
      description:
        "Beautiful and effective graphic designs to enhance your marketing and branding strategies.",
    },
    {
      title: "Digital Marketing",
      description:
        "Strategic campaigns across social media, search, and other platforms to grow your reach.",
    },
  ];

  return (
    <section id="services" className="bg-white py-20 px-6 md:px-20">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6">Our Services</h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          We offer a wide range of services to help your business grow and succeed
          in the digital world.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gray-100 p-6 rounded-lg shadow-md hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
              <p className="text-gray-700">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
