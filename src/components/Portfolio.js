export default function Portfolio() {
  const projects = [
    {
      title: "Creative Branding",
      image: "https://images.unsplash.com/photo-1616627981245-5bcb9f9e5d2c",
    },
    {
      title: "Website Design",
      image: "https://images.unsplash.com/photo-1504691342899-8d2d2d6d6f0b",
    },
    {
      title: "Photography",
      image: "https://images.unsplash.com/photo-1483058712412-4245e9b90334",
    },
    {
      title: "App Development",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
    },
    {
      title: "Digital Marketing",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    },
    {
      title: "Product Design",
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0",
    },
  ];

  return (
    <section id="portfolio" className="bg-white py-20 px-6 md:px-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="uppercase tracking-widest text-green-500">Our Work</p>
          <h2 className="text-4xl font-bold mb-4">Portfolio</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Take a look at some of our recent projects. Each one is crafted with creativity and dedication.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-lg shadow-lg cursor-pointer"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
              />
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <h3 className="text-white text-lg font-semibold">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
