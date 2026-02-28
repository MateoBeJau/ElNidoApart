import { galleryImages } from "../data/apartments";

export default function Gallery() {
  return (
    <section id="galeria" className="bg-white py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-dorado text-sm font-semibold tracking-widest uppercase mb-3">
            Fotos
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-forest mb-4">
            Galería
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto text-base">
            Un vistazo a los espacios que te esperan en El Chaltén.
          </p>
        </div>

        <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 space-y-3">
          {galleryImages.map((src, i) => (
            <div
              key={src}
              className="break-inside-avoid overflow-hidden rounded-xl group"
            >
              <img
                src={encodeURI(src)}
                alt={`Galería El Nido del Chaltén - ${i + 1}`}
                loading="lazy"
                className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
