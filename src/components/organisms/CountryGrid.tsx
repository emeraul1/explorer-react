import type { JSX } from "react";
import type { Country } from "../../types/country";
import { CountryCard } from "../molecules/CountryCard";

interface CountryGridProps {
  countries: Country[];
}

export function CountryGrid({ countries }: CountryGridProps): JSX.Element {
  return (
    <section
      id="paises"
      aria-label="Listado de países"
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      {countries.map((country, index) => (
        <CountryCard
          key={country.codes.alpha_2}
          country={country}
          isInitiallyVisible={index < 4}
        />
      ))}
    </section>
  );
}