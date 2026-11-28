import { TfiLinkedin } from 'react-icons/tfi';
import { VscGithub, VscMail } from 'react-icons/vsc';
import { Scene3D } from '@/presentation/components';

import * as S from './PresentationSection.styles';
import type { PresentationSectionProps } from './PresentationSection.types';

export const IconComponentMap: Record<string, React.ReactNode> = {
  github: <VscGithub size={32} />,
  linkedin: <TfiLinkedin size={32} />,
  email: <VscMail size={32} />,
};

export const PresentationSection = ({ profile }: PresentationSectionProps) => {
  return (
    <S.HomeContainer>
      <S.ContentWrapper>
        <S.TextContainer>
          <S.TextName>{profile.name}</S.TextName>
          <S.TextProfessional>{profile.role}</S.TextProfessional>
        </S.TextContainer>

        <S.LinkIconContainer>
          {profile.contacts.map((contact) => {
            const Icon = IconComponentMap[contact.id];

            return (
              <S.LinkIcon href={contact.url} target="_blank">
                {Icon}
              </S.LinkIcon>
            );
          })}
        </S.LinkIconContainer>
      </S.ContentWrapper>

      <S.SceneWrapper>
        <Scene3D />
      </S.SceneWrapper>
    </S.HomeContainer>
  );
};
