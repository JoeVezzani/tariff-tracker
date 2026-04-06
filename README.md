# Tariff Impact Tracker

Track real-time social sentiment around tariffs, trade wars, and affected companies using the [LunarCrush](https://lunarcrush.com) API.

Pulls from 50M+ social posts per hour across X, Reddit, TikTok, YouTube, Instagram, and 10K+ news sources.

## Quick Start

```bash
git clone https://github.com/LunarCrush/tariff-tracker.git
cd tariff-tracker
```

Grab an API key at [lunarcrush.com/developers](https://lunarcrush.com/developers).

```bash
# Social intelligence report on tariffs
LUNARCRUSH_API_KEY=your_key node index.js

# Compare sentiment across companies
LUNARCRUSH_API_KEY=your_key node compare.js apple nike tesla walmart amazon

# Set up sentiment shift alerts (run on a cron)
LUNARCRUSH_API_KEY=your_key node alert.js tariffs "trade war" apple tesla nvidia
```

## What you get

**index.js** - Full social intelligence report: post volume, engagements, sentiment, top viral posts driving the conversation.

**compare.js** - Side-by-side sentiment comparison for any list of companies or topics. Pass tickers as arguments or defaults to Apple, Nike, Tesla, Walmart, Amazon.

**alert.js** - Tracks sentiment over time and alerts when it shifts more than 10%. Run hourly via cron to catch moves early.

## Cron setup

```bash
# Check every hour for sentiment shifts
0 * * * * cd /path/to/tariff-tracker && LUNARCRUSH_API_KEY=your_key node alert.js >> alerts.log
```

## Blog post

Full walkthrough: [I Built a Tariff Impact Tracker That Shows What the Internet Actually Thinks](https://dev.to/vibeyboy2119/i-built-a-tariff-impact-tracker-that-shows-what-the-internet-actually-thinks-5cko-temp-slug-1334145)

## More

- API docs: [lunarcrush.com/developers/api](https://lunarcrush.com/developers/api)
- MCP server (use with Claude): [lunarcrush.com/mcp](https://lunarcrush.com/mcp)
- Data visualization: [lunarcrush.ai/ui](https://lunarcrush.ai/ui)

## License

MIT
