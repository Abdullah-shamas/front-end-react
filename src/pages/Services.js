export default function Services() {
  const services = [
    {
      title: "Brand Identity",
      description:
        "We help create a unique brand identity that communicates your message and connects with your audience.",
      icon: "🎯",
    },
    {
      title: "Web Design",
      description:
        "Our designs are visually stunning and user-friendly, providing an exceptional user experience.",
      icon: "💻",
    },
    {
      title: "Digital Marketing",
      description:
        "We craft marketing strategies that amplify your brand’s reach and engagement online.",
      icon: "📈",
    },
    {
      title: "Photography",
      description:
        "High-quality, professional photography to visually capture the essence of your brand.",
      icon: "📷",
    },
  ];

  return (
    <section className="bg-white text-black py-20 px-6 md:px-20">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">Our Services</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          We offer a wide range of creative services to help your brand grow and succeed.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-gray-50 p-6 rounded-lg shadow hover:shadow-lg transition"
          >
            <div className="text-5xl mb-4">{service.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
            <p className="text-gray-600">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
