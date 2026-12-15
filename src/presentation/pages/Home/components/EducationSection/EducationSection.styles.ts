import styled, { keyframes } from 'styled-components';

import colors from '@/styles/colors';

const enter = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const Section = styled.section`
  animation: ${enter} 700ms ease-out both;
  background: linear-gradient(135deg, #190028cc, #0a0a1acc);
  border: 1px solid ${colors.purple}99;
  border-left: 4px solid ${colors.yellow};
  border-radius: 18px;
  box-shadow: 0 14px 38px #0000002e;
  margin: 64px 24px 0;
  max-width: 760px;
  padding: 28px 32px;
  width: calc(100% - 48px);

  @media (max-width: 480px) {
    margin-top: 48px;
    padding: 24px 20px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const Title = styled.h2`
  color: ${colors.yellow};
  font-family: 'Merienda-ExtraBold';
  font-size: clamp(24px, 4vw, 32px);
  margin: 0 0 18px;
`;

export const University = styled.h3`
  color: ${colors.white};
  font-size: 19px;
  line-height: 1.5;
  margin: 0 0 8px;

  @media (max-width: 480px) {
    font-size: 17px;
  }
`;

export const Detail = styled.p`
  color: ${colors.purpleC8};
  font-size: 16px;
  line-height: 1.6;
  margin: 4px 0;
`;

export const Completion = styled.p`
  color: ${colors.yellowFd};
  font-size: 14px;
  font-weight: 700;
  margin: 14px 0 0;
`;
