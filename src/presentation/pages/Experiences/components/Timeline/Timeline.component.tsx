import { MdOutlineWorkOutline } from 'react-icons/md';
import { FaCode } from 'react-icons/fa6';

import * as S from './Timeline.styles';
import { bulletLabel } from './Timeline.helper';
import type { TimelineProps } from './Timeline.types';

export function Timeline({ items, impactLabel }: TimelineProps) {
  return (
    <S.Timeline>
      {items.map((experience) => (
        <S.TimelineItem key={experience.id}>
          <S.Marker aria-hidden="true" />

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

            {experience.highlights.map((highlight, index) => (
              <S.Highlight key={`${experience.id}-${index}`}>
                <S.Marker $secondary aria-hidden="true" />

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
            ))}
          </S.Content>
        </S.TimelineItem>
      ))}
    </S.Timeline>
  );
}
