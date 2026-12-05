import { z } from 'zod';

export const leadSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(80),
  email: z.email('Please enter a valid email address').max(120),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^[0-9 ()+.-]*$/, 'Please enter a valid phone number')
    .optional()
    .transform((value) => (value === '' ? undefined : value)),
  message: z.string().trim().min(10, 'Please add a few details (10+ characters)').max(2000),
});

export type Lead = z.infer<typeof leadSchema>;
export type LeadFieldErrors = Partial<Record<keyof Lead, string>>;

export type LeadResult =
  | { status: 'sent' }
  | { status: 'invalid'; fieldErrors: LeadFieldErrors }
  | { status: 'rejected-bot' }
  | { status: 'send-failed' };

export interface LeadEmail {
  to: string;
  cc: string | undefined;
  from: string;
  replyTo: string;
  subject: string;
  text: string;
}

export interface LeadDeps {
  verifyHuman: (token: string) => Promise<boolean>;
  sendEmail: (email: LeadEmail) => Promise<void>;
  businessName: string;
  recipient: string;
  cc: string | undefined;
  from: string;
}

export interface LeadSubmission {
  fields: Record<string, unknown>;
  turnstileToken: string | undefined;
}

export async function submitLead(submission: LeadSubmission, deps: LeadDeps): Promise<LeadResult> {
  const parsed = leadSchema.safeParse(submission.fields);
  if (!parsed.success) {
    return { status: 'invalid', fieldErrors: toFieldErrors(parsed.error) };
  }

  const isHuman = submission.turnstileToken ? await deps.verifyHuman(submission.turnstileToken) : false;
  if (!isHuman) {
    return { status: 'rejected-bot' };
  }

  try {
    await deps.sendEmail(formatLeadEmail(parsed.data, deps));
    return { status: 'sent' };
  } catch {
    return { status: 'send-failed' };
  }
}

function formatLeadEmail(lead: Lead, deps: LeadDeps): LeadEmail {
  const lines = [
    `New lead from the ${deps.businessName} website`,
    '',
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    `Phone: ${lead.phone ?? 'not given'}`,
    '',
    'Message:',
    lead.message,
  ];
  return {
    to: deps.recipient,
    cc: deps.cc,
    from: deps.from,
    replyTo: lead.email,
    subject: `New website lead: ${lead.name}`,
    text: lines.join('\n'),
  };
}

function toFieldErrors(error: z.ZodError): LeadFieldErrors {
  const fieldErrors: LeadFieldErrors = {};
  for (const issue of error.issues) {
    const field = issue.path[0];
    if (isLeadField(field) && fieldErrors[field] === undefined) {
      fieldErrors[field] = issue.message;
    }
  }
  return fieldErrors;
}

function isLeadField(value: unknown): value is keyof Lead {
  return value === 'name' || value === 'email' || value === 'phone' || value === 'message';
}
