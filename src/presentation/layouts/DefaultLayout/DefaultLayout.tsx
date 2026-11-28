import { Outlet } from 'react-router-dom';

import { LanguageSwitcher } from '../../components/LanguageSwitcher/LanguageSwitcher.component';
import logo from '@/assets/img/header.png';

import * as S from './DefaultLayout.styles';
import home from '@/locales/home';

export function DefaultLayout() {
  return (
    <S.LayoutContainer>
      <S.Header>
        <S.MenuItem href="/">
          <S.LogoImg alt="Logo" src={logo} />
        </S.MenuItem>

        <S.HeaderRight>
          <S.Menu>
            <S.MenuItem href="/">{home.initial.toUpperCase()}</S.MenuItem>
            <S.MenuItem href="/about">{home.project.toUpperCase()}</S.MenuItem>
            <S.MenuItem>{home.contact.toUpperCase()}</S.MenuItem>
          </S.Menu>

          <LanguageSwitcher />
        </S.HeaderRight>
      </S.Header>

      <S.ContentWrapper>
        <Outlet />
      </S.ContentWrapper>
    </S.LayoutContainer>
  );
}