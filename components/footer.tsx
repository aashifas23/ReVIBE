export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10">

      <div className="text-center px-6">

        <h2 className="text-3xl font-bold text-green-400">
          🌱 ReVIBE
        </h2>


        <p className="mt-3 text-gray-300">
          Transform waste into value through creativity and technology.
        </p>


        <div className="flex justify-center gap-8 mt-6 flex-wrap">

          <a 
            href="#" 
            className="hover:text-green-400 transition"
          >
            Home
          </a>


          <a 
            href="#how" 
            className="hover:text-green-400 transition"
          >
            How It Works
          </a>

          <a 
            href="#features" 
            className="hover:text-green-400 transition"
          >
            Features
          </a>


          <a 
            href="#contact" 
            className="hover:text-green-400 transition"
          >
            Contact
          </a>

        </div>


        <div className="mt-8 border-t border-gray-700 pt-5">

          <p className="text-gray-400 text-sm">
            © 2026 ReVIBE. Building a sustainable future.
          </p>

        </div>


      </div>

    </footer>
  );
}