import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { RouteLoading } from "../components/RouteLoading";
import { NotFoundPage } from "../pages/NotFoundPage";

const HomePage = lazy(() =>
  import("../pages/HomePage").then(({ HomePage }) => ({
    default: HomePage,
  })),
);

const CountryDetailPage = lazy(() =>
  import("../pages/CountryDetailPage").then(({ CountryDetailPage }) => ({
    default: CountryDetailPage,
  })),
);

export function AppRoutes() {
  return (
    <Suspense fallback={<RouteLoading />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/country/:code" element={<CountryDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}