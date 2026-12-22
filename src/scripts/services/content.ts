// Approved deck §3. Full service lines stay in server-rendered disclosures. Build-time only: nothing here ships
// to the browser, so it can read the shared copy.
import { SERVICES } from '../../lib/copy';

export interface Service {
  id: 'setup' | 'opinion' | 'build' | 'workshop';
  name: string;
  price: string;
  slot: string;
  line: string;
  detail: string;
}

const [customApps] = SERVICES.menu;

export const services: readonly Service[] = [
  {
    id: 'build',
    name: customApps.name,
    price: customApps.price,
    slot: 'services-custom-builds',
    line: customApps.text,
    detail: '',
  },
  {
    id: 'setup',
    name: 'AI systems setup',
    price: 'from $300',
    slot: 'services-ai-systems-setup',
    line: 'One AI workflow or assistant, set up on the tools you already use. For example, a drafting assistant tied to your inbox, or a step that sorts incoming requests. Bigger setups are quoted before we start. If you want the AI to run locally or keep your data private, we set that up too, and you buy the hardware directly, at cost.',
    detail: '',
  },
  {
    id: 'opinion',
    name: 'Second opinion',
    price: '$250',
    slot: 'services-second-opinion',
    line: "Someone built you a small app or a critical flow, and you want to know if it holds up. We review one of them and send written findings in three days: what's solid, what's risky, and what we'd change.",
    detail: '',
  },
  {
    id: 'workshop',
    name: 'AI workshop',
    price: '$400',
    slot: 'services-ai-workshop',
    line: "Two hours for your team, up to ten people, built around the tools you already use. Bring the tasks your team repeats every week, and we work through where AI helps with them and where it doesn't.",
    detail: '',
  },
];

export const treatment = 'Deliverable diagram';
// One honest note per panel, in the footer.
export const note = 'Illustration · sample data';

export const label = 'More services';
export const heading = SERVICES.h2;
export const lede = SERVICES.intro;
export const after = {
  text: "Not sure which one you need? Start with the diagnostic and we'll point you to the right one.",
  cta: 'Request a free diagnostic',
  href: '#08-contact',
  moreLabel: 'More about the services',
  lead: 'Each of these is a small, scoped job, and you see the price first.',
  question: 'Which fits?',
  items: SERVICES.fits.map((f) => `${f.when}: ${f.then}`),
};

export const escapeHTML = (s: unknown): string =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string,
  );
