import type { Template } from './types';
import type { ResumeData } from '../types/resume';

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className='mt-6 mb-2 text-xs font-semibold tracking-widest uppercase opacity-70'>
      {children}
    </div>
  );
}

function formatBasicsLine(b: ResumeData['basics']) {
  const parts = [b.location, b.phone, b.email, b.website].filter(Boolean);
  return parts.join(' • ');
}

export const modernTemplate: Template = {
  id: 'modern',
  name: 'Modern',
  render: (data) => {
    const { basics, skills, experience } = data;

    return (
      <div className='p-8'>
        <div className='flex items-start justify-between gap-6'>
          <div className='min-w-0'>
            <div className='text-3xl font-bold leading-tight'>
              {basics.name || 'Your Name'}
            </div>
            <div className='mt-1 text-sm font-medium opacity-80'>
              {basics.title || 'Your Title'}
            </div>
            <div className='mt-3 text-xs opacity-70'>
              {formatBasicsLine(basics)}
            </div>
          </div>
          <div className='shrink-0 rounded-xl border px-3 py-2 text-xs'>
            <div className='font-semibold'>Resume</div>
            <div className='opacity-70'>Template: Modern</div>
          </div>
        </div>

        {basics.summary?.trim() ? (
          <>
            <SectionTitle>Summary</SectionTitle>
            <p className='text-sm leading-relaxed opacity-90'>
              {basics.summary}
            </p>
          </>
        ) : null}

        {skills.length ? (
          <>
            <SectionTitle>Skills</SectionTitle>
            <div className='flex flex-wrap gap-2'>
              {skills.map((s, i) => (
                <span
                  key={`${s}-${i}`}
                  className='rounded-full border px-3 py-1 text-xs'
                >
                  {s}
                </span>
              ))}
            </div>
          </>
        ) : null}

        {experience.length ? (
          <>
            <SectionTitle>Experience</SectionTitle>
            <div className='space-y-4'>
              {experience.map((xp, idx) => (
                <div key={idx} className='rounded-xl border p-4'>
                  <div className='flex flex-wrap items-baseline justify-between gap-2'>
                    <div className='min-w-0'>
                      <div className='font-semibold'>
                        {xp.role} ·{' '}
                        <span className='opacity-80'>{xp.company}</span>
                      </div>
                      {xp.location ? (
                        <div className='text-xs opacity-70'>{xp.location}</div>
                      ) : null}
                    </div>
                    <div className='text-xs opacity-70'>
                      {xp.start}
                      {xp.end ? ` – ${xp.end}` : ''}
                    </div>
                  </div>

                  {xp.highlights?.length ? (
                    <ul className='mt-3 list-disc space-y-1 pl-5 text-sm opacity-90'>
                      {xp.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </div>
          </>
        ) : null}
      </div>
    );
  },
};
