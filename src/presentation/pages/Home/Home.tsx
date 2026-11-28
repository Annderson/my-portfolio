import { TitleSection, PresentationSection } from './components';

import * as S from './Home.styles';
import { useHome } from './Home.hook';

const Home = () => {
  const { profile } = useHome()

  const handleContactClick = (url: string) => {
    if (url.startsWith('mailto:')) {
      window.location.href = url
    };
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <S.Root>
      <PresentationSection profile={profile} onContactClick={handleContactClick} />
      <TitleSection />
    </S.Root>
  )
};

export default Home;
