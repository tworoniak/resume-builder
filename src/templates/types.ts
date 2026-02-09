import type { ResumeData } from '../types/resume';

export type TemplateId = 'modern' | 'classic' | 'minimal';

export type Template = {
  id: TemplateId;
  name: string;
  render: (data: ResumeData) => React.ReactNode;
};
