export type Affiliate = {
  slug: string;
  name: string;
  description: string;
  href: string;
  ctaLabel: string;
  code?: string;
  discount?: string;
  instructions?: string;
};

/** Amazon Associates store tracking ID (amazon.ca). */
export const AMAZON_ASSOCIATES_TAG = 'jessicaroch0c-20';

export const AMAZON_AUTHOR_STORE =
  'https://www.amazon.ca/stores/Jessica-Rocha/author/B08Q3XDPJF';

/** Append (or replace) the Associates `tag` on an Amazon URL. */
export function withAmazonTag(url: string, tag = AMAZON_ASSOCIATES_TAG): string {
  const parsed = new URL(url);
  if (!/\.amazon\.(ca|com|co\.uk)$/i.test(parsed.hostname)) return url;
  parsed.searchParams.set('tag', tag);
  return parsed.toString();
}

export const AMAZON_AUTHOR_STORE_AFFILIATE = withAmazonTag(AMAZON_AUTHOR_STORE);

export const affiliates: Affiliate[] = [
  {
    slug: 'galatea',
    name: 'Galatea',
    description: 'App subscription 20% off if you are looking at subscribing.',
    href: 'https://galatea.com/en/p/subscription?coupon=rocha20',
    ctaLabel: 'Get 20% off',
    code: 'rocha20',
    discount: '20% off',
  },
  {
    slug: 'poshmark',
    name: 'Poshmark',
    description: 'New accounts can get Posh Credit when signing up with this invite code.',
    href: 'https://poshmark.ca/signup?refcode=JESSICAROCHA821',
    ctaLabel: 'Create a Poshmark account',
    code: 'JESSICAROCHA821',
    instructions:
      'When you create your account, open “Have an invite code?” and enter the code below. It only works for new accounts at signup.',
  },
  {
    slug: 'the-barbarian',
    name: 'The Barbarian',
    description: '10% off at The Barbarian — a family-run gift shop.',
    href: 'https://thebarbarian.ca/discount/JessicaRocha10%25',
    ctaLabel: 'Shop The Barbarian',
    code: 'JessicaRocha10%',
    discount: '10% off',
    instructions: 'Enter this code at checkout if it is not already applied.',
  },
  {
    slug: 'amazon',
    name: 'Amazon',
    description: 'Shop Jessica’s books on Amazon — using this link supports her through Amazon Associates.',
    href: AMAZON_AUTHOR_STORE_AFFILIATE,
    ctaLabel: 'Shop on Amazon',
  },
];
