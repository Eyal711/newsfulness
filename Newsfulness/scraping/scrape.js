import axios from "axios";
import unfluff from "unfluff";
import { sendArticleToHasura } from "./sendToHasura.js";
import { parse } from "graphql";
import { categorizeArticle } from "./categorization/categorizeArticle.js";

const urls = [
  "https://www.npr.org/2025/05/27/nx-s1-5106845/isis-syria-terrorism-detention-camps"
];

const scrape = async (articleUrls) => {
  for (const url of articleUrls) {
    const res = await axios.get(url);
    const parsed = unfluff(res.data);

    const categories = await categorizeArticle(
      parsed.title + " " + parsed.text
    );

    const articleDetails = {
      title: parsed.title,
      content: parsed.text,
      date: parsed.date,
      publisher: parsed.publisher,
      url: url,
      image: parsed.image,
      categories,
    };

    await sendArticleToHasura(articleDetails);
    console.log(`✅ Sent: ${articleDetails.title}`);
  }
};

scrape(urls);
