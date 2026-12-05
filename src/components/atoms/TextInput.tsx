const fieldClass =
  'w-full rounded-button border border-slate-300 bg-white px-4 py-3 text-base text-ink placeholder:text-muted focus:border-brand-600 aria-invalid:border-red-600';

interface TextInputProps {
  id: string;
  name: string;
  type?: 'text' | 'email' | 'tel';
  autoComplete?: string;
  required?: boolean;
  multiline?: boolean;
  describedBy?: string | undefined;
  invalid?: boolean;
}

export default function TextInput(props: TextInputProps) {
  const shared = {
    id: props.id,
    name: props.name,
    required: props.required ?? false,
    'aria-invalid': props.invalid ?? false,
    ...(props.describedBy ? { 'aria-describedby': props.describedBy } : {}),
    className: fieldClass,
  };
  if (props.multiline) {
    return <textarea {...shared} rows={5} />;
  }
  return <input {...shared} type={props.type ?? 'text'} autoComplete={props.autoComplete ?? 'off'} />;
}
