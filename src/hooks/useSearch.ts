import { useEffect, useState } from "react";
import type { Country } from "../types/country";
import { filterCountries } from "../utils/filterCountries";

export interface UseSearchResult {
  query: string;
  region: string;
  regions: string[];
  filteredCountries: Country[];
  setQuery: (value: string) => void;
  setRegion: (value: string) => void;
  clearFilters: () => void;
}

export function useSearch(countries: Country[]): UseSearchResult {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);

    return () => window.clearTimeout(timer);
  }, [query]);

  const regions = Array.from(
    new Set(countries.map((country) => country.region)),
  );

  const filteredCountries = filterCountries(
    countries,
    debouncedQuery,
    region,
  );

  function clearFilters(): void {
    setQuery("");
    setRegion("");
    setDebouncedQuery("");
  }

  return {
    query,
    region,
    regions,
    filteredCountries,
    setQuery,
    setRegion,
    clearFilters,
  };
}