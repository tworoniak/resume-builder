import { useMemo } from 'react';
import { useWatch } from 'react-hook-form';
import type { ResumeData } from '../../types/resume';
import type { TemplateId } from '../../templates/types';
import { getTemplate } from '../../templates';

export default function ResumePreview({
  templateId,
}: {
  templateId: TemplateId;
}) {
  const data = useWatch<ResumeData>() as ResumeData;

  const template = useMemo(() => getTemplate(templateId), [templateId]);

  return (
    <div className='rounded-2xl border bg-white'>
      <div className='border-b px-4 py-3 text-sm font-semibold'>
        Preview — {template.name}
      </div>

      {/* This inner div is what we export */}
      <div id='resume-preview' className='min-h-[860px]'>
        {template.render(
          data ?? {
            basics: {
              name: '',
              title: '',
              email: '',
              phone: '',
              location: '',
              website: '',
              summary: '',
            },
            skills: [],
            experience: [],
          },
        )}
      </div>
    </div>
  );
}
