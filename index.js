const API_KEY = process.env.LUNARCRUSH_API_KEY;

async function getTopicData(keyword) {
  const res = await fetch(
    `https://lunarcrush.com/api4/public/topic/${encodeURIComponent(keyword)}/v1`,
    { headers: { Authorization: `Bearer ${API_KEY}` } }
  );
  return res.json();
}

async function getTopicPosts(keyword) {
  const res = await fetch(
    `https://lunarcrush.com/api4/public/topic/${encodeURIComponent(keyword)}/posts/v1`,
    { headers: { Authorization: `Bearer ${API_KEY}` } }
  );
  return res.json();
}

async function main() {
  const topic = await getTopicData("tariffs");

  console.log(`\nTARIFFS - Social Intelligence Report`);
  console.log(`${"=".repeat(50)}`);
  console.log(`Total posts (24h):    ${topic.data?.num_posts?.toLocaleString()}`);
  console.log(`Total engagements:    ${topic.data?.interactions?.toLocaleString()}`);
  console.log(`Sentiment:            ${topic.data?.sentiment}% bullish`);
  console.log(`Contributors:         ${topic.data?.num_contributors?.toLocaleString()}`);

  const posts = await getTopicPosts("tariffs");

  console.log(`\nTop Posts Right Now:`);
  for (const post of (posts.data || []).slice(0, 5)) {
    const platform = post.network || "unknown";
    const engagement = post.interactions_total?.toLocaleString() || "0";
    const text = (post.body || post.title || "").slice(0, 100);
    console.log(`  [${platform}] ${engagement} engagements: ${text}...`);
  }
}

main();
