export interface EducationEntry {
  degree: string;
  institution: string;
  duration: string;
  description?: string;
}

export const education: EducationEntry[] = [
  {
    degree: 'BE Computer Engineering (with Hons* in Data Science)',
    institution: 'DR DY PATIL INSTITUTE OF ENGINEERING MANAGEMENT AND RESEARCH',
    duration: '2020-24',
    description: 'Aggregate CGPA: 8.78'
  },
  {
    degree: 'XII (CBSE)',
    institution: 'SURMOUNT INTERNATIONAL SCHOOL, GORAKHPUR (U.P)',
    duration: '2020',
    description: '71%'
  }
];
