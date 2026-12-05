import { describe, expect, test } from 'vite-plus/test';
import { submitLead } from './lead';
import type { LeadDeps, LeadEmail } from './lead';

function makeDeps(overrides: Partial<LeadDeps> = {}) {
  const sent: LeadEmail[] = [];
  const deps: LeadDeps = {
    verifyHuman: async () => true,
    sendEmail: async (email) => {
      sent.push(email);
    },
    businessName: 'Ridgeline Plumbing',
    recipient: 'owner@client.test',
    cc: 'dev@agency.test',
    from: 'website@client.test',
    ...overrides,
  };
  return { deps, sent };
}

const validFields = {
  name: 'Jamie Rivera',
  email: 'jamie@example.com',
  phone: '',
  message: 'Water heater is leaking from the bottom.',
};

describe('submitLead', () => {
  test('sends one email to the owner, cc the developer, reply-to the visitor', async () => {
    const { deps, sent } = makeDeps();

    const result = await submitLead({ fields: validFields, turnstileToken: 'token' }, deps);

    expect(result).toEqual({ status: 'sent' });
    expect(sent).toHaveLength(1);
    expect(sent[0]).toMatchObject({
      to: 'owner@client.test',
      cc: 'dev@agency.test',
      from: 'website@client.test',
      replyTo: 'jamie@example.com',
      subject: 'New website lead: Jamie Rivera',
    });
    expect(sent[0]?.text).toContain('Phone: not given');
    expect(sent[0]?.text).toContain('Water heater is leaking from the bottom.');
  });

  test('returns field errors and sends nothing when input is invalid', async () => {
    const { deps, sent } = makeDeps();

    const result = await submitLead(
      { fields: { name: 'J', email: 'not-an-email', message: 'short' }, turnstileToken: 'token' },
      deps,
    );

    expect(result.status).toBe('invalid');
    if (result.status === 'invalid') {
      expect(Object.keys(result.fieldErrors).toSorted()).toEqual(['email', 'message', 'name']);
    }
    expect(sent).toHaveLength(0);
  });

  test('rejects as a bot when the token is missing', async () => {
    const { deps, sent } = makeDeps();

    const result = await submitLead({ fields: validFields, turnstileToken: undefined }, deps);

    expect(result).toEqual({ status: 'rejected-bot' });
    expect(sent).toHaveLength(0);
  });

  test('rejects as a bot when verification fails', async () => {
    const { deps, sent } = makeDeps({ verifyHuman: async () => false });

    const result = await submitLead({ fields: validFields, turnstileToken: 'token' }, deps);

    expect(result).toEqual({ status: 'rejected-bot' });
    expect(sent).toHaveLength(0);
  });

  test('reports send-failed when the email provider throws', async () => {
    const { deps } = makeDeps({
      sendEmail: async () => {
        throw new Error('provider down');
      },
    });

    const result = await submitLead({ fields: validFields, turnstileToken: 'token' }, deps);

    expect(result).toEqual({ status: 'send-failed' });
  });
});
