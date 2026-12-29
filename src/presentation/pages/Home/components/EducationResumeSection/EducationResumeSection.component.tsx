import type { ResumeDownloadSectionProps } from '../ResumeDownloadSection/ResumeDownloadSection.types';
import { EducationSection } from '../EducationSection/EducationSection.component';
import { ResumeDownloadSection } from '../ResumeDownloadSection/ResumeDownloadSection.component';

import * as S from './EducationResumeSection.styles';

export function EducationResumeSection(props: ResumeDownloadSectionProps) {
  return (
    <S.Layout role="group" aria-label={`${props.profile.education.title} / ${props.profile.resume.title}`}>
      <EducationSection profile={props.profile} />
      <ResumeDownloadSection {...props} />
    </S.Layout>
  );
}
