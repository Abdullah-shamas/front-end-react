export default function Portfolio() {
  const projects = [
    {
      title: "Creative Website",
      image: "https://tse2.mm.bing.net/th/id/OIP.vKDYBLlFrEdgWi25tJ-qdgHaEK?pid=Api&P=0&h=220",
    },
    {
      title: "Brand Campaign",
      image: "https://tse1.mm.bing.net/th/id/OIP.Q0nVWODGX4g3A00XxLPE6wHaF4?pid=Api&P=0&h=220",
    },
    {
      title: "Photography Project",
      image: "https://www.shutterfly.com/ideas/wp-content/uploads/2017/12/photo-project-ideas_self-portrait.jpg",
    },
    {
      title: "App Design",
      image: "https://tse2.mm.bing.net/th/id/OIP.O2BJ4m_f2Za6iavW6zTP6QHaFj?pid=Api&P=0&h=220",
    },
    {
      title: "E-Commerce Platform",
      image: "https://m.media-amazon.com/images/G/31/amazonservices/Blog/eCommerce_Platform.png",
    },
    {
      title: "Video Production",
      image: "https://tse3.mm.bing.net/th/id/OIP.1NSlVeQyR4UjGGCqw9oKdAHaDt?pid=Api&P=0&h=220",
    },
  ];

  return (
    <section className="bg-gray-100 text-black py-20 px-6 md:px-20">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">Our Portfolio</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Take a look at some of our latest creative projects that helped our clients stand out.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <div key={index} className="relative group">
            <img
              src={project.image}
              alt={project.title}
              className="rounded-lg shadow-lg transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
              <h3 className="text-white text-xl font-semibold">{project.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
