import React from 'react';

const ProductosDestacados = () => {
  const productos = [
    {
      id: 1,
      nombre: "Hoodie Street Black",
      precio: "89.99€",
      imagen: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop",
      descuento: "20% OFF"
    },
    {
      id: 2,
      nombre: "Cargo Pants Urban",
      precio: "65.99€",
      imagen: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop",
      descuento: "15% OFF"
    },
    {
      id: 3,
      nombre: "T-Shirt Graphic",
      precio: "29.99€",
      imagen: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop",
      descuento: "30% OFF"
    },
    {
      id: 4,
      nombre: "Sneakers Limited",
      precio: "129.99€",
      imagen: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop",
      descuento: "25% OFF"
    }
  ];

  return (
    <section className="py-20 bg-white w-full">
      <div className="w-full px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-light text-gray-900 mb-3">
            Productos Destacados
          </h2>
          <div className="w-12 h-px bg-gray-300 mx-auto"></div>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {productos.map((producto) => (
              <div key={producto.id} className="group">
                {/* Imagen del producto */}
                <div className="aspect-square overflow-hidden mb-4 bg-gray-50">
                  <img
                    src={producto.imagen}
                    alt={producto.nombre}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Información del producto */}
                <div className="text-center space-y-2">
                  <h3 className="text-sm font-medium text-gray-900">
                    {producto.nombre}
                  </h3>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">
                    {producto.descuento}
                  </p>
                  <p className="text-sm font-light text-gray-900">
                    {producto.precio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-16">
          <button className="text-sm text-gray-600 hover:text-gray-900 transition-colors duration-200 border-b border-gray-300 hover:border-gray-900 pb-1">
            Ver colección completa
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductosDestacados;
