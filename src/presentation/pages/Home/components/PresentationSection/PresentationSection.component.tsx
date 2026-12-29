import { TfiLinkedin } from 'react-icons/tfi';
import { FaGlobe } from 'react-icons/fa';
import { VscGithub, VscMail } from 'react-icons/vsc';
import { Scene3D } from '@/presentation/components';

import * as S from './PresentationSection.styles';
import type { PresentationSectionProps } from './PresentationSection.types';

const IconComponentMap: Record<string, React.ReactNode> = {
  github: <VscGithub size={32} />,
  linkedin: <TfiLinkedin size={32} />,
  email: <VscMail size={32} />,
  portfolio: <FaGlobe size={28} />,
};

export const PresentationSection = ({ profile, welcomeMessage, introduction }: PresentationSectionProps) => {
  return (
    <S.HomeContainer>
      <S.ContentWrapper>
        <S.TextContainer>
          <S.WelcomeMessage>{welcomeMessage}</S.WelcomeMessage>
          <S.TextName>{profile.name}</S.TextName>
          <S.TextProfessional key={profile.role} $chars={profile.role.length}>
            {profile.role}
          </S.TextProfessional>
          <S.Introduction>{introduction}</S.Introduction>
        </S.TextContainer>

        <S.LinkIconContainer>
          {profile.contacts.map((contact) => (
            <S.LinkIcon key={contact.id} href={contact.url} target="_blank" aria-label={contact.label}>
              {IconComponentMap[contact.id]}
            </S.LinkIcon>
          ))}
        </S.LinkIconContainer>
      </S.ContentWrapper>

      <S.SceneWrapper>
        <Scene3D />
      </S.SceneWrapper>
    </S.HomeContainer>
  );
};
