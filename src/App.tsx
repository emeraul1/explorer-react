import { SiteHeader } from "./components/organisms/SiteHeader";
import { Footer } from "./components/organisms/Footer";
import { AppRoutes } from "./routes/AppRoutes";


export default function App() {
  return (
    <>
      <SiteHeader />
      <AppRoutes />
      <Footer />
    </>
  );
}