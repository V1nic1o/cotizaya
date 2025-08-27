import { Outlet } from 'react-router-dom';
import Header from '../Header/Header';
import Footer from '../../pages/web/Footer/Footer';

const LayoutGeneral = () => {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
};

export default LayoutGeneral;