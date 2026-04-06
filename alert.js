const fs = require("fs");
const STATE_FILE = "./sentiment_state.json";

const API_KEY = process.env.LUNARCRUSH_API_KEY;

async function getTopicData(keyword) {
  const res = await fetch(
    `https://lunarcrush.com/api4/public/topic/${encodeURIComponent(keyword)}/v1`,
    { headers: { Authorization: `Bearer ${API_KEY}` } }
  );
  return res.json();
}

function loadState() {
  try { return JSON.parse(fs.readFileSync(STATE_FILE)); }
  catch { return {}; }
}

function saveState(state) {
  fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));
}

async function checkForShifts(keywords) {
  const state = loadState();

  for (const keyword of keywords) {
    const data = await getTopicData(keyword);
    const current = data.data?.sentiment;
    const previous = state[keyword]?.sentiment;

    if (previous && Math.abs(current - previous) > 10) {
      const direction = current > previous ? "UP" : "DOWN";
      console.log(
        `ALERT: "${keyword}" sentiment shifted ${direction} ` +
        `(${previous}% -> ${current}%, change: ${current - previous > 0 ? "+" : ""}${current - previous}%)`
      );
    } else if (previous) {
      console.log(`"${keyword}": ${current}% (no significant change from ${previous}%)`);
    } else {
      console.log(`"${keyword}": ${current}% (first reading, baseline set)`);
    }

    state[keyword] = { sentiment: current, timestamp: new Date().toISOString() };
  }

  saveState(state);
}

const keywords = process.argv.slice(2);
if (keywords.length === 0) {
  checkForShifts(["tariffs", "trade war", "apple", "tesla", "nvidia"]);
} else {
  checkForShifts(keywords);
}
