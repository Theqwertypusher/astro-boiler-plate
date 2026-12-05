import { defineSite } from '../lib/site';

export const site = defineSite({
  templateDemo: true,
  business: {
    name: 'Ridgeline Plumbing',
    tagline: 'Licensed plumbers for Front Range homes, on time and up front about price.',
    serviceArea: 'Denver metro',
    phone: '+1 (303) 555-0142',
  },
  url: 'https://ridgeline-plumbing.example.com',
  seo: {
    title: 'Ridgeline Plumbing | Denver Plumbers',
    description:
      'Fast, licensed plumbing repairs and installs across the Denver metro. Upfront quotes, same-week appointments, and a two-year workmanship guarantee.',
  },
  nav: [
    { label: 'Services', href: '#services' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    eyebrow: 'Serving the Denver metro',
    headline: 'Plumbing fixed right the first time',
    subheadline:
      'Leaks, water heaters, drains and remodel rough-ins, handled by licensed plumbers who quote before they start.',
    primaryCta: { label: 'Get a free quote', href: '#contact' },
    secondaryCta: { label: 'Call (303) 555-0142', href: 'tel:+13035550142' },
  },
  features: {
    heading: 'What we do',
    intro: 'One crew for the whole house, from a dripping faucet to a full repipe.',
    items: [
      {
        title: 'Water heaters',
        body: 'Tank and tankless installs, repairs and flushes, usually done the same day you call.',
      },
      {
        title: 'Leaks and repairs',
        body: 'We find the leak without tearing up more drywall than we have to, then fix it for good.',
      },
      {
        title: 'Drain cleaning',
        body: 'Kitchen, bath and main-line clogs cleared, with a camera inspection when it keeps coming back.',
      },
    ],
  },
  testimonials: {
    heading: 'What neighbors say',
    items: [
      {
        quote:
          'They showed up when they said they would, explained the options, and the price matched the quote exactly.',
        author: 'Sample review',
        detail: 'Replace with a real client review',
      },
    ],
  },
  faq: {
    heading: 'Questions',
    items: [
      {
        question: 'Do you charge for estimates?',
        answer: 'No. We quote every job before starting, and the quote is the price.',
      },
      {
        question: 'Are you licensed and insured?',
        answer: 'Yes. Every plumber on our crew is licensed in Colorado, and we carry full liability insurance.',
      },
      {
        question: 'How soon can you come out?',
        answer: 'Most repairs are scheduled within the week. Call for urgent leaks and we will fit you in.',
      },
    ],
  },
  ctaBanner: {
    heading: 'Ready to get it fixed?',
    body: 'Tell us what is going on and we will get back to you with a quote within one business day.',
    cta: { label: 'Request a quote', href: '#contact' },
  },
  contact: {
    heading: 'Request a quote',
    intro: 'Send a few details and we will reply within one business day.',
    successMessage: 'Thanks! Your request is in, and we will reply within one business day.',
    turnstileSiteKey: '1x00000000000000000000AA',
  },
  footer: {
    note: 'Licensed and insured in Colorado.',
  },
});
