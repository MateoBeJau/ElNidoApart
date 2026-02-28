import { apartments } from "../data/apartments";
import ApartmentCard from "./ApartmentCard";

export default function ApartmentsSection() {
  return (
    <section id="departamentos" className="bg-snow py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-dorado text-sm font-semibold tracking-widest uppercase mb-3">
            Nuestros espacios
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-forest mb-4">
            Los 4 departamentos
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-base leading-relaxed">
            Cada departamento está equipado con todo lo que necesitás para una estadía
            perfecta. Reservá directamente en Airbnb con total seguridad.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {apartments.map((apartment) => (
            <ApartmentCard key={apartment.id} apartment={apartment} />
          ))}
        </div>
      </div>
    </section>
  );
}
