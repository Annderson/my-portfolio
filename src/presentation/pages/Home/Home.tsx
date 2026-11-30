import { PresentationSection, TechStack } from './components';

import * as S from './Home.styles';
import { useHome } from './Home.hook';

const Home = () => {
  const { profile } = useHome()

  return (
    <S.Root>
      <PresentationSection profile={profile} />
      <TechStack stack={profile.stack} />
    </S.Root>
  )
};

export default Home;
