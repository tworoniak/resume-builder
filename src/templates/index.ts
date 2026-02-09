import type { Template, TemplateId } from './types';
import { modernTemplate } from './modern';
import { classicTemplate } from './classic';
import { minimalTemplate } from './minimal';

export const templates: Template[] = [
  modernTemplate,
  classicTemplate,
  minimalTemplate,
];

export function getTemplate(id: TemplateId): Template {
  return templates.find((t) => t.id === id) ?? modernTemplate;
}
