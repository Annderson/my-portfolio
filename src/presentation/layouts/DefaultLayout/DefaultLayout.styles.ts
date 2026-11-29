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
    gap: 12px;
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
    gap: 16px;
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
