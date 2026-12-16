import {
  FaEnvelope,
  FaGithub,
  FaGlobe,
  FaLinkedin,
  FaWhatsapp,
} from 'react-icons/fa';

import * as S from './Contact.styles';
import { useContact } from './Contact.hook';

const iconByChannel = {
  email: FaEnvelope,
  whatsapp: FaWhatsapp,
  linkedin: FaLinkedin,
  github: FaGithub,
  portfolio: FaGlobe,
};

const Contact = () => {
  const { localesContact } = useContact();

  return (
    <S.Root>
      <S.Header>
        <S.Title>{localesContact.title}</S.Title>
        <S.Subtitle>{localesContact.subtitle}</S.Subtitle>
      </S.Header>

      <S.ContactGrid>
        {localesContact.channels
          .filter((channel) => channel.id !== 'portfolio')
          .map((channel, index) => {
            const Icon = iconByChannel[channel.id];
            const isEmail = channel.id === 'email';

            return (
              <S.ContactCard
                key={channel.id}
                href={channel.url}
                $index={index}
                target={isEmail ? undefined : '_blank'}
                rel={isEmail ? undefined : 'noopener noreferrer'}
                aria-label={`${channel.label}: ${channel.value}`}
              >
                <S.IconBox aria-hidden="true">
                  <Icon size={23} />
                </S.IconBox>
                <S.ContactText>
                  <S.ContactLabel>{channel.label}</S.ContactLabel>
                  <S.ContactValue>{channel.value}</S.ContactValue>
                </S.ContactText>
              </S.ContactCard>
            );
          })}
      </S.ContactGrid>
    </S.Root>
  );
};

export default Contact;
