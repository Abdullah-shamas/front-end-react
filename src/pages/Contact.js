export default function Contact() {
  return (
    <section className="bg-black text-white py-20 px-6 md:px-20">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold mb-4 text-green-400">Get In Touch</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Have a project in mind or just want to say hello? Fill out the form below
          and we’ll get back to you soon.
        </p>
      </div>

      <div className="max-w-4xl mx-auto bg-gray-900 p-8 rounded-lg shadow-lg">
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Name</label>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:border-green-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:border-green-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Message</label>
            <textarea
              placeholder="Your Message"
              rows="5"
              className="w-full px-4 py-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:border-green-400"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-green-400 text-black font-semibold py-3 rounded hover:bg-green-500 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
