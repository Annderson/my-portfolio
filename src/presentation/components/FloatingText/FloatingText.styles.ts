import colors from '@/styles/colors';
import dimensions from '@/styles/dimensions';
import styled, { keyframes } from 'styled-components';

export const TextName = styled.h1`
  font-family: 'Merienda-ExtraBold';
  font-size: ${dimensions.px.size42};
`;

const digital = keyframes`
  to {
    border-right-color: ${colors.yellow}aa;
  }
  from {
    border-right-color: transparent;
  }
`;
const typing = keyframes`
  0%   { width: 0; }
  50%  { width: 355px; }
  100% { width: 355px; }
`;
export const TextProfessional = styled.h2`
  animation:
    ${digital} 0.5s steps(40) infinite normal,
    ${typing} 9s steps(40) infinite normal;
  border-right: ${dimensions.px.size2} solid ${colors.yellow}aa;
  color: ${colors.yellow};
  font-family: 'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif;
  font-size: ${dimensions.px.size32};
  font-weight: 100;
  letter-spacing: 1px;
  overflow: hidden;
  text-shadow:
    2px 2px 6px ${colors.yellow},
    2px 2px 1em ${colors.yellow},
    2px 2px 0.5em ${colors.yellow};
  white-space: nowrap;
  width: 355px;
`;
