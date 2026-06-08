import "reflect-metadata";
import { Service, Container, Inject } from "typedi";

interface NewsSource {
  fetchArticles(): Promise<string[]>;
}

@Service("NewsSource")
class RSSFeedSource implements NewsSource {
  async fetchArticles(): Promise<string[]> {
    return ["RSS: Article 1", "RSS: Article 2"];
  }
}


@Service("NewsSource")
class APISource implements NewsSource {
  async fetchArticles(): Promise<string[]> {
    return ["API: Article A", "API: Article B"];
  }
}

class MockSource implements NewsSource {
  async fetchArticles(): Promise<string[]> {
    return ["Mock Article 1", "Mock Article 2"];
  }
}


@Service()
class NewsAggregator {
  constructor(
    @Inject("NewsSource") private source: NewsSource
  ) {}

  async getLatestArticles() {
    const articles = await this.source.fetchArticles();
    articles.forEach(article => console.log(article));
  }
}

Container.set("NewsSource", new RSSFeedSource());
const rssAggregator = Container.get(NewsAggregator);
rssAggregator.getLatestArticles();

Container.set("NewsSource", new APISource());
const apiAggregator = Container.get(NewsAggregator);
apiAggregator.getLatestArticles();

Container.set("NewsSource", new MockSource());
const testAggregator = Container.get(NewsAggregator);
testAggregator.getLatestArticles();
