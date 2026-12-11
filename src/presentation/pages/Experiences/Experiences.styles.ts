import styled from 'styled-components';

import colors from '@/styles/colors';
import dimensions from '@/styles/dimensions';

export const Root = styled.div`
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: ${dimensions.px.size50};
  height: auto;
  margin: 0 auto;
  margin-bottom: ${dimensions.px.size50};
  margin-top: ${dimensions.px.size50};
  width: ${dimensions.per.fullSize};
`;

export const Header = styled.header`
  align-items: center;
  color: ${colors.yellow};
  display: flex;
  flex-direction: column;
  gap: ${dimensions.px.size12};
  padding: 0 ${dimensions.px.size24};
  text-align: center;
`;

export const Title = styled.h1`
  color: ${colors.white};
  font-family: 'Merienda-ExtraBold';
  font-size: 32px;
  line-height: 1.2;
  word-break: break-word;

  @media (max-width: 480px) {
    font-size: 26px;
  }
`;

export const Subtitle = styled.p`
  color: ${colors.yellowFd};
  font-size: ${dimensions.px.size18};
  letter-spacing: 1px;
`;

export const TimelineContainer = styled.div`
  max-width: 900px;
  padding: 0 ${dimensions.px.size24};
  width: ${dimensions.per.fullSize};
`;
