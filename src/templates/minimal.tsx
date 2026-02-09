import type { Template } from './types';

export const minimalTemplate: Template = {
  id: 'minimal',
  name: 'Minimal',
  render: (data) => {
    const { basics, skills, experience } = data;

    return (
      <div className='p-8'>
        <div className='text-2xl font-semibold'>
          {basics.name || 'Your Name'}
        </div>
        <div className='mt-1 text-sm opacity-70'>
          {basics.title || 'Your Title'}
        </div>

        <div className='mt-3 text-xs opacity-70'>
          {[basics.email, basics.website, basics.location]
            .filter(Boolean)
            .join(' • ')}
        </div>

        {basics.summary?.trim() ? (
          <p className='mt-5 text-sm opacity-90'>{basics.summary}</p>
        ) : null}

        {skills.length ? (
          <div className='mt-6'>
            <div className='text-xs font-semibold uppercase tracking-widest opacity-60'>
              Skills
            </div>
            <div className='mt-2 grid grid-cols-2 gap-x-6 gap-y-1 text-sm opacity-90'>
              {skills.map((s, i) => (
                <div key={`${s}-${i}`}>{s}</div>
              ))}
            </div>
          </div>
        ) : null}

        {experience.length ? (
          <div className='mt-6'>
            <div className='text-xs font-semibold uppercase tracking-widest opacity-60'>
              Experience
            </div>
            <div className='mt-3 space-y-4'>
              {experience.map((xp, idx) => (
                <div key={idx}>
                  <div className='text-sm font-semibold'>
                    {xp.role} <span className='opacity-70'>· {xp.company}</span>
                  </div>
                  <div className='text-xs opacity-60'>
                    {xp.start}
                    {xp.end ? ` – ${xp.end}` : ''}
                    {xp.location ? ` · ${xp.location}` : ''}
                  </div>
                  {xp.highlights?.length ? (
                    <div className='mt-2 space-y-1 text-sm opacity-90'>
                      {xp.highlights.map((h, i) => (
                        <div key={i}>— {h}</div>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    );
  },
};
