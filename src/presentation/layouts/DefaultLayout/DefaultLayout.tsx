import { Outlet } from 'react-router-dom';

import logo from '@/assets/img/header.png';

import { LanguageSwitcher } from '../../components/LanguageSwitcher/LanguageSwitcher.component';

import * as S from './DefaultLayout.styles';
import { useDefaultLayout } from './DefaultLayout.hook';

export function DefaultLayout() {
  const { navList } = useDefaultLayout();
  return (
    <S.LayoutContainer>
      <S.Header>
        <S.MenuItem href="/">
          <S.LogoImg alt="Logo" src={logo} />
        </S.MenuItem>

        <S.HeaderRight>
          <S.Menu>
            {navList.map((nav) => (
              <S.MenuItem key={`nav-${nav.id}`} href={nav.path}>
                {nav.label.toUpperCase()}
              </S.MenuItem>
            ))}
          </S.Menu>
        </S.HeaderRight>
        <LanguageSwitcher />
      </S.Header>

      <S.ContentWrapper>
        <Outlet />
      </S.ContentWrapper>
    </S.LayoutContainer>
  );
}
