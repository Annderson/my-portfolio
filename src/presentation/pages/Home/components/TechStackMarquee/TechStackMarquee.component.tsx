import { stacks } from '../../Home.helper';
import type { StackItem } from '../../Home.types';
import * as S from './TechStackMarquee.styles';

const StackItemComponent = ({
  keyArray,
  stacks,
}: {
  keyArray: string;
  stacks: StackItem[];
}) =>
  stacks.map(({ name, icon: Icon }) => (
    <S.StackItem key={`${keyArray}-${name}`}>
      <S.StackIcon>
        <Icon />
      </S.StackIcon>

      <S.StackLabel>{name}</S.StackLabel>
    </S.StackItem>
  ));

export function TechStackMarquee() {
  return (
    <S.Container data-home-marquee>
      <S.Track>
        <S.ItemsGroup aria-hidden="true">
          <StackItemComponent keyArray='first' stacks={stacks} />
        </S.ItemsGroup>
        <S.ItemsGroup aria-hidden="true">
          <StackItemComponent keyArray='duplicate' stacks={stacks} />
        </S.ItemsGroup>
      </S.Track>
    </S.Container>
  );
}
