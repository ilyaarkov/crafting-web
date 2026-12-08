import { Link } from 'react-router';

export const introduction = (
  <>
    <p>You can start a business today with almost no upfront spending on digital infrastructure. Social media, messaging apps, marketplaces, and online maps let you tell people about your products, find customers, and make sales without a website of your own.</p>
    <p>So why invest in building a website if your business already works without one?</p>
    <p>To answer that, it helps to look at the jobs a website can do that your social channels do differently, or cannot do at all.</p>
  </>
);

export const sections = [
  {
    id: 'sales-channel',
    title: '1. A sales channel you control',
    content: (
      <>
        <p>Run your business entirely on social media or marketplaces and you have to play by someone else’s rules. Algorithms change, organic reach fluctuates, advertising gets more expensive, and the way you can reach your audience may change without warning.</p>
        <p>A website of your own reduces that dependence.</p>
        <p>You decide how to present your product, what information customers see, how they buy, and what to try if you want more visitors to become customers.</p>
        <p>People can reach your site from several places:</p>
        <ul>
          <li>search engines;</li>
          <li>social media;</li>
          <li>search ads and targeted ads;</li>
          <li>referrals and partner publications;</li>
          <li>Google Maps and online directories;</li>
          <li>AI-powered search tools.</li>
        </ul>
        <p>Keep the channels that already work. A website can give them a common destination where people can buy, book, send an enquiry, or ask for a consultation.</p>
        <p>Putting a website online will not bring in customers by itself. It does give you a place to build and improve the way you sell.</p>
      </>
    ),
  },
  {
    id: 'search-visibility',
    title: '2. Helping people find your business online',
    content: (
      <>
        <p>Imagine two small furniture workshops. Both do good work, have strong reviews, and post regularly on social media. One also has a website with a catalogue, examples of past work, delivery terms, a price calculator, and customer reviews.</p>
        <p>When someone searches for “custom wooden furniture”, the workshop with a website has another chance to be found.</p>
        <p>That is an important difference between search and social media: the person already knows what they need and is actively looking for someone who can provide it.</p>
        <p>Social media can get someone interested in a product in the first place. Search can put your business in front of them when they are ready to look for it.</p>
        <p><a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=en" hrefLang="en">Google</a> can index your pages and show them for relevant queries, bringing in people who are already interested in what you offer.</p>
        <h3>SEO and GEO: how search is changing</h3>
        <p>Alongside traditional search engines, people are increasingly turning to AI tools to find products, services, and recommendations.</p>
        <p>Two kinds of optimisation are relevant here:</p>
        <ul>
          <li><strong><a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=en" hrefLang="en">SEO (Search Engine Optimization)</a></strong> helps make your website more visible in search engines.</li>
          <li><strong><a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide?hl=en" hrefLang="en">GEO (Generative Engine Optimization)</a></strong> focuses on how visible information about your business is in answers from generative search engines and AI assistants.</li>
        </ul>
        <p>A potential customer might ask <a href="https://developers.openai.com/api/docs/bots#oai-searchbot">ChatGPT</a> to suggest specialists or compare offers instead of looking up dozens of businesses themselves.</p>
        <p>A publicly accessible website with useful, well-organised content can be one source these systems draw on.</p>
        <p>Neither SEO nor GEO guarantees a high ranking or a recommendation. A website gives you somewhere to work on your visibility over time and another way for people to discover your business.</p>
      </>
    ),
  },
  {
    id: 'customer-decisions',
    title: '3. Helping customers decide',
    content: (
      <>
        <p>Few people buy as soon as they hear about a business, especially when the product is expensive, the service is tailored, or the relationship is likely to be long-term.</p>
        <p>Customers want to understand what you offer, weigh up the benefits, see what you have done before, and get their questions answered.</p>
        <p>Without a website, much of this happens in private messages. You send photos, explain pricing, talk through the terms, and answer the same questions again.</p>
        <p>A well-organised website can take some of that work off your hands.</p>
        <p>You can put the following on it:</p>
        <ul>
          <li><Link to="/#specialization">detailed descriptions of your products and services</Link>;</li>
          <li><Link to="/portfolio">a portfolio and examples of past projects</Link>;</li>
          <li><Link to="/#reviews">customer reviews</Link>;</li>
          <li><Link to="/#pricing">pricing and terms of engagement</Link>;</li>
          <li>answers to frequently asked questions;</li>
          <li>expert articles and useful resources.</li>
        </ul>
        <p>That is useful for existing customers, too.</p>
        <p>When you launch a new service, you can send a link to its own page instead of writing a long message. Customers can look through the offer whenever it suits them.</p>
        <p>That saves both sides time and gives people room to make a decision without feeling pressured.</p>
      </>
    ),
  },
  {
    id: 'brand-trust',
    title: '4. Building a brand and earning trust',
    content: (
      <>
        <p>Your brand is the impression people form from dealing with your business. The name, logo, and visual style all play a part.</p>
        <p>On social media, your business sits inside the same interface as everyone else. Even excellent content has to fit the formats the platform offers.</p>
        <p>Your own website gives you more freedom.</p>
        <p>You can decide how your pages look and feel, tell the story behind the business, and show what makes your product different.</p>
        <p>This can be particularly useful if you are entering a market, serving customers at a higher price point, or trying to stand out from competitors.</p>
        <p>A website alone is no proof that a company is reliable. Clear, current information gives potential customers a better basis for judging who they are dealing with.</p>
        <p>Your domain also gives you a stable address to share, no matter which social platforms are popular.</p>
      </>
    ),
  },
  {
    id: 'marketing-funnels',
    title: '5. Creating sales pages and marketing funnels',
    content: (
      <>
        <p>One of the most useful things you can do with a website is build separate pages for different products, services, or customer groups.</p>
        <p>Say a photographer offers family portraits, weddings, and commercial shoots.</p>
        <p>People looking for each of those services want different things and make their decisions on different grounds.</p>
        <p>Rather than sending everyone to the same social profile, the photographer can give each service its own page, with relevant work, terms, and offers.</p>
        <p>That makes the path to becoming a customer easier to follow:</p>
        <ol>
          <li>Discover the business through an ad, search, or social media.</li>
          <li>Open the page for the service you are interested in.</li>
          <li>Review what is included and look at examples of past work.</li>
          <li>Book, buy, or send an enquiry.</li>
        </ol>
        <p>With analytics, you can see which sources bring visitors, which offers draw interest, and where people tend to leave.</p>
        <p>That gives you data to work with when deciding what to change, alongside your own judgement.</p>
      </>
    ),
  },
  {
    id: 'ecommerce',
    title: '6. Ecommerce and business automation',
    content: (
      <>
        <p>If you sell physical or digital products, your website can serve as a complete online shop.</p>
        <p>Customers can browse and compare products, choose the options they want, place an order, and pay on their own.</p>
        <p>They can do all that even when you are offline.</p>
        <p>Depending on how your business works, the site could also handle:</p>
        <ul>
          <li>online appointments and reservations;</li>
          <li>automated order processing;</li>
          <li>CRM integrations;</li>
          <li>customer accounts;</li>
          <li>loyalty programmes;</li>
          <li>product catalogue management;</li>
          <li>automatic notifications.</li>
        </ul>
        <p>Features like these become useful when the customer base grows and handling orders by hand starts taking up too much of your day.</p>
        <p>A full online shop or a complex automation system is not always necessary. A simple catalogue with an order form may do the job at a lower cost.</p>
      </>
    ),
  },
  {
    id: 'when-to-wait',
    title: 'When can a business do without a website?',
    content: (
      <>
        <p>Even with those advantages, a website is not always the first thing to invest in.</p>
        <p>If you are still testing an idea, figuring out who will buy, or changing what you offer, social media and direct conversations with customers may be a better place to start.</p>
        <p>A website can also wait if:</p>
        <ul>
          <li>referrals already keep you fully booked;</li>
          <li>you do not plan to grow your customer base;</li>
          <li>the platforms you use already meet your needs;</li>
          <li>the product has not been tested in the market;</li>
          <li>paying for development would put more important operating expenses at risk.</li>
        </ul>
        <p>In those cases, start by testing demand, defining your offer, and finding out what customers need.</p>
        <p>You may not need a website today and still find it useful later.</p>
        <p>As the business grows, the workload changes and you may need to reach customers in different ways. The tools you started with can turn into a constraint.</p>
      </>
    ),
  },
  {
    id: 'is-it-time',
    title: 'How do you know it is time to build a website?',
    content: (
      <>
        <p>Try answering a few questions:</p>
        <ul>
          <li>Can potential customers find you without knowing your business name?</li>
          <li>How much time do you spend answering the same questions?</li>
          <li>Can customers explore your offer without having to contact you?</li>
          <li>How much of your business depends on a single third-party platform?</li>
          <li>Can you tell which of your advertising campaigns are working?</li>
          <li>Could you take on more customers without taking on just as much extra manual work?</li>
        </ul>
        <p>Your answers can help you decide whether you need a website and what it would have to do.</p>
        <p>A single page may be enough. Or you may need several service pages, a product catalogue, or a full online shop.</p>
      </>
    ),
  },
  {
    id: 'long-term-asset',
    title: 'A website as a long-term business asset',
    content: (
      <>
        <p>A website is an asset you can build on as your business grows.</p>
        <p>You can add new services, publish useful articles, improve how people buy, automate more of the routine work, and make more of your pages discoverable in search.</p>
        <p>Set aside time and money for upkeep, including keeping the information current. What makes a website valuable is how well it serves your business, regardless of how many pages it has or how much it cost to design and build.</p>
        <p>Instead of asking whether you need a website because your competitors have one, ask what your own website could do for your business.</p>
        <p>That is where development should start.</p>
        <p><strong>If you are not sure what kind of website would suit your business, we can look at what you need, review the tools you already use, and work out what would be worth building at this stage.</strong></p>
      </>
    ),
  },
];
