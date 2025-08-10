export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 py-10 px-6 md:px-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Logo and Intro */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">GLINT</h2>
          <p>
            A creative agency that builds influential brands and digital
            experiences.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-green-400">Home</a></li>
            <li><a href="/about" className="hover:text-green-400">About</a></li>
            <li><a href="/services" className="hover:text-green-400">Services</a></li>
            <li><a href="/portfolio" className="hover:text-green-400">Portfolio</a></li>
            <li><a href="/contact" className="hover:text-green-400">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact Us</h3>
          <p>Email: info@glint.com</p>
          <p>Phone: +92 300 1234567</p>
          <p>Location: Karachi, Pakistan</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="text-center text-gray-500 text-sm mt-10 border-t border-gray-700 pt-4">
        © {new Date().getFullYear()} Glint. All rights reserved.
      </div>
    </footer>
  );
}
