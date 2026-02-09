import type { TemplateId } from '../templates/types';
import { templates } from '../templates';

export default function TemplateSwitcher({
  value,
  onChange,
}: {
  value: TemplateId;
  onChange: (id: TemplateId) => void;
}) {
  return (
    <div className='flex flex-wrap gap-2'>
      {templates.map((t) => {
        const active = t.id === value;
        return (
          <button
            key={t.id}
            type='button'
            onClick={() => onChange(t.id)}
            className={[
              'rounded-xl border px-3 py-2 text-sm transition',
              active ? 'font-semibold' : 'opacity-80 hover:opacity-100',
            ].join(' ')}
          >
            {t.name}
          </button>
        );
      })}
    </div>
  );
}
