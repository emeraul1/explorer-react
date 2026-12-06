import { memo } from "react";
import type { JSX } from "react";
import { Link } from "react-router-dom";
import type { Country } from "../../types/country";
import { formatPopulation, getCapital } from "../../utils/format";
import { Badge } from "../atoms/Badge";
import { Flag } from "../atoms/Flag";

interface CountryCardProps {
  country: Country;
  isInitiallyVisible?: boolean;
}

export const CountryCard = memo(function CountryCard({
  country,
  isInitiallyVisible = false,
}: CountryCardProps): JSX.Element {
  const capital = getCapital(country);
  const countryCode = country.codes.alpha_2.trim();
  const hasDetail = /^[A-Z]{2}$/.test(countryCode);

  return (
    <article className="overflow-hidden rounded-2xl border border-black bg-white shadow-md transition-shadow hover:shadow-xl">
      <Flag
        country={country}
        size="card"
        isInitiallyVisible={isInitiallyVisible}
      />

      <div className="p-5">
        <h2 className="font-primary text-xl font-bold text-neutral-900">
          {country.names.common}
        </h2>

        <p className="mt-5 text-base text-neutral-900">
          <strong>Población:</strong> {formatPopulation(country.population)}
        </p>

        <div className="mt-5 flex items-center gap-2">
          <strong className="text-neutral-900">Región:</strong>
          <Badge text={country.region} />
        </div>

        <p className="mt-5 text-base text-neutral-900">
          <strong>Capital:</strong> {capital}
        </p>

        {hasDetail ? (
          <Link
            to={`/country/${countryCode}`}
            aria-label={`Ver más sobre ${country.names.common}`}
            className="mt-7 inline-block rounded-full bg-accent px-10 py-3 text-lg font-bold text-white transition-opacity hover:opacity-90"
          >
            Ver más
          </Link>
        ) : (
          <p className="mt-7 rounded-xl bg-neutral-100 px-4 py-3 text-sm text-neutral-600">
            Detalles no disponibles para este país.
          </p>
        )}
      </div>
    </article>
  );
});