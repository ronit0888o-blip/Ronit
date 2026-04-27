export type Category = 'Stocks' | 'Crypto' | 'Business News';

export interface Post {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: Category;
  date: string;
  trending?: boolean;
  content: {
    whatHappened: string;
    reasons: string[];
    whatItMeans: string;
    analogy: string;
    conclusion: string;
  };
  image: string;
}

export const posts: Post[] = [
  {
    id: '1',
    slug: 'reliance-shares-dip',
    title: 'Why Reliance shares dropped today?',
    summary: 'Reliance Industries saw a dip today after its big quarterly results. Let\'s see why.',
    category: 'Stocks',
    date: '2026-04-27',
    trending: true,
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/69/Mukesh_Ambani.jpg',
    content: {
      whatHappened: 'Reliance Industries (RIL) shares fell by over 1% today after the company announced its profit for the last three months.',
      reasons: [
        'Quarterly profit fell by 13% compared to last year, missing what the experts expected.',
        'Market was worried about lower margins (the extra money they keep after costs).',
        'Even though a dividend was announced, it wasn\'t enough to keep the market excited.'
      ],
      whatItMeans: 'For beginners, it means that even a giant like Reliance can have a "slow quarter." Investors decided to wait and see instead of buying more.',
      analogy: 'Imagine a top student who usually gets 95% marks but gets 82% this time. They are still a great student, but everyone expected a bit more, so the cheering was a bit less!',
      conclusion: 'The market is still positive on Reliance long-term, but today was just a small speed bump.'
    }
  },
  {
    id: '2',
    slug: 'bitcoin-records-79k',
    title: 'Why Bitcoin touched $79,000 today?',
    summary: 'Bitcoin hit an 11-week high today as the big 2026 conference began. Let\'s see why.',
    category: 'Crypto',
    date: '2026-04-27',
    trending: true,
    image: 'https://bitcoin.org/img/icons/opengraph.png?1705658742',
    content: {
      whatHappened: 'Bitcoin price zoomed up to touch $79,000 today, reaching its highest level in nearly 3 months.',
      reasons: [
        'Massive excitement as the "Bitcoin 2026" conference opened in Las Vegas.',
        'Huge amounts of institutional money flowing in via Bitcoin ETFs.',
        'Positive talks about pro-crypto laws and easing global tensions.',
        'Big players like Michael Saylor repeating their strong belief in Bitcoin.'
      ],
      whatItMeans: 'In simple terms, the "Big Players" (Institutions) are buying more Bitcoin than what is available to sell, making the price go up fast.',
      analogy: 'Imagine a world-famous artist starts a new exhibition. Suddenly, everyone wants their paintings, but there are only a few left. Naturally, the price of every painting jumps up!',
      conclusion: 'The party has just started for Bitcoin believers today.'
    }
  },
  {
    id: '3',
    slug: 'tata-motors-rally',
    title: 'Why Tata Motors is zooming today?',
    summary: 'Tata Motors shares jumped by over 3% today, crossing a key level. Here is the logic.',
    category: 'Stocks',
    date: '2026-04-27',
    trending: true,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Bombay_House_entrance.jpg/1200px-Bombay_House_entrance.jpg',
    content: {
      whatHappened: 'Tata Motors share price rose by more than 3% today, making it one of the top gainers in the Nifty 50 index.',
      reasons: [
        'Positive momentum in the global automotive sector.',
        'Strong sales expectations for its luxury brand, Jaguar Land Rover (JLR).',
        'Continued growth in its electric vehicle (EV) market share in India.'
      ],
      whatItMeans: 'For beginners, it means the market is happy with the company\'s plans to sell more high-end cars and electric vehicles across the world.',
      analogy: 'Imagine you own the most popular toy shop in town and you just announced you\'ll be selling extra-special flying cars next month—everyone wants to buy a piece of your shop now!',
      conclusion: 'Investors are betting big on Tata\'s future in the global car market.'
    }
  },
  {
    id: '4',
    slug: 'zomato-fee-hike',
    title: 'Why Zomato shared jumped today?',
    summary: 'Zomato shares zoomed up today as the company found a new way to earn one extra "paisa" from every order.',
    category: 'Stocks',
    date: '2026-04-27',
    trending: true,
    image: 'https://upload.wikimedia.org/wikipedia/commons/5/52/Deepinder_Goyal.png',
    content: {
      whatHappened: 'Zomato shares rose by over 4% today, becoming one of the top gainers. Investors are happy with some bold decisions taken by the "Food King".',
      reasons: [
        'Zomato raised its platform fee to ₹14.9 per order. A small hike for us, but a massive profit for them!',
        'Its grocery wing, Blinkit, is finally making money (EBITDA-positive), which is a huge deal.',
        'Big market experts (brokerages like JM Financial) see a massive 80% upside in the stock.',
        'The company dropped a controversial pricing rule, making it easier for restaurants to work with them.'
      ],
      whatItMeans: 'For beginners, it means Zomato is turning into a disciplined business that knows how to make profits from both food and groceries.',
      analogy: 'Imagine your local vegetable seller starts charging ₹10 for the carry bag. You might be annoyed, but since everyone pays it, he suddenly has enough money to buy a second truck!',
      conclusion: 'Zomato is proving that delivery is a very profitable game if played right.'
    }
  }
];
