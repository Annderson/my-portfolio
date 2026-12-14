import styled, { keyframes } from 'styled-components';

import colors from '@/styles/colors';
import dimensions from '@/styles/dimensions';

const pageEnter = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
`;

const cardEnter = keyframes`
  from { opacity: 0; transform: translateY(28px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`;

export const Root = styled.main`
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: ${dimensions.px.size32};
  margin: 0 auto;
  max-width: 1100px;
  padding: 56px 24px 72px;
  width: 100%;
  animation: ${pageEnter} 700ms ease-out both;

  @media (max-width: 480px) {
    gap: 28px;
    padding: 40px 20px 56px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const Header = styled.header`
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: 12px;
  text-align: center;
`;

export const Title = styled.h1`
  color: ${colors.white};
  font-family: 'Merienda-ExtraBold';
  font-size: clamp(30px, 5vw, 44px);
  line-height: 1.2;
  margin: 0;
`;

export const Subtitle = styled.p`
  color: ${colors.yellowFd};
  font-size: 18px;
  letter-spacing: 0.3px;
  margin: 0;

  @media (max-width: 480px) {
    font-size: 16px;
  }
`;

export const ContactGrid = styled.div`
  display: grid;
  gap: 18px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  max-width: 760px;
  width: 100%;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

export const ContactCard = styled.a<{ $index: number }>`
  align-items: center;
  animation: ${cardEnter} 650ms cubic-bezier(0.2, 0.75, 0.25, 1) both;
  animation-delay: ${({ $index }) => `${180 + $index * 110}ms`};
  background: linear-gradient(135deg, #190028dd, #0a0a1add);
  border: 1px solid ${colors.purple}99;
  border-radius: 18px;
  box-shadow: 0 10px 30px #00000026;
  color: ${colors.white};
  display: flex;
  gap: 16px;
  min-width: 0;
  padding: 20px;
  text-decoration: none;
  transition: border-color 220ms ease, box-shadow 220ms ease, transform 220ms ease;

  &:hover {
    border-color: ${colors.yellow};
    box-shadow: 0 12px 34px ${colors.purple}66, 0 0 18px ${colors.yellow}22;
    transform: translateY(-5px);
  }

  &:focus-visible {
    outline: 2px solid ${colors.yellow};
    outline-offset: 4px;
  }

  @media (max-width: 480px) {
    padding: 18px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`;

export const IconBox = styled.span`
  align-items: center;
  background: ${colors.purple22};
  border: 1px solid ${colors.purple};
  border-radius: 14px;
  color: ${colors.yellow};
  display: inline-flex;
  flex: 0 0 48px;
  height: 48px;
  justify-content: center;
  transition: background 220ms ease, transform 220ms ease;

  ${ContactCard}:hover & {
    background: ${colors.purple2f};
    transform: rotate(-5deg) scale(1.06);
  }
`;

export const ContactText = styled.span`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`;

export const ContactLabel = styled.span`
  color: ${colors.yellowFd};
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.8px;
  text-transform: uppercase;
`;

export const ContactValue = styled.span`
  font-size: 16px;
  overflow-wrap: anywhere;

  @media (max-width: 480px) {
    font-size: 15px;
  }
`;
