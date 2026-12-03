import { Route, Routes } from 'react-router-dom';

import Home from '@/presentation/pages/Home/Home';
import About from '@/presentation/pages/About/About';
import Experiences from '@/presentation/pages/Experiences/Experiences'
import Contact from '@/presentation/pages/Contact/Contact';

import { routesName } from '@/domain/entities/Nav';
import { DefaultLayout } from '@/presentation/layouts';

const Routers = () => {
  return (
    <Routes>
      <Route element={<DefaultLayout />}>
        <Route path={routesName.home} element={<Home />} />
        <Route path={routesName.about} element={<About />} />
        <Route path={routesName.experiences} element={<Experiences />} />
        <Route path={routesName.contact} element={<Contact />} />
      </Route>
    </Routes>
  );
};

export default Routers;
