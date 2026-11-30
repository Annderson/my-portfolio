import { stackMarquee } from './TechStackMarquee.helper'
import * as S from './TechStackMarquee.styles'

export function TechStackMarquee() {
  return (
    <S.Container>
      <S.Track>
        <S.ItemsGroup>
          {stackMarquee.map(({ name, icon: Icon }) => (
            <S.StackItem key={name}>
              <S.StackIcon>
                <Icon />
              </S.StackIcon>

              <S.StackLabel>{name}</S.StackLabel>
            </S.StackItem>
          ))}
        </S.ItemsGroup>
        <S.ItemsGroup aria-hidden="true">
          {stackMarquee.map(({ name, icon: Icon }) => (
            <S.StackItem key={`duplicate-${name}`}>
              <S.StackIcon>
                <Icon />
              </S.StackIcon>

              <S.StackLabel>{name}</S.StackLabel>
            </S.StackItem>
          ))}
        </S.ItemsGroup>
      </S.Track>
    </S.Container>
  )
}