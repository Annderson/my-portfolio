import colors from '@/styles/colors';
import dimensions from '@/styles/dimensions';
import styled, { keyframes } from 'styled-components';

export const LayoutContainer = styled.div`
  position: relative;
  width: 100%;
  min-height: 100vh;
  background-color: ${({ theme }) => theme.colors.background ?? '#0a0a1a'};
  color: ${({ theme }) => theme.colors.text ?? '#ffffff'};
  overflow-x: hidden;
`;

export const ContentWrapper = styled.div`
  width: 100%;
  min-height: calc(100vh - ${dimensions.px.size80});
  padding-top: ${dimensions.px.size80};

  @media (max-width: 768px) {
    padding-top: 64px;
  }
`;

const slideDown = keyframes`
  from {
    opacity: 0;
    transform: translateY(-100%);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const menuEnter = keyframes`
  from {
    opacity: 0;
    transform: translate3d(20px, -8px, 0) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
  }
`;

export const Header = styled.header`
  align-items: center;
  background-color: #00000099;
  backdrop-filter: blur(6px);
  box-shadow: 0 0 4px 2px ${colors.purple};
  display: flex;
  height: ${dimensions.px.size80};
  justify-content: space-between;
  padding: 0 24px;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 2;

   /* Estado inicial: fora da tela */
  opacity: 0;
  transform: translateY(-100%);

  /* Animação de entrada */
  animation: ${slideDown} 1.5s ease-out forwards;

  @media (max-width: 768px) {
    height: 64px;
    padding: 0 16px;

    > button[aria-label="Toggle language"] {
      left: 50%;
      position: absolute;
      transform: translateX(-50%);
    }
  }

  /* Acessibilidade: respeita prefers-reduced-motion */
  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 1;
    transform: translateY(0);
  }
`;

export const LogoImg = styled.img`
  box-shadow: 0 0 36px 4px ${colors.purple};
  border-radius: 62px;
  cursor: pointer;
  height: 40px;
  width: 45px;
  margin-top: 4px;

  &:hover {
    box-shadow: 0 0 16px 1px ${colors.red};
  }

  @media (max-width: 768px) {
    height: 36px;
    width: 40px;
    box-shadow: 0 0 18px 2px ${colors.purple};
  }
`;

export const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;

  @media (max-width: 1024px) {
    gap: 16px;
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

export const Menu = styled.nav`
  display: flex;
  align-items: center;
  gap: ${dimensions.px.size32};
  width: 100%;
  justify-content: center;

  @media (max-width: 1024px) {
    gap: ${dimensions.px.size24};
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

export const MobileMenuButton = styled.button`
  display: none;

  @media (max-width: 768px) {
    align-items: center;
    background: transparent;
    border: 0;
    color: ${colors.white};
    cursor: pointer;
    display: inline-flex;
    font-size: 28px;
    justify-content: center;
    margin-left: auto;
    padding: 6px;
    z-index: 1;

    &:focus-visible {
      outline: 2px solid ${colors.purple};
      outline-offset: 3px;
    }
  }
`;

export const MobileMenuBackdrop = styled.div`
  display: none;

  @media (max-width: 768px) {
    background: #00000099;
    display: block;
    inset: 64px 0 0;
    position: fixed;
    z-index: 3;
    animation: ${fadeIn} 180ms ease-out both;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const MobileMenuModal = styled.div`
  background: ${({ theme }) => theme.colors.background ?? '#0a0a1a'};
  border: 1px solid ${colors.purple};
  border-radius: 0 0 0 16px;
  box-shadow: 0 8px 24px #00000066;
  margin-left: auto;
  max-width: min(320px, 85vw);
  padding: 24px;
  transform-origin: top right;
  animation: ${menuEnter} 260ms cubic-bezier(0.16, 1, 0.3, 1) both;

  ${Menu} {
    align-items: flex-end;
    display: flex;
    flex-direction: column;
    gap: 20px;
    width: auto;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const MenuItem = styled.a`
  cursor: pointer;
  color: ${colors.white};
  font-family: 'Merienda-Bold';
  font-size: ${dimensions.px.size18};
  font-weight: bold;
  white-space: nowrap;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
    text-underline-offset: 4px;
    text-decoration-color: ${colors.purple};
    color: ${colors.purple};
  }

  @media (max-width: 768px) {
    font-size: 16px;
  }

  @media (max-width: 480px) {
    font-size: 14px;
  }
`;
