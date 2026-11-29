import styled from 'styled-components';

export const SwitchButton = styled.button`
  padding: 6px 14px;
  background: transparent;
  border: 1px solid ${({ theme }) => theme.colors.primary};
  border-radius: 8px;
  color: ${({ theme }) => theme.colors.primary};
  cursor: pointer;
  font-family: 'Merienda-Bold';
  font-size: 14px;
  font-weight: bold;
  transition: background 0.2s ease, color 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.background};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 2px;
  }
`;
