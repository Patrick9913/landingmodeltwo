import React from 'react';

const Promociones = () => {
  const promociones = [
    {
      id: 1,
      titulo: "BLACK FRIDAY",
      descripcion: "Hasta 50% de descuento en toda la colección",
      descuento: "50% OFF",
      color: "from-red-600 to-red-800",
      imagen: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop"
    },
    {
      id: 2,
      titulo: "ENVÍO GRATIS",
      descripcion: "En compras superiores a 50€",
      descuento: "GRATIS",
      color: "from-blue-600 to-blue-800",
      imagen: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop"
    },
    {
      id: 3,
      titulo: "NUEVA COLECCIÓN",
      descripcion: "Primeras 100 unidades con 30% de descuento",
      descuento: "30% OFF",
      color: "from-purple-600 to-purple-800",
      imagen: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=400&fit=crop"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-light text-gray-900 mb-4">
            Promociones
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Aprovecha nuestras ofertas limitadas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {promociones.map((promocion) => (
            <div key={promocion.id} className="text-center">
              <div className="h-32 overflow-hidden mb-4">
                <img
                  src={promocion.imagen}
                  alt={promocion.titulo}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-sm font-medium text-gray-900 mb-1">
                {promocion.titulo}
              </h3>
              <p className="text-xs text-gray-500 mb-2">
                {promocion.descripcion}
              </p>
              <p className="text-sm font-medium text-gray-900">
                {promocion.descuento}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-xs text-gray-500 mb-2">
            ¿Nuevo en la marca?
          </p>
          <button className="text-xs text-gray-900 hover:text-gray-600 transition-colors duration-200">
            Registrarse
          </button>
        </div>
      </div>
    </section>
  );
};

export default Promociones;
