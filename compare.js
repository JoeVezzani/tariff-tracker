const API_KEY = process.env.LUNARCRUSH_API_KEY;

async function getTopicData(keyword) {
  const res = await fetch(
    `https://lunarcrush.com/api4/public/topic/${encodeURIComponent(keyword)}/v1`,
    { headers: { Authorization: `Bearer ${API_KEY}` } }
  );
  return res.json();
}

async function compareTariffImpact(tickers) {
  const results = [];

  for (const ticker of tickers) {
    const data = await getTopicData(ticker);
    results.push({
      ticker,
      sentiment: data.data?.sentiment,
      volume: data.data?.num_posts,
      engagements: data.data?.interactions,
    });
  }

  results.sort((a, b) => (a.sentiment || 0) - (b.sentiment || 0));

  console.log(`\nTariff Sentiment Impact by Company:\n`);
  for (const r of results) {
    const mood = r.sentiment < 40 ? "bearish" : r.sentiment < 60 ? "neutral" : "bullish";
    console.log(
      `  ${r.ticker.padEnd(10)} ${String(r.sentiment || "N/A").padEnd(12)} ${(r.volume || 0).toLocaleString().padEnd(15)} ${(r.engagements || 0).toLocaleString()} engagements  [${mood}]`
    );
  }
}

const tickers = process.argv.slice(2);
if (tickers.length === 0) {
  compareTariffImpact(["apple", "nike", "tesla", "walmart", "amazon"]);
} else {
  compareTariffImpact(tickers);
}
