import { defineAction } from 'astro:actions';
import { env } from 'cloudflare:workers';
import { cloudflareEmailSender, submitLead, turnstileVerifier } from '@/lead';
import { site } from '@/site/content';

export const server = {
  submitLead: defineAction({
    accept: 'form',
    handler: async (formData, context) => {
      const turnstileToken = formData.get('cf-turnstile-response');
      return submitLead(
        {
          fields: {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone') ?? undefined,
            message: formData.get('message'),
          },
          turnstileToken: typeof turnstileToken === 'string' ? turnstileToken : undefined,
        },
        {
          verifyHuman: turnstileVerifier(env.TURNSTILE_SECRET, context.clientAddress),
          sendEmail: cloudflareEmailSender(env.EMAIL),
          businessName: site.business.name,
          recipient: env.LEAD_TO,
          cc: env.LEAD_CC || undefined,
          from: env.LEAD_FROM,
        },
      );
    },
  }),
};
