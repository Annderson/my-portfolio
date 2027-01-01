import { StyleSheet } from '@react-pdf/renderer';

export const stylesPdf = StyleSheet.create({
  page: {
    backgroundColor: '#ffffff',
    color: '#20212b',
    fontFamily: 'Helvetica',
    fontSize: 11,
    paddingBottom: 48,
    paddingHorizontal: 42,
    paddingTop: 36,
  },
  classicPage: {
    fontFamily: 'Times-Roman',
    paddingHorizontal: 52,
  },
  header: {
    backgroundColor: '#190028',
    borderRadius: 8,
    color: '#ffffff',
    marginBottom: 22,
    padding: 20,
  },
  classicHeader: {
    backgroundColor: '#ffffff',
    borderBottomColor: '#190028',
    borderBottomWidth: 2,
    borderRadius: 0,
    color: '#20212b',
    paddingHorizontal: 0,
    paddingTop: 0,
    alignItems: 'center',
    textAlign: 'center',
    paddingBottom: 16,
  },
  atsHeader: {
    backgroundColor: '#ffffff',
    borderBottomColor: '#222222',
    borderBottomWidth: 1,
    borderRadius: 0,
    color: '#222222',
    paddingHorizontal: 0,
    paddingTop: 0,
  },
  combinedHeader: {
    backgroundColor: '#f3edf9',
    borderLeftColor: '#532b88',
    borderLeftWidth: 5,
    borderRadius: 2,
    color: '#20212b',
  },
  name: {
    fontSize: 23,
    fontWeight: 700,
    marginBottom: 5,
  },
  classicName: {
    color: '#190028',
  },
  atsName: {
    color: '#111111',
    fontSize: 21,
  },
  combinedName: {
    color: '#190028',
  },
  role: {
    color: '#fdefa0',
    fontSize: 14,
    marginBottom: 14,
  },
  classicRole: {
    color: '#532b88',
    fontFamily: 'Times-Italic',
    fontSize: 13,
  },
  atsRole: {
    color: '#222222',
  },
  combinedRole: {
    color: '#532b88',
  },
  contactHeading: {
    color: '#fdefa0',
    fontSize: 12,
    fontWeight: 700,
    marginBottom: 6,
  },
  classicContactHeading: {
    color: '#190028',
  },
  atsContactHeading: {
    color: '#222222',
  },
  combinedContactHeading: {
    color: '#190028',
  },
  contactGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 16,
    rowGap: 5,
  },
  contact: {
    color: '#ffffff',
    fontSize: 10,
    textDecoration: 'none',
  },
  classicContact: {
    color: '#35313b',
  },
  atsContact: {
    color: '#222222',
  },
  combinedContact: {
    color: '#35313b',
  },
  atsContactGrid: {
    flexDirection: 'column',
  },
  sectionTitle: {
    borderBottomColor: '#532b88',
    borderBottomWidth: 1.5,
    color: '#190028',
    fontSize: 14,
    fontWeight: 700,
    marginBottom: 14,
    paddingBottom: 5,
  },
  classicSectionTitle: {
    borderBottomColor: '#35313b',
    color: '#20212b',
    textTransform: 'uppercase',
  },
  atsSectionTitle: {
    borderBottomColor: '#777777',
    color: '#222222',
    fontSize: 12,
    textTransform: 'uppercase',
  },
  experience: {
    marginBottom: 10,
  },
  experienceHeader: {
    marginBottom: 7,
  },
  roleCompany: {
    color: '#190028',
    fontSize: 12,
    fontWeight: 700,
  },
  classicRoleCompany: {
    color: '#20212b',
  },
  atsRoleCompany: {
    color: '#222222',
  },
  metadata: {
    color: '#5f5b68',
    fontSize: 10,
    marginTop: 2,
  },
  highlight: {
    marginBottom: 10,
    paddingLeft: 9,
  },
  description: {
    lineHeight: 1.2,
  },
  impact: {
    color: '#4d4952',
    fontSize: 10,
    lineHeight: 1.4,
  },
  impactLabel: {
    color: '#190028',
    fontWeight: 700,
  },
  technologiesLabel: {
    fontWeight: 700,
  },
  technologies: {
    color: '#532b88',
    fontSize: 10,
    lineHeight: 1.35,
  },
  classicTechnologies: {
    color: '#4d4952',
  },
  atsTechnologies: {
    color: '#333333',
  },
  skillsSection: {
    marginBottom: 18,
  },
  skillGroup: {
    marginBottom: 6,
  },
  skillLevel: {
    color: '#190028',
    fontSize: 11,
    fontWeight: 700,
    marginBottom: 2,
  },
  skillLevelPlain: {
    color: '#222222',
  },
  skillNames: {
    color: '#4d4952',
    fontSize: 10,
    lineHeight: 1.35,
  },
  classicSkills: {
    borderBottomColor: '#c5b6d6',
    borderBottomWidth: 1,
    borderTopColor: '#c5b6d6',
    borderTopWidth: 1,
    marginBottom: 20,
    paddingVertical: 10,
  },
  classicSkillLevel: {
    color: '#532b88',
    fontFamily: 'Times-Bold',
    fontSize: 10,
  },
  atsSkills: {
    marginBottom: 20,
  },
  atsSkillLine: {
    color: '#222222',
    fontSize: 10,
    lineHeight: 1.5,
    marginBottom: 4,
  },
  modernSkills: {
    backgroundColor: '#f7f3fb',
    borderRadius: 8,
    marginBottom: 22,
    padding: 14,
  },
  modernSkillGroup: {
    marginBottom: 8,
  },
  modernSkillChips: {
    columnGap: 5,
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 5,
  },
  modernSkillChip: {
    backgroundColor: '#ffffff',
    borderColor: '#d9cbe9',
    borderRadius: 8,
    borderWidth: 0.7,
    color: '#39204d',
    fontSize: 9,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  combinedSkills: {
    backgroundColor: '#f3edf9',
    borderLeftColor: '#532b88',
    borderLeftWidth: 4,
    marginBottom: 22,
    padding: 13,
  },
  combinedSkillGroup: {
    flexDirection: 'row',
    marginBottom: 5,
  },
  combinedSkillLevel: {
    color: '#190028',
    fontSize: 10,
    fontWeight: 700,
    width: 82,
  },
  combinedSkillNames: {
    color: '#35313b',
    flex: 1,
    fontSize: 10,
    lineHeight: 1.35,
  },
  educationSection: {
    marginTop: 8,
  },
  languagesSection: {
    marginTop: 8,
  },
  educationUniversity: {
    color: '#190028',
    fontSize: 11,
    fontWeight: 700,
    marginBottom: 3,
  },
  educationDetail: {
    color: '#4d4952',
    fontSize: 10,
    lineHeight: 1.4,
    marginBottom: 2,
  },
  atsEducationUniversity: {
    color: '#222222',
  },
  footer: {
    bottom: 20,
    color: '#77717f',
    fontSize: 10,
    position: 'absolute',
    right: 42,
  },
});
