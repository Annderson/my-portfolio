import { createElement, useCallback, useState } from 'react';

import type {
  ResumeDownloadSectionProps,
  ResumeLayout,
} from './ResumeDownloadSection.types';

export function useResumeDownload(props: ResumeDownloadSectionProps) {
  const [layout, setLayout] = useState<ResumeLayout>('ats');
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasError, setHasError] = useState(false);

  const layoutOptions = [
    {
      value: 'modern',
      title: props.labels.modernLayout,
      description: props.labels.modernLayoutDescription,
    },
    {
      value: 'classic',
      title: props.labels.classicLayout,
      description: props.labels.classicLayoutDescription,
    },
    {
      value: 'ats',
      title: props.labels.atsLayout,
      description: props.labels.atsLayoutDescription,
    },
    {
      value: 'combined',
      title: props.labels.combinedLayout,
      description: props.labels.combinedLayoutDescription,
    },
  ] as const;

  const downloadResume = useCallback(async () => {
    setIsGenerating(true);
    setHasError(false);

    try {
      const [{ pdf }, { ResumePdfDocument }] = await Promise.all([
        import('@react-pdf/renderer'),
        import('./ResumePdfDocument'),
      ]);
      const document = createElement(ResumePdfDocument, {
        ...props,
        layout,
      }) as Parameters<typeof pdf>[0];
      const blob = await pdf(document).toBlob();
      const downloadUrl = URL.createObjectURL(blob);
      const anchor = window.document.createElement('a');
      anchor.href = downloadUrl;
      anchor.download = 'anderson-lima-cv.pdf';
      anchor.click();
      window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
    } catch {
      setHasError(true);
    } finally {
      setIsGenerating(false);
    }
  }, [layout, props]);

  return {
    downloadResume,
    isGenerating,
    hasError,
    layout,
    setLayout,
    layoutOptions,
  };
}
