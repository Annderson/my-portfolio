import { stacks } from '../../Home.helper';
import type { StackItem } from '../../Home.types';
import * as S from './TechStackMarquee.styles';

const StackItemComponent = ({
  key,
  stacks,
}: {
  key: string;
  stacks: StackItem[];
}) =>
  stacks.map(({ name, icon: Icon }) => (
    <S.StackItem key={`${key}-${name}`}>
      <S.StackIcon>
        <Icon />
      </S.StackIcon>

      <S.StackLabel>{name}</S.StackLabel>
    </S.StackItem>
  ));

export function TechStackMarquee() {
  return (
    <S.Container>
      <S.Track>
        <S.ItemsGroup aria-hidden="true">
          <StackItemComponent key='' stacks={stacks} />
        </S.ItemsGroup>
        <S.ItemsGroup aria-hidden="true">
          <StackItemComponent key='duplicate' stacks={stacks} />
        </S.ItemsGroup>
      </S.Track>
    </S.Container>
  );
}
