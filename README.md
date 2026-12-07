# Aion Web Design

The website for Aion Web Design, a small web design business in Wrexham, North Wales.
Live at https://aionwebdesign.co.uk

## Pages

| File | Page |
|---|---|
| `index.html` | Homepage |
| `services.html` | Services |
| `trades-websites.html` | Websites for trades and sole traders |
| `taxi-websites.html` | Websites for taxi and private hire firms |
| `cafe-restaurant-websites.html` | Websites for cafés, restaurants and pubs |
| `professional-services-websites.html` | Websites for solicitors, dentists and professional practices |
| `faq.html` | Questions and answers (costs, timings, areas, Google Business Profile) |
| `pricing.html` | Prices and pricing questions |
| `work.html` | Example work |
| `about.html` | About Ben |
| `contact.html` | Contact details |
| `terms.html` | How we work with clients |
| `privacy.html` | Privacy notice |
| `404.html` | Shown when a page can't be found (hidden from search engines) |
| `styles.css` | Colours, fonts and layout for every page |
| `favicon.svg` | The small logo shown in browser tabs |
| `og-image.png` | The picture shown when someone shares a link to the site |
| `examples/corner-pantry/` | The practice café website (hidden from search engines) |
| `examples/maes-plumbing/` | The practice plumber website (hidden from search engines) |
| `examples/gwenfro-cars/` | The practice taxi firm website, with a demo booking form that sends nothing (hidden from search engines) |

## Files for search engines and hosting

| File | What it does |
|---|---|
| `sitemap.xml` | The list of pages for Google and Bing. Add any new page here. |
| `robots.txt` | Tells search engines and AI assistants (ChatGPT, Gemini, Claude, Perplexity and others) they may read the site, and where the sitemap is. |
| `llms.txt` | A plain-text summary of the business and its pages for AI assistants. |
| `_headers` | Security settings Cloudflare sends with every page (HTTPS only, no embedding in other sites, which files may load). |
| `CNAME` | Left over from GitHub Pages hosting. Not used any more, but harmless. |

## Hosting

The site is hosted on Cloudflare Pages (project `aion-web-design`). Every change saved to the `main` branch here goes live automatically within a minute or two. The domain's DNS (including the Zoho email records) is managed in Cloudflare, not Namecheap.

Cloudflare serves clean addresses, so `pricing.html` opens as `/pricing`. The canonical links, sitemap and internal links all use the clean addresses (for example `/pricing`), so links between pages only work on Cloudflare (live or a branch preview), not by double-clicking the files.

`functions/_middleware.js` sends anyone on `aion-web-design.pages.dev` to `aionwebdesign.co.uk`, so there's only one copy of the site for search engines. Branch previews still work.

## Making changes

- **Words:** edit the page's `.html` file. The header and footer appear on every page, so a change there needs making in each file.
- **Colours and fonts:** change the values at the top of `styles.css`.
- **Café menu:** the dishes and prices are in `examples/corner-pantry/script.js`, with a copy in `examples/corner-pantry/index.html` that shows if JavaScript is switched off. Change both.
- **New page:** copy an existing page, change its title, description and canonical link, add it to the footer links on every page, and add it to `sitemap.xml`.

## Search Console

The domain is verified in Google Search Console using a TXT record in Namecheap that starts with `google-site-verification=`. Don't delete that record.
