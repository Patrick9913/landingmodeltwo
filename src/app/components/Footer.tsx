import React from 'react';

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-black to-gray-800 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full mix-blend-multiply filter blur-xl"></div>
        <div className="absolute top-20 right-20 w-24 h-24 bg-red-500 rounded-full mix-blend-multiply filter blur-xl"></div>
        <div className="absolute bottom-10 left-1/3 w-28 h-28 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 py-24 px-6 md:px-10 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16 mb-20">
            {/* Brand Section */}
            <div className="text-center lg:text-left">
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">
                <span className="block">STREET</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-blue-500">
                  COLLECTION
                </span>
              </h3>
              <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-md mx-auto lg:mx-0">
                La marca de ropa urbana que define tu estilo. Calidad premium y diseño auténtico.
              </p>
            </div>

            {/* Quick Links */}
            <div className="text-center sm:text-left">
              <h4 className="text-lg md:text-xl font-bold text-white mb-6 tracking-wide">
                ENLACES
              </h4>
              <ul className="space-y-3 md:space-y-4">
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 text-base md:text-lg">Nueva Colección</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 text-base md:text-lg">Hombres</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 text-base md:text-lg">Mujeres</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 text-base md:text-lg">Accesorios</a></li>
              </ul>
            </div>

            {/* Social & Contact */}
            <div className="text-center sm:text-left">
              <h4 className="text-lg md:text-xl font-bold text-white mb-6 tracking-wide">
                CONECTA
              </h4>
              <div className="flex justify-center sm:justify-start gap-6 mb-6">
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">
                  <span className="sr-only">Instagram</span>
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323c-.875.807-2.026 1.297-3.323 1.297z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">
                  <span className="sr-only">Facebook</span>
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">
                  <span className="sr-only">Twitter</span>
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
              </div>
              <p className="text-gray-300 text-base md:text-lg">
                info@streetcollection.com
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent mb-10"></div>

          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-8 flex-wrap">
            <p className="text-gray-400 text-sm md:text-base lg:text-lg text-center md:text-left">
              © 2024 Street Collection. Todos los derechos reservados.
            </p>
            <div className="flex flex-wrap justify-center gap-6 md:gap-8">
              <a href="#" className="text-gray-400 hover:text-white text-sm md:text-base lg:text-lg transition-colors duration-300">
                Privacidad
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm md:text-base lg:text-lg transition-colors duration-300">
                Términos
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm md:text-base lg:text-lg transition-colors duration-300">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
