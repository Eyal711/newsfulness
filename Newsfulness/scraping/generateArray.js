import axios from 'axios';
import * as cheerio from 'cheerio';
import fs from 'fs';

const BASE_URLS = [
  "https://www.npr.org/sections/news/",
  "https://www.npr.org/sections/politics/",
  "https://www.npr.org/sections/world/",
  "https://www.npr.org/sections/technology/",
  "https://www.npr.org/sections/science/",
  "https://www.npr.org/sections/health/",
  "https://www.npr.org/sections/arts/"
];

const articleUrlRegex = /^https:\/\/www\.npr\.org\/\d{4}\/\d{2}\/\d{2}\/[a-z0-9\-]+/;

const scrapeArticleUrls = async (baseUrls, maxPages = 5, delayMs = 1500) => {
  const urls = new Set();

  for (const section of baseUrls) {
    for (let page = 1; page <= maxPages; page++) {
      const url = `${section}?page=${page}`;
      console.log(`Scraping: ${url}`);
      try {
        const res = await axios.get(url);
        const $ = cheerio.load(res.data);
        $('a').each((_, el) => {
          const href = $(el).attr('href');
          if (href && articleUrlRegex.test(href)) {
            urls.add(href);
          }
        });
      } catch (err) {
        console.error(`❌ Error scraping ${url}: ${err.message}`);
      }

      await new Promise(resolve => setTimeout(resolve, delayMs));
    }
  }

  return Array.from(urls).sort();
};

const main = async () => {
  const urls = await scrapeArticleUrls(BASE_URLS, 10);
  fs.writeFileSync('npr_articles.txt', urls.join('\n'), 'utf-8');
  console.log(`✅ Done. Collected ${urls.length} article URLs into 'npr_articles.txt'`);
};

main();
