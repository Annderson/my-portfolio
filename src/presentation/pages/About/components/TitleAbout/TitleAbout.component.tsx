import {
  MdOutlineAlignHorizontalLeft,
  MdOutlineAlignHorizontalRight,
} from 'react-icons/md';
import * as S from './TitleAbout.styles';
import dimensions from '@/styles/dimensions';
import colors from '@/styles/colors';


interface TitleAboutProps {
  text: string
}

export const TitleAbout = ({text}: TitleAboutProps) => {
  return (
    <S.Root>
      <MdOutlineAlignHorizontalRight
        color={colors.yellow}
        size={dimensions.px.size38}
      />
      <S.Title>{text}</S.Title>
      <MdOutlineAlignHorizontalLeft
        color={colors.yellow}
        size={dimensions.px.size38}
      />
    </S.Root>
  );
};
