import colors from '@/styles/colors';
import dimensions from '@/styles/dimensions';
import styled from 'styled-components';

export const LayoutContainer = styled.div`
  position: relative;
  width: 100vw;
  min-height: 100vh;
  background-color: ${({ theme }) => theme.colors.background ?? '#0a0a1a'};
  color: ${({ theme }) => theme.colors.text ?? '#ffffff'};
  overflow: hidden;
`;

export const ContentWrapper = styled.div`
  width: 100%;
  height: 100%;
`;


export const Header = styled.div`
  align-items: center;
  background-color: #00000099;
  box-shadow: 0px 0px 4px 2px ${colors.purple};
  display: flex;
  height: ${dimensions.px.size80};
  justify-content: space-between;
  padding: 0 24px;
  position: fixed;
  top: 0;
  left: 0;
  width: ${dimensions.per.fullSize};
  z-index: 2;
`;

export const LogoImg = styled.img`
  box-shadow: 0 0 36px 4px ${colors.purple};
  border-radius: 62px;
  cursor: pointer;
  height: 45px;
  width: 50px;

  &:hover {
    box-shadow: 0 0 16px 1px ${colors.red};
  }
`;

export const Menu = styled.div`
  display: flex;
  gap: ${dimensions.px.size32};
  margin-right:  100px;
`;

export const MenuItem = styled.a`
  cursor: pointer;
  color: ${colors.white};
  font-family: 'LXGWWenKaiTC-Bold';
  font-size: ${dimensions.px.size22};

  &:hover {
    text-decoration: underline;
  }
`;
