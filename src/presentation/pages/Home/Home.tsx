import { TitleSection, PresentationSection } from './components';

import * as S from './Home.styles';
import { useHome } from './Home.hook';

const Home = () => {
  const { profile } = useHome()

  return (
    <S.Root>
      <PresentationSection profile={profile} />
      <TitleSection />
    </S.Root>
  )
};

export default Home;
