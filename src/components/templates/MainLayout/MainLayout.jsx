import { Navbar } from '../../organisms/NavBar/NavBar';
import { Footer } from '../../organisms/Footer/Footer';

export function MainLayout({ children }) {
  return (
    <div className="site-border">
      <Navbar />
      <main className="main-content">
        {children}
      </main>
      <Footer />
    </div>
  );
}