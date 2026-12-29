import { FiDownload } from 'react-icons/fi';

import * as S from './ResumeDownloadSection.styles';
import { useResumeDownload } from './ResumeDownloadSection.hook';
import type { ResumeDownloadSectionProps } from './ResumeDownloadSection.types';

export function ResumeDownloadSection(props: ResumeDownloadSectionProps) {
  const {
    downloadResume,
    isGenerating,
    hasError,
    layout,
    layoutOptions,
    setLayout,
  } = useResumeDownload(props);

  return (
    <S.Content data-resume-card aria-labelledby="resume-download-title">
      <S.Title id="resume-download-title">{props.profile.resume.title}</S.Title>
      <S.Description>{props.profile.resume.description}</S.Description>
      <S.LayoutFieldset>
        <S.LayoutLegend>{props.profile.resume.layoutLegend}</S.LayoutLegend>
        <S.LayoutOptions>
          {layoutOptions.map((option) => (
            <S.LayoutOption
              key={option.value}
              $selected={layout === option.value}
            >
              <input
                type="radio"
                name="resume-layout"
                value={option.value}
                checked={layout === option.value}
                onChange={() => setLayout(option.value)}
              />
              <span>
                <strong>{option.title}</strong>
                <small>{option.description}</small>
              </span>
            </S.LayoutOption>
          ))}
        </S.LayoutOptions>
      </S.LayoutFieldset>
      <S.DownloadButton
        type="button"
        onClick={downloadResume}
        disabled={isGenerating}
      >
        <FiDownload aria-hidden="true" />
        {isGenerating
          ? props.profile.resume.preparingLabel
          : props.profile.resume.downloadLabel}
      </S.DownloadButton>
      {hasError && (
        <S.ErrorMessage role="alert">{props.profile.resume.errorLabel}</S.ErrorMessage>
      )}
    </S.Content>
  );
}
