const FOOTBALL_DATA_URL = "https://api.football-data.org/v4/competitions/WC/matches?season=2026&status=FINISHED";

export async function onRequestGet(context) {
  if (!context.env.FOOTBALL_DATA_TOKEN) {
    return embeddedResults(context, "Cloudflare 未配置 FOOTBALL_DATA_TOKEN，当前返回部署内置赛果");
  }

  const cache = caches.default;
  const cacheKey = new Request(new URL("/api/results-cache", context.request.url));
  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  const upstream = await fetch(FOOTBALL_DATA_URL, {
    headers: { "X-Auth-Token": context.env.FOOTBALL_DATA_TOKEN }
  });
  if (!upstream.ok) {
    return json({ error: `赛果接口返回 ${upstream.status}` }, 502);
  }

  const data = await upstream.json();
  const matches = (data.matches || [])
    .filter(match => match.status === "FINISHED" && Number.isInteger(match.score?.fullTime?.home) && Number.isInteger(match.score?.fullTime?.away))
    .map(match => normalizeUpstreamMatch(match));
  const response = json({ updatedAt: new Date().toISOString(), matches });
  response.headers.set("Cache-Control", "public, max-age=900");
  await cache.put(cacheKey, response.clone());
  return response;
}

function normalizeUpstreamMatch(match) {
  const fullTime = match.score?.fullTime || {};
  const regularTime = match.score?.regularTime || {};
  const extraTime = match.score?.extraTime || {};
  const penalties = match.score?.penalties || {};
  const hasPenalties = Number.isInteger(penalties.home) && Number.isInteger(penalties.away);
  const finalScore = Number.isInteger(fullTime.home) && Number.isInteger(fullTime.away) ? fullTime : regularTime;
  const prePenalty = hasPenalties && Number.isInteger(extraTime.home) && Number.isInteger(extraTime.away)
    ? extraTime
    : finalScore;
  const home = prePenalty.home;
  const away = prePenalty.away;
  const result = {
    homeTla: match.homeTeam?.tla,
    awayTla: match.awayTeam?.tla,
    homeName: match.homeTeam?.name,
    awayName: match.awayTeam?.name,
    home,
    away,
    finalHome: fullTime.home,
    finalAway: fullTime.away,
    utcDate: match.utcDate
  };
  if (hasPenalties) {
    result.penaltyHome = penalties.home;
    result.penaltyAway = penalties.away;
    result.winner = penalties.home > penalties.away ? "home" : "away";
  }
  return result;
}

async function embeddedResults(context, warning) {
  try {
    const stateUrl = new URL("/public-state.js", context.request.url);
    const response = await fetch(stateUrl.toString(), { cache: "no-store", cf: { cacheTtl: 0 } });
    const text = await response.text();
    const jsonText = text.replace(/^window\.EMBEDDED_PUBLIC_STATE\s*=\s*/, "").replace(/;\s*$/, "");
    const state = JSON.parse(jsonText);
    const matches = (state.matches || [])
      .filter(match => Number.isInteger(match.result?.home) && Number.isInteger(match.result?.away))
      .map(match => ({
        homeName: match.home,
        awayName: match.away,
        home: match.result.home,
        away: match.result.away,
        finalHome: match.result.finalHome,
        finalAway: match.result.finalAway,
        penaltyHome: match.result.penaltyHome,
        penaltyAway: match.result.penaltyAway,
        winner: match.result.winner,
        utcDate: `${match.date}T${match.time || "00:00"}:00+08:00`
      }));
    return json({ updatedAt: new Date().toISOString(), source: "embedded-public-state", warning, matches });
  } catch (error) {
    return json({ error: `${warning}，且内置赛果读取失败：${error.message}` }, 503);
  }
}

function json(value, status = 200) {
  return new Response(JSON.stringify(value), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" }
  });
}
