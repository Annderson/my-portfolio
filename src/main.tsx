import React from 'react';
import ReactDOM from 'react-dom/client';
import { ThemeProvider } from 'styled-components';
import Routers from '@/routes';
import GlobalStyles from '@/styles/global';
import { theme } from '@/styles/theme';
import { LanguageProvider } from './presentation/contexts';
import { BrowserRouter } from 'react-router-dom';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <LanguageProvider>
        <BrowserRouter>
          <Routers />
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  </React.StrictMode>
);
