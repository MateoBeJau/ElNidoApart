export default function About() {
  const stats = [
    { value: "4", label: "Departamentos" },
    { value: "15+", label: "Huéspedes totales" },
    { value: "100%", label: "Equipados" },
    { value: "5★", label: "En Airbnb" },
  ];

  return (
    <section className="bg-forest text-white py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-dorado text-sm font-semibold tracking-widest uppercase mb-3">
              Quiénes somos
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 leading-tight">
              Tu hogar en la Patagonia
            </h2>
            <p className="text-white/80 text-base leading-relaxed mb-4">
              El Nido del Chaltén es un complejo de cuatro departamentos ubicado en el corazón
              de El Chaltén, el pueblo del trekking de la Patagonia argentina. A minutos a pie
              del inicio de los senderos más icónicos del Parque Nacional Los Glaciares.
            </p>
            <p className="text-white/80 text-base leading-relaxed mb-8">
              Cada departamento está completamente equipado para que solo tengas que pensar en
              disfrutar: con cocina completa, calefacción, ropa de cama y todo lo que necesitás
              para una estadía cómoda en cualquier época del año.
            </p>
            <a
              href="https://www.instagram.com/elnidodelchalten/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-dorado hover:text-white transition-colors font-semibold"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
              @elnidodelchalten
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-forest-light rounded-2xl p-6 text-center"
              >
                <div className="text-4xl font-bold text-dorado mb-2">{stat.value}</div>
                <div className="text-white/80 text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
