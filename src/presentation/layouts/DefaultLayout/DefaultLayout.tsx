import { Outlet } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';

import logo from '@/assets/img/header.png';

import { LanguageSwitcher } from '../../components/LanguageSwitcher/LanguageSwitcher.component';

import * as S from './DefaultLayout.styles';
import { useDefaultLayout } from './DefaultLayout.hook';

export function DefaultLayout() {
  const { navList, isMenuOpen, toggleMenu, closeMenu } = useDefaultLayout();

  return (
    <S.LayoutContainer>
      <S.Header>
        <S.MenuItem href="/">
          <S.LogoImg alt="Logo" src={logo} />
        </S.MenuItem>

        <S.HeaderRight>
          <S.Menu aria-label="Navegação principal">
            {navList.map((nav) => (
              <S.MenuItem key={`nav-${nav.id}`} href={nav.path}>
                {nav.label.toUpperCase()}
              </S.MenuItem>
            ))}
          </S.Menu>
        </S.HeaderRight>
        <LanguageSwitcher />
        <S.MobileMenuButton
          type="button"
          aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={toggleMenu}
        >
          {isMenuOpen ? (
            <FiX aria-hidden="true" />
          ) : (
            <FiMenu aria-hidden="true" />
          )}
        </S.MobileMenuButton>
      </S.Header>

      {isMenuOpen && (
        <S.MobileMenuBackdrop onClick={closeMenu}>
          <S.MobileMenuModal
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Navegação principal"
            onClick={(event) => event.stopPropagation()}
          >
            <S.Menu aria-label="Navegação principal">
              {navList.map((nav) => (
                <S.MenuItem
                  key={`mobile-nav-${nav.id}`}
                  href={nav.path}
                  onClick={closeMenu}
                >
                  {nav.label.toUpperCase()}
                </S.MenuItem>
              ))}
            </S.Menu>
          </S.MobileMenuModal>
        </S.MobileMenuBackdrop>
      )}

      <S.ContentWrapper>
        <Outlet />
      </S.ContentWrapper>
    </S.LayoutContainer>
  );
}
