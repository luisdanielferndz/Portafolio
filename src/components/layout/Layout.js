import Footer from "../navegation/Footer";
import Navbar from "../navegation/Navbar";


export default function Layout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar fijo arriba */}
      <Navbar/>

      {/* Contenido principal */}
      <main className="flex-1">{children}</main>

      {/* Footer fijo abajo */}
      <Footer />
    </div>
  );
}
