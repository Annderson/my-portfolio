import { BrowserRouter, Route, Routes } from 'react-router-dom';

import Home from '@/presentation/pages/Home/Home';
import About from '@/presentation/pages/About/About';
import { DefaultLayout } from '@/presentation/layouts';

const Routers = () => {
  return (
    <Routes>
      <Route element={<DefaultLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Route>
    </Routes>
  );
};

export default Routers;
