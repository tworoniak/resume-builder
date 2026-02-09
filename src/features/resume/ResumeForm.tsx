import { useMemo, useState } from 'react';
import { useFieldArray, useFormContext } from 'react-hook-form';
import type { ResumeData } from '../../types/resume';

function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <label className='block'>
      <div className='mb-1 text-xs font-semibold opacity-70'>{label}</div>
      {children}
      {hint ? <div className='mt-1 text-xs opacity-60'>{hint}</div> : null}
    </label>
  );
}

function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={[
        'w-full rounded-xl border px-3 py-2 text-sm outline-none',
        'focus:ring-2 focus:ring-black/10',
      ].join(' ')}
    />
  );
}

function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={[
        'w-full rounded-xl border px-3 py-2 text-sm outline-none',
        'focus:ring-2 focus:ring-black/10',
      ].join(' ')}
    />
  );
}

function ErrorText({ message }: { message?: string }) {
  if (!message) return null;
  return <div className='mt-1 text-xs text-red-600'>{message}</div>;
}

export default function ResumeForm() {
  const {
    register,
    control,
    formState: { errors },
    getValues,
    setValue,
  } = useFormContext<ResumeData>();

  const xp = useFieldArray({ control, name: 'experience' });

  const [skillDraft, setSkillDraft] = useState('');
  const skills = getValues('skills') ?? [];

  const skillError = useMemo(() => {
    const e = errors.skills;
    return Array.isArray(e) ? e[0]?.message : (e as any)?.message;
  }, [errors.skills]);

  function addSkill() {
    const next = skillDraft.trim();
    if (!next) return;
    if (skills.map((s) => s.toLowerCase()).includes(next.toLowerCase())) {
      setSkillDraft('');
      return;
    }
    setValue('skills', [...skills, next], {
      shouldDirty: true,
      shouldValidate: true,
    });
    setSkillDraft('');
  }

  function removeSkill(index: number) {
    const next = [...skills];
    next.splice(index, 1);
    setValue('skills', next, { shouldDirty: true, shouldValidate: true });
  }

  return (
    <div className='space-y-6'>
      <div className='rounded-2xl border p-4'>
        <div className='mb-3 text-sm font-semibold'>Basics</div>

        <div className='grid grid-cols-1 gap-3 md:grid-cols-2'>
          <div>
            <Field label='Name'>
              <TextInput
                placeholder='Thomas Woroniak'
                {...register('basics.name')}
              />
              <ErrorText message={errors.basics?.name?.message} />
            </Field>
          </div>

          <div>
            <Field label='Title'>
              <TextInput
                placeholder='Senior Front-End Developer'
                {...register('basics.title')}
              />
            </Field>
          </div>

          <div>
            <Field label='Email'>
              <TextInput
                placeholder='you@email.com'
                {...register('basics.email')}
              />
              <ErrorText message={errors.basics?.email?.message} />
            </Field>
          </div>

          <div>
            <Field label='Phone'>
              <TextInput
                placeholder='(555) 555-5555'
                {...register('basics.phone')}
              />
            </Field>
          </div>

          <div>
            <Field label='Location'>
              <TextInput
                placeholder='Kansas City, MO'
                {...register('basics.location')}
              />
            </Field>
          </div>

          <div>
            <Field label='Website'>
              <TextInput
                placeholder='https://your-site.com'
                {...register('basics.website')}
              />
            </Field>
          </div>

          <div className='md:col-span-2'>
            <Field label='Summary' hint='2–4 lines that sell you.'>
              <TextArea
                rows={4}
                placeholder='Impact, strengths, and what you’re looking for…'
                {...register('basics.summary')}
              />
            </Field>
          </div>
        </div>
      </div>

      <div className='rounded-2xl border p-4'>
        <div className='mb-3 flex items-center justify-between gap-3'>
          <div className='text-sm font-semibold'>Skills</div>
          <div className='text-xs opacity-60'>{skills.length} skills</div>
        </div>

        <div className='flex gap-2'>
          <TextInput
            value={skillDraft}
            onChange={(e) => setSkillDraft(e.target.value)}
            placeholder='React, TypeScript, WCAG, Performance…'
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addSkill();
              }
            }}
          />
          <button
            type='button'
            onClick={addSkill}
            className='rounded-xl border px-3 py-2 text-sm font-semibold'
          >
            Add
          </button>
        </div>
        <ErrorText message={skillError} />

        {skills.length ? (
          <div className='mt-3 flex flex-wrap gap-2'>
            {skills.map((s, i) => (
              <button
                key={`${s}-${i}`}
                type='button'
                onClick={() => removeSkill(i)}
                className='rounded-full border px-3 py-1 text-xs opacity-90 hover:opacity-100'
                title='Remove'
              >
                {s} <span className='opacity-60'>×</span>
              </button>
            ))}
          </div>
        ) : (
          <div className='mt-3 text-xs opacity-60'>
            Add a few skills to start.
          </div>
        )}
      </div>

      <div className='rounded-2xl border p-4'>
        <div className='mb-3 flex items-center justify-between'>
          <div className='text-sm font-semibold'>Experience</div>
          <button
            type='button'
            onClick={() =>
              xp.append({
                company: '',
                role: '',
                location: '',
                start: '',
                end: '',
                highlights: [],
              })
            }
            className='rounded-xl border px-3 py-2 text-sm font-semibold'
          >
            Add role
          </button>
        </div>

        <div className='space-y-4'>
          {xp.fields.map((field, index) => {
            const base = `experience.${index}` as const;
            const e = errors.experience?.[index];

            return (
              <div key={field.id} className='rounded-2xl border p-4'>
                <div className='mb-3 flex items-center justify-between'>
                  <div className='text-sm font-semibold opacity-90'>
                    Role #{index + 1}
                  </div>
                  <button
                    type='button'
                    onClick={() => xp.remove(index)}
                    className='text-xs opacity-70 hover:opacity-100'
                  >
                    Remove
                  </button>
                </div>

                <div className='grid grid-cols-1 gap-3 md:grid-cols-2'>
                  <Field label='Company'>
                    <TextInput {...register(`${base}.company`)} />
                    <ErrorText message={e?.company?.message} />
                  </Field>

                  <Field label='Role / Title'>
                    <TextInput {...register(`${base}.role`)} />
                    <ErrorText message={e?.role?.message} />
                  </Field>

                  <Field label='Location'>
                    <TextInput {...register(`${base}.location`)} />
                  </Field>

                  <div className='grid grid-cols-2 gap-3'>
                    <Field label='Start'>
                      <TextInput
                        placeholder='Jan 2023'
                        {...register(`${base}.start`)}
                      />
                      <ErrorText message={e?.start?.message} />
                    </Field>
                    <Field label='End'>
                      <TextInput
                        placeholder='Present'
                        {...register(`${base}.end`)}
                      />
                    </Field>
                  </div>

                  <div className='md:col-span-2'>
                    <Field
                      label='Highlights (one per line)'
                      hint='Keep them impact-driven: shipped, improved, reduced, increased…'
                    >
                      <TextArea
                        rows={4}
                        placeholder={`Example:\n• Improved Lighthouse performance from 62 → 93\n• Built reusable component library\n• Reduced bundle size by 18%`}
                        value={(getValues(`${base}.highlights`) ?? []).join(
                          '\n',
                        )}
                        onChange={(e) => {
                          const lines = e.target.value
                            .split('\n')
                            .map((s) => s.replace(/^•\s?/, '').trim())
                            .filter(Boolean);
                          setValue(`${base}.highlights`, lines, {
                            shouldDirty: true,
                          });
                        }}
                      />
                    </Field>
                  </div>
                </div>
              </div>
            );
          })}

          {!xp.fields.length ? (
            <div className='text-xs opacity-60'>
              Add at least one role to make the resume feel real.
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
