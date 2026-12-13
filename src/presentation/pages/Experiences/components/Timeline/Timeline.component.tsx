import { MdOutlineWorkOutline } from 'react-icons/md';
import { FaCode } from 'react-icons/fa6';

import * as S from './Timeline.styles';
import { bulletLabel } from './Timeline.helper';
import { useTimeline, useTimelineItemReveal } from './Timeline.hook';
import type {
  HighlightItemProps,
  TimelineItemProps,
  TimelineProps,
} from './Timeline.types';

function HighlightItem({
  highlight,
  impactLabel,
  isRevealed,
  delay,
}: HighlightItemProps) {
  return (
    <S.Highlight $isRevealed={isRevealed} $delay={delay}>
      <S.Marker
        $secondary
        $isRevealed={isRevealed}
        $delay={delay}
        aria-hidden="true"
      />

      <S.Card>
        <S.BlockText>
          <S.Bullet aria-hidden="true">{bulletLabel}</S.Bullet>
          {highlight.description}
        </S.BlockText>

        <S.BlockText>
          <S.ImpactText>
            <S.ImpactLabel>{impactLabel}</S.ImpactLabel>
            {highlight.impact}
          </S.ImpactText>
        </S.BlockText>

        <S.TechList>
          <FaCode size={14} />
          {highlight.technologies.map((tech) => (
            <S.Tech key={tech}>{tech}</S.Tech>
          ))}
        </S.TechList>
      </S.Card>
    </S.Highlight>
  );
}

function TimelineItem({
  experience,
  impactLabel,
  index,
  getHighlightDelay,
}: TimelineItemProps) {
  const { ref, isRevealed } = useTimelineItemReveal();

  return (
    <S.TimelineItem ref={ref} $isRevealed={isRevealed}>
      <S.Marker $isRevealed={isRevealed} aria-hidden="true" />

      <S.Content>
        <S.CardHeader>
          <S.RoleRow>
            <S.Role>{experience.role}</S.Role>
            <S.Company>
              <MdOutlineWorkOutline size={18} />
              {experience.company}
            </S.Company>
          </S.RoleRow>

          <S.Meta>
            <S.Period>{experience.period}</S.Period>
            <S.Dot aria-hidden="true">•</S.Dot>
            <S.Location>{experience.location}</S.Location>
          </S.Meta>
        </S.CardHeader>

        {experience.highlights.map((highlight, highlightIndex) => (
          <HighlightItem
            key={`${experience.id}-${highlightIndex}`}
            highlight={highlight}
            impactLabel={impactLabel}
            isRevealed={isRevealed}
            delay={getHighlightDelay(index, highlightIndex)}
          />
        ))}
      </S.Content>
    </S.TimelineItem>
  );
}

export function Timeline({ items, impactLabel }: TimelineProps) {
  const { getHighlightDelay } = useTimeline({ items });

  return (
    <S.Timeline>
      {items.map((experience, index) => (
        <TimelineItem
          key={experience.id}
          experience={experience}
          impactLabel={impactLabel}
          index={index}
          getHighlightDelay={getHighlightDelay}
        />
      ))}
    </S.Timeline>
  );
}
