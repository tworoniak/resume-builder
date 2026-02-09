import { useMemo, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { resumeSchema, type ResumeData } from './types/resume';
import ResumeForm from './features/resume/ResumeForm';
import ResumePreview from './features/resume/ResumePreview';
import TemplateSwitcher from './components/TemplateSwitcher';
import type { TemplateId } from './templates/types';
import { exportElementToPdf } from './lib/pdf';

const defaultValues: ResumeData = {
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
};

export default function App() {
  const [templateId, setTemplateId] = useState<TemplateId>('modern');
  const [isExporting, setIsExporting] = useState(false);

  const methods = useForm<ResumeData>({
    mode: 'onChange',
    resolver: zodResolver(resumeSchema),
    defaultValues,
  });

  const titleForFile = useMemo(() => {
    const name = methods.getValues('basics.name')?.trim();
    return name ? `${name.replace(/\s+/g, '_')}_Resume.pdf` : 'resume.pdf';
  }, [methods]);

  async function onExport() {
    const ok = await methods.trigger();
    if (!ok) {
      // Form invalid, but preview still shows. User can fix errors.
      return;
    }

    const el = document.getElementById('resume-preview');
    if (!el) return;

    try {
      setIsExporting(true);
      await exportElementToPdf(el, titleForFile);
    } finally {
      setIsExporting(false);
    }
  }

  return (
    <FormProvider {...methods}>
      <div className='min-h-screen bg-neutral-50'>
        <div className='mx-auto max-w-6xl px-4 py-6'>
          <div className='flex flex-wrap items-center justify-between gap-4'>
            <div>
              <div className='text-xl font-semibold'>
                Interactive Resume Builder
              </div>
              <div className='text-sm opacity-70'>
                Live preview · Templates · PDF export
              </div>
            </div>

            <div className='flex flex-wrap items-center gap-3'>
              <TemplateSwitcher value={templateId} onChange={setTemplateId} />
              <button
                type='button'
                onClick={onExport}
                disabled={isExporting}
                className='rounded-xl border px-4 py-2 text-sm font-semibold disabled:opacity-60'
              >
                {isExporting ? 'Exporting…' : 'Export PDF'}
              </button>
            </div>
          </div>

          <div className='mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2'>
            <div className='rounded-2xl border bg-white p-4'>
              <div className='mb-3 text-sm font-semibold'>Edit</div>
              <ResumeForm />
            </div>

            <div className='lg:sticky lg:top-6 lg:self-start'>
              <ResumePreview templateId={templateId} />
              <div className='mt-2 text-xs opacity-60'>
                Tip: keep the preview content within one page for the cleanest
                PDF.
              </div>
            </div>
          </div>
        </div>
      </div>
    </FormProvider>
  );
}
