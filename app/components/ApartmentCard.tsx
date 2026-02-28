import { Apartment } from "../data/apartments";
import Carousel from "./Carousel";

interface Props {
  apartment: Apartment;
}

function BedIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 12v6h18v-6M3 18v-6a9 9 0 0118 0v6M3 12V8a2 2 0 012-2h14a2 2 0 012 2v4" />
    </svg>
  );
}

function BathIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 12h16v4a4 4 0 01-4 4H8a4 4 0 01-4-4v-4zM4 12V6a2 2 0 012-2h1a2 2 0 012 2v1M12 19v3M8 19v3" />
    </svg>
  );
}

function PeopleIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a4 4 0 00-5-3.87M9 20H4v-2a4 4 0 015-3.87M12 12a4 4 0 100-8 4 4 0 000 8z" />
    </svg>
  );
}

export default function ApartmentCard({ apartment }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col overflow-hidden">
      <Carousel images={apartment.images} alt={apartment.name} />

      <div className="p-6 flex flex-col flex-grow">
        <div className="mb-3">
          <h3 className="text-xl font-bold text-forest">{apartment.name}</h3>
          <p className="text-dorado text-sm font-medium mt-0.5">{apartment.tagline}</p>
        </div>

        <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow">
          {apartment.description}
        </p>

        <div className="flex items-center gap-5 mb-5 text-gray-500 text-sm">
          <span className="flex items-center gap-1.5">
            <PeopleIcon />
            {apartment.capacity} huéspedes
          </span>
          <span className="flex items-center gap-1.5">
            <BedIcon />
            {apartment.bedrooms} {apartment.bedrooms === 1 ? "hab." : "habs."}
          </span>
          <span className="flex items-center gap-1.5">
            <BathIcon />
            {apartment.bathrooms} {apartment.bathrooms === 1 ? "baño" : "baños"}
          </span>
        </div>

        <div className="flex flex-wrap gap-2 mb-5">
          {apartment.amenities.map((amenity) => (
            <span
              key={amenity}
              className="text-xs bg-snow text-forest-light font-medium px-2.5 py-1 rounded-full border border-forest/15"
            >
              {amenity}
            </span>
          ))}
        </div>

        <a
          href={apartment.airbnbUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-forest hover:bg-forest-light text-white py-3 rounded-xl font-semibold text-sm transition-colors duration-200"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 17.11c-.22.63-.548 1.166-.972 1.594-.434.43-.96.773-1.566.993-.62.224-1.31.337-2.048.337-.74 0-1.43-.113-2.048-.337-.607-.22-1.133-.563-1.566-.993-.424-.428-.752-.964-.972-1.594-.22-.63-.332-1.367-.332-2.198 0-.834.112-1.57.332-2.2.22-.628.548-1.164.972-1.592.434-.43.96-.773 1.566-.993.619-.224 1.308-.337 2.048-.337.74 0 1.428.113 2.048.337.607.22 1.132.563 1.566.993.424.428.752.964.972 1.592.22.63.332 1.366.332 2.2 0 .83-.112 1.567-.332 2.198z" />
          </svg>
          Ver en Airbnb
        </a>
      </div>
    </div>
  );
}
