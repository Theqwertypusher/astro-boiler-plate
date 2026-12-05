import TextInput from '@/components/atoms/TextInput';

interface FormFieldProps {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'tel';
  autoComplete?: string;
  required?: boolean;
  multiline?: boolean;
  hint?: string;
  error?: string | undefined;
}

export default function FormField(props: FormFieldProps) {
  const id = `field-${props.name}`;
  const errorId = `${id}-error`;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {props.label}
        {props.hint ? <span className="ml-1 font-normal text-muted">{props.hint}</span> : null}
      </label>
      <TextInput
        id={id}
        name={props.name}
        type={props.type ?? 'text'}
        autoComplete={props.autoComplete ?? 'off'}
        required={props.required ?? false}
        multiline={props.multiline ?? false}
        invalid={props.error !== undefined}
        describedBy={props.error ? errorId : undefined}
      />
      {props.error ? (
        <p id={errorId} className="text-sm text-red-700">
          {props.error}
        </p>
      ) : null}
    </div>
  );
}
