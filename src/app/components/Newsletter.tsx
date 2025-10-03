'use client';
import React, { useState } from 'react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      // Aquí podrías agregar la lógica para enviar el email a tu servicio de newsletter
    }
  };

  return (
    <section className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-light text-white mb-4">
            Newsletter
          </h2>

          {!isSubscribed ? (
            <form onSubmit={handleSubmit} className="mb-8">
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="flex-1 px-3 py-2 text-gray-900 placeholder-gray-500 focus:outline-none text-sm"
                  required
                />
                <button
                  type="submit"
                  className="bg-white text-gray-900 px-4 py-2 text-sm hover:bg-gray-100 transition-colors duration-200"
                >
                  Suscribir
                </button>
              </div>
            </form>
          ) : (
            <div className="bg-green-600 text-white p-4 rounded mb-8">
              <p className="text-sm">✓ Suscrito correctamente</p>
            </div>
          )}

          <p className="text-xs text-gray-400">
            Recibe las últimas novedades
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;