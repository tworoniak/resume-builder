import type { Template } from './types';

export const classicTemplate: Template = {
  id: 'classic',
  name: 'Classic',
  render: (data) => {
    const { basics, skills, experience } = data;

    return (
      <div className='p-8 text-[13px] leading-relaxed'>
        <header className='border-b pb-4'>
          <div className='text-2xl font-bold'>{basics.name || 'Your Name'}</div>
          <div className='opacity-80'>{basics.title || 'Your Title'}</div>
          <div className='mt-2 text-xs opacity-70'>
            {[basics.location, basics.phone, basics.email, basics.website]
              .filter(Boolean)
              .join(' | ')}
          </div>
        </header>

        {basics.summary?.trim() ? (
          <section className='mt-5'>
            <div className='mb-2 text-sm font-semibold'>Summary</div>
            <p className='opacity-90'>{basics.summary}</p>
          </section>
        ) : null}

        {skills.length ? (
          <section className='mt-5'>
            <div className='mb-2 text-sm font-semibold'>Skills</div>
            <div className='opacity-90'>{skills.join(', ')}</div>
          </section>
        ) : null}

        {experience.length ? (
          <section className='mt-5'>
            <div className='mb-2 text-sm font-semibold'>Experience</div>
            <div className='space-y-4'>
              {experience.map((xp, idx) => (
                <div key={idx}>
                  <div className='flex flex-wrap items-baseline justify-between gap-2'>
                    <div className='font-semibold'>
                      {xp.role} — {xp.company}
                      {xp.location ? (
                        <span className='font-normal opacity-70'>
                          {' '}
                          ({xp.location})
                        </span>
                      ) : null}
                    </div>
                    <div className='text-xs opacity-70'>
                      {xp.start}
                      {xp.end ? ` – ${xp.end}` : ''}
                    </div>
                  </div>
                  {xp.highlights?.length ? (
                    <ul className='mt-1 list-disc pl-5 opacity-90'>
                      {xp.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    );
  },
};
