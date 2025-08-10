export default function Home() {
  return (
    <section
      id="hero"
      className="h-screen bg-black text-white flex items-center justify-center text-center px-4"
    >
      <div>
        <p className="uppercase tracking-widest text-green-400">
          Welcome to Glint
        </p>
        <h1 className="text-5xl md:text-7xl font-bold my-4">
          We Are Creative Agency
        </h1>
        <p className="max-w-2xl mx-auto text-gray-400">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla accumsan,
          metus ultrices eleifend gravida, nulla nunc varius lectus, nec rutrum
          justo nibh eu lectus.
        </p>
      </div>
    </section>
  );
}
