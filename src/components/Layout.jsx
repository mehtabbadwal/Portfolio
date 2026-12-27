import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import PageTransition from './PageTransition';
import WarmSpot from './WarmSpot';

function Layout() {
  return (
    <>
      <WarmSpot />
      <Header />
      <main>
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>
      <Footer />
    </>
  );
}

export default Layout;
