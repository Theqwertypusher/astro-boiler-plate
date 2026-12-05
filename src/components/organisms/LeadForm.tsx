import { actions } from 'astro:actions';
import { useEffect, useState } from 'react';
import type { SubmitEvent } from 'react';
import Button from '@/components/atoms/Button';
import FormField from '@/components/molecules/FormField';
import type { LeadFieldErrors, LeadResult } from '@/lead';
import type { Site } from '@/lib/site';

const TURNSTILE_SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js';

type FormState =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'sent' }
  | { kind: 'invalid'; fieldErrors: LeadFieldErrors }
  | { kind: 'failed'; message: string };

interface LeadFormProps {
  content: Site['contact'];
}

function useTurnstileScript() {
  useEffect(() => {
    if (document.querySelector(`script[src="${TURNSTILE_SCRIPT}"]`)) {
      return;
    }
    const script = document.createElement('script');
    script.src = TURNSTILE_SCRIPT;
    script.async = true;
    document.head.append(script);
  }, []);
}

function toFormState(result: LeadResult): FormState {
  if (result.status === 'sent') {
    return { kind: 'sent' };
  }
  if (result.status === 'invalid') {
    return { kind: 'invalid', fieldErrors: result.fieldErrors };
  }
  if (result.status === 'rejected-bot') {
    return { kind: 'failed', message: 'Please complete the verification check and try again.' };
  }
  return { kind: 'failed', message: 'We could not send your message. Please try again or call us.' };
}

export default function LeadForm({ content }: LeadFormProps) {
  const [state, setState] = useState<FormState>({ kind: 'idle' });
  useTurnstileScript();

  async function handleSubmit(form: HTMLFormElement) {
    setState({ kind: 'submitting' });
    const { data, error } = await actions.submitLead(new FormData(form));
    setState(
      error
        ? { kind: 'failed', message: 'Something went wrong sending your message. Please try again.' }
        : toFormState(data),
    );
  }

  function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    void handleSubmit(event.currentTarget);
  }

  const fieldErrors = state.kind === 'invalid' ? state.fieldErrors : {};

  return (
    <section id="contact" className="py-20">
      <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
        <h2 className="font-display text-3xl font-bold tracking-tight text-balance text-ink sm:text-4xl">
          {content.heading}
        </h2>
        <p className="mt-4 text-lg text-muted">{content.intro}</p>
        {state.kind === 'sent' ? (
          <output className="block mt-8 rounded-card bg-brand-50 p-6 text-lg font-medium text-brand-900">
            {content.successMessage}
          </output>
        ) : (
          <form className="mt-8 grid gap-5" noValidate onSubmit={onSubmit}>
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField name="name" label="Name" autoComplete="name" required error={fieldErrors.name} />
              <FormField
                name="email"
                label="Email"
                type="email"
                autoComplete="email"
                required
                error={fieldErrors.email}
              />
            </div>
            <FormField
              name="phone"
              label="Phone"
              hint="(optional)"
              type="tel"
              autoComplete="tel"
              error={fieldErrors.phone}
            />
            <FormField name="message" label="How can we help?" multiline required error={fieldErrors.message} />
            <div className="cf-turnstile" data-sitekey={content.turnstileSiteKey} />
            {state.kind === 'failed' ? (
              <p role="alert" className="text-red-700">
                {state.message}
              </p>
            ) : null}
            <div>
              <Button type="submit" disabled={state.kind === 'submitting'}>
                {state.kind === 'submitting' ? 'Sending…' : 'Send message'}
              </Button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
