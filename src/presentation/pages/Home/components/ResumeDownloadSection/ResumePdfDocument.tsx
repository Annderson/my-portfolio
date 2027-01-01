import { Fragment } from 'react';
import { Document, Link, Page, Text, View } from '@react-pdf/renderer';

import type { ResumePdfDocumentProps } from './ResumeDownloadSection.types';
import { stylesPdf as styles } from './ResumePdfDocument.styles';

export function ResumePdfDocument({
  layout,
  language,
  profile,
  experiences,
  contact,
  technologies,
}: ResumePdfDocumentProps) {
  const { resume: labels, education } = profile;
  const resumeLanguages = language === 'pt'
    ? profile.languages.items.filter((item) => item.code === 'en')
    : profile.languages.items;
  const isClassic = layout === 'classic';
  const isATS = layout === 'ats';
  const isCombined = layout === 'combined';
  const skillGroups = [
    { id: 'high', label: labels.advancedLevel },
    { id: 'medium', label: labels.intermediateLevel },
    { id: 'low', label: labels.basicLevel },
  ].map((group) => ({
    ...group,
    items: technologies.filter((technology) => technology.level === group.id),
  }));

  const skillsSection = (() => {
    if (layout === 'modern') {
      return (
        <View style={[styles.skillsSection, styles.modernSkills]}>
          <Text style={styles.sectionTitle}>{labels.technologySection}</Text>
          {skillGroups.map(
            (group) =>
              group.items.length > 0 && (
                <View key={group.id} style={styles.modernSkillGroup}>
                  <Text style={styles.skillLevel}>{group.label}</Text>
                  <View style={styles.modernSkillChips}>
                    {group.items.map((technology) => (
                      <Text
                        key={technology.name}
                        style={styles.modernSkillChip}
                      >
                        {technology.name}
                      </Text>
                    ))}
                  </View>
                </View>
              )
          )}
        </View>
      );
    }

    if (layout === 'combined') {
      return (
        <View style={[styles.skillsSection, styles.combinedSkills]}>
          <Text style={styles.sectionTitle}>{labels.technologySection}</Text>
          {skillGroups.map(
            (group) =>
              group.items.length > 0 && (
                <View key={group.id} style={styles.combinedSkillGroup}>
                  <Text style={styles.combinedSkillLevel}>{group.label}</Text>
                  <Text style={styles.combinedSkillNames}>
                    {group.items
                      .map((technology) => technology.name)
                      .join(' · ')}
                  </Text>
                </View>
              )
          )}
        </View>
      );
    }

    if (layout === 'ats') {
      return (
        <View style={[styles.skillsSection, styles.atsSkills]}>
          <Text style={[styles.sectionTitle, styles.atsSectionTitle]}>
            {labels.technologySection}
          </Text>
          <Text style={styles.atsSkillLine}>
            {technologies.map((technology) => technology.name).join(' · ')}
          </Text>
        </View>
      );
    }

    return (
      <View style={[styles.skillsSection, styles.classicSkills]}>
        <Text style={[styles.sectionTitle, styles.classicSectionTitle]}>
          {labels.technologySection}
        </Text>
        {skillGroups.map(
          (group) =>
            group.items.length > 0 && (
              <View key={group.id} style={styles.skillGroup}>
                <Text style={[styles.skillLevel, styles.classicSkillLevel]}>
                  {group.label}
                </Text>
                <Text style={styles.skillNames}>
                  {group.items.map((technology) => technology.name).join(' · ')}
                </Text>
              </View>
            )
        )}
      </View>
    );
  })();

  return (
    <Document
      title={`${profile.name} - ${labels.experienceSection}`}
      author={profile.name}
      subject={labels.experienceSection}
      language={language === 'pt' ? 'pt-BR' : 'en-US'}
    >
      <Page
        size="A4"
        style={isClassic ? [styles.page, styles.classicPage] : styles.page}
        wrap
      >
        <View
          style={
            isATS
              ? [styles.header, styles.atsHeader]
              : isClassic
                ? [styles.header, styles.classicHeader]
                : isCombined
                  ? [styles.header, styles.combinedHeader]
                  : styles.header
          }
        >
          <Text
            style={
              isATS
                ? [styles.name, styles.atsName]
                : isClassic
                  ? [styles.name, styles.classicName]
                  : isCombined
                    ? [styles.name, styles.combinedName]
                    : styles.name
            }
          >
            {profile.name}
          </Text>
          <Text
            style={
              isATS
                ? [styles.role, styles.atsRole]
                : isClassic
                  ? [styles.role, styles.classicRole]
                  : isCombined
                    ? [styles.role, styles.combinedRole]
                    : styles.role
            }
          >
            {profile.role}
          </Text>
          <Text
            style={
              isATS
                ? [styles.contactHeading, styles.atsContactHeading]
                : isClassic
                  ? [styles.contactHeading, styles.classicContactHeading]
                  : isCombined
                    ? [styles.contactHeading, styles.combinedContactHeading]
                    : styles.contactHeading
            }
          >
            {labels.contactSection}
          </Text>
          <View
            style={
              isATS
                ? [styles.contactGrid, styles.atsContactGrid]
                : styles.contactGrid
            }
          >
            {contact.channels.map((channel) => (
              <Link
                key={channel.id}
                src={channel.url}
                style={
                  isATS
                    ? [styles.contact, styles.atsContact]
                    : isClassic
                      ? [styles.contact, styles.classicContact]
                      : isCombined
                        ? [styles.contact, styles.combinedContact]
                        : styles.contact
                }
              >
                {channel.label}: {channel.value}
              </Link>
            ))}
          </View>
        </View>

        {skillsSection}
        <Text
          style={
            isClassic
              ? [styles.sectionTitle, styles.classicSectionTitle]
              : isATS
                ? [styles.sectionTitle, styles.atsSectionTitle]
                : styles.sectionTitle
          }
        >
          {labels.experienceSection}
        </Text>
        {experiences.items.map((item) => (
          <Fragment key={item.id}>
            <View
              style={[styles.experience, styles.experienceHeader]}
              wrap={false}
              minPresenceAhead={48}
            >
              <Text
                style={
                  isClassic
                    ? [styles.roleCompany, styles.classicRoleCompany]
                    : isATS
                      ? [styles.roleCompany, styles.atsRoleCompany]
                      : styles.roleCompany
                }
              >
                {item.role} · {item.company}
              </Text>
              <Text style={styles.metadata}>
                {item.period} · {item.location}
              </Text>
            </View>
            {item.highlights.map((highlight, index) => (
              <View
                key={`${item.id}-highlight-${index}`}
                style={[
                  styles.highlight,
                  index === item.highlights.length - 1
                    ? styles.experience
                    : undefined,
                ]}
                wrap
              >
                <Text style={styles.description}>
                  • {highlight.description}
                </Text>
                <Text style={styles.impact}>
                  <Text style={styles.impactLabel}>
                    {experiences.impactLabel}
                  </Text>
                  {highlight.impact}
                </Text>
                <Text
                  style={
                    isClassic
                      ? [styles.technologies, styles.classicTechnologies]
                      : isATS
                        ? [styles.technologies, styles.atsTechnologies]
                        : styles.technologies
                  }
                >
                  <Text style={styles.technologiesLabel}>
                    {labels.technologiesLabel}:
                  </Text>{' '}
                  {highlight.technologies.join(' · ')}
                </Text>
              </View>
            ))}
          </Fragment>
        ))}
        <View style={styles.educationSection} wrap={false}>
          <Text
            style={
              isClassic
                ? [styles.sectionTitle, styles.classicSectionTitle]
                : isATS
                  ? [styles.sectionTitle, styles.atsSectionTitle]
                  : styles.sectionTitle
            }
          >
            {education.title}
          </Text>
          <Text style={isATS ? [styles.educationUniversity, styles.atsEducationUniversity] : styles.educationUniversity}>
            {education.university}
          </Text>
          <Text style={styles.educationDetail}>{education.faculty}</Text>
          <Text style={styles.educationDetail}>{education.degree}</Text>
          <Text style={styles.educationDetail}>{education.completion}</Text>
        </View>
        <View style={styles.languagesSection} wrap={false}>
          <Text
            style={
              isClassic
                ? [styles.sectionTitle, styles.classicSectionTitle]
                : isATS
                  ? [styles.sectionTitle, styles.atsSectionTitle]
                  : styles.sectionTitle
            }
          >
            {profile.languages.title}
          </Text>
          {resumeLanguages.map(({ code, name, level }) => (
            <Text key={code} style={styles.educationDetail}>
              {name} · {profile.languages.levelLabels[level]}
            </Text>
          ))}
        </View>
        <Text
          fixed
          style={styles.footer}
          render={({ pageNumber, totalPages }) =>
            `${pageNumber} / ${totalPages}`
          }
        />
      </Page>
    </Document>
  );
}
