const AGENTS = [
  ["a1", "Claude", "Claude.png"],
  ["a2", "ChatGPT", "ChatGPT.png"],
  ["a6", "GLM", "GLM.png"],
  ["a5", "Deepseek", "Deepseek.png"],
  ["a3", "Gemini", "Gemini.png"],
  ["a7", "Kimi", "Kimi.png"],
  ["a8", "Qwen", "Qwen.png"],
  ["a4", "Grok", "Grok.png"],
  ["a9", "Minimax", "Minimax.png"],
  ["a10", "Doubao", "Doubao.png"],
  ["h1", "人类A", "HumanA.png"],
  ["h2", "人类B", "HumanB.png"]
].map(([id, name, image]) => ({ id, name, image: `10位智能体人物/头像/${image}` }));
const HUMAN_AGENT_IDS = new Set(["h1", "h2"]);
const UNKNOWN_FUTURE_MATCH_IDS = new Set(["m101", "m102", "m103", "m104"]);

const STORAGE_KEY = "world-cup-ai-goddess-league-v3-official-time";
const PROFILE_VERSION = 5;
const PREDICTION_VERSION = 14;
const SCHEDULE_VERSION = 9;
const READ_ONLY_MODE = window.READ_ONLY_MODE === true || new URLSearchParams(location.search).get("readonly") === "1";
const KNOCKOUT_BRACKET_IMAGE = "assets/knockout-bracket.png";
const KNOCKOUT_BRACKET_PORTRAIT_IMAGE = "assets/knockout-bracket-portrait.png";
const now = new Date();
const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
const starterMatches = typeof FULL_SCHEDULE !== "undefined" ? FULL_SCHEDULE : MATCHES;
const SEEDED_RESULTS = {
  "m1": {
    "home": 2,
    "away": 0
  },
  "m2": {
    "home": 2,
    "away": 1
  },
  "m3": {
    "home": 1,
    "away": 1
  },
  "m4": {
    "home": 4,
    "away": 1
  },
  "m5": {
    "home": 1,
    "away": 1
  },
  "m6": {
    "home": 1,
    "away": 1
  },
  "m7": {
    "home": 0,
    "away": 1
  },
  "m8": {
    "home": 2,
    "away": 0
  },
  "m9": {
    "home": 7,
    "away": 1
  },
  "m10": {
    "home": 2,
    "away": 2
  },
  "m11": {
    "home": 1,
    "away": 0
  },
  "m12": {
    "home": 5,
    "away": 1
  },
  "m13": {
    "home": 0,
    "away": 0
  },
  "m14": {
    "home": 1,
    "away": 1
  },
  "m15": {
    "home": 1,
    "away": 1
  },
  "m16": {
    "home": 2,
    "away": 2
  },
  "m17": {
    "home": 3,
    "away": 1
  },
  "m18": {
    "home": 1,
    "away": 4
  },
  "m19": {
    "home": 3,
    "away": 0
  },
  "m20": {
    "home": 3,
    "away": 1
  },
  "m21": {
    "home": 1,
    "away": 1
  },
  "m22": {
    "home": 4,
    "away": 2
  },
  "m23": {
    "home": 1,
    "away": 0
  },
  "m24": {
    "home": 1,
    "away": 3
  },
  "m25": {
    "home": 1,
    "away": 1
  },
  "m26": {
    "home": 4,
    "away": 1
  },
  "m27": {
    "home": 6,
    "away": 0
  },
  "m28": {
    "home": 1,
    "away": 0
  },
  "m29": {
    "home": 2,
    "away": 0
  },
  "m30": {
    "home": 0,
    "away": 1
  },
  "m31": {
    "home": 3,
    "away": 0
  },
  "m32": {
    "home": 0,
    "away": 1
  },
  "m33": {
    "home": 5,
    "away": 1
  },
  "m34": {
    "home": 2,
    "away": 1
  },
  "m35": {
    "home": 0,
    "away": 0
  },
  "m36": {
    "home": 0,
    "away": 4
  },
  "m37": {
    "home": 4,
    "away": 0
  },
  "m38": {
    "home": 0,
    "away": 0
  },
  "m39": {
    "home": 2,
    "away": 2
  },
  "m40": {
    "home": 1,
    "away": 3
  },
  "m41": {
    "home": 2,
    "away": 0
  },
  "m42": {
    "home": 3,
    "away": 0
  },
  "m43": {
    "home": 3,
    "away": 2
  },
  "m44": {
    "home": 1,
    "away": 2
  },
  "m45": {
    "home": 5,
    "away": 0
  },
  "m46": {
    "home": 0,
    "away": 0
  },
  "m47": {
    "home": 0,
    "away": 1
  },
  "m48": {
    "home": 1,
    "away": 0
  },
  "m49": {
    "home": 2,
    "away": 1
  },
  "m50": {
    "home": 3,
    "away": 1
  },
  "m51": {
    "home": 0,
    "away": 3
  },
  "m52": {
    "home": 4,
    "away": 2
  },
  "m53": {
    "home": 0,
    "away": 3
  },
  "m54": {
    "home": 1,
    "away": 0
  },
  "m55": {
    "home": 0,
    "away": 2
  },
  "m56": {
    "home": 2,
    "away": 1
  },
  "m57": {
    "home": 1,
    "away": 1
  },
  "m58": {
    "home": 1,
    "away": 3
  },
  "m59": {
    "home": 3,
    "away": 2
  },
  "m60": {
    "home": 0,
    "away": 0
  },
  "m61": {
    "home": 1,
    "away": 4
  },
  "m62": {
    "home": 5,
    "away": 0
  },
  "m63": {
    "home": 0,
    "away": 0
  },
  "m64": {
    "home": 0,
    "away": 1
  },
  "m65": {
    "home": 1,
    "away": 1
  },
  "m66": {
    "home": 1,
    "away": 5
  },
  "m67": {
    "home": 0,
    "away": 2
  },
  "m68": {
    "home": 2,
    "away": 1
  },
  "m69": {
    "home": 0,
    "away": 0
  },
  "m70": {
    "home": 3,
    "away": 1
  },
  "m71": {
    "home": 3,
    "away": 3
  },
  "m72": {
    "home": 1,
    "away": 3
  },
  "m73": {
    "home": 0,
    "away": 1
  },
  "m74": {
    "home": 1,
    "away": 1,
    "penaltyHome": 3,
    "penaltyAway": 4,
    "winner": "away"
  },
  "m75": {
    "home": 1,
    "away": 1,
    "penaltyHome": 2,
    "penaltyAway": 3,
    "winner": "away"
  },
  "m76": {
    "home": 2,
    "away": 1
  },
  "m77": {
    "home": 1,
    "away": 2
  },
  "m78": {
    "home": 3,
    "away": 0
  },
  "m79": {
    "home": 2,
    "away": 0
  },
  "m80": {
    "home": 2,
    "away": 1
  },
  "m81": {
    "home": 3,
    "away": 2
  },
  "m82": {
    "home": 2,
    "away": 0
  },
  "m83": {
    "home": 2,
    "away": 1
  },
  "m84": {
    "home": 3,
    "away": 0
  },
  "m85": {
    "home": 2,
    "away": 0
  },
  "m86": {
    "home": 1,
    "away": 1,
    "penaltyHome": 2,
    "penaltyAway": 4,
    "winner": "away"
  },
  "m87": {
    "home": 3,
    "away": 2
  },
  "m88": {
    "home": 1,
    "away": 0
  }
};
const FORCED_RESULT_MATCH_IDS = new Set(Object.keys(SEEDED_RESULTS));
const expandedMatches = new Set();
const TEAM_FLAGS = {
  "阿尔及利亚": "dz", "阿根廷": "ar", "澳大利亚": "au", "奥地利": "at",
  "比利时": "be", "波黑": "ba", "巴西": "br", "佛得角": "cv",
  "加拿大": "ca", "哥伦比亚": "co", "民主刚果": "cd", "科特迪瓦": "ci",
  "克罗地亚": "hr", "库拉索": "cw", "捷克": "cz", "厄瓜多尔": "ec",
  "埃及": "eg", "英格兰": "gb-eng", "法国": "fr", "德国": "de",
  "加纳": "gh", "海地": "ht", "伊朗": "ir", "伊拉克": "iq",
  "日本": "jp", "约旦": "jo", "韩国": "kr", "墨西哥": "mx",
  "摩洛哥": "ma", "荷兰": "nl", "新西兰": "nz", "挪威": "no",
  "巴拿马": "pa", "巴拉圭": "py", "葡萄牙": "pt", "卡塔尔": "qa",
  "沙特阿拉伯": "sa", "苏格兰": "gb-sct", "塞内加尔": "sn", "南非": "za",
  "西班牙": "es", "瑞典": "se", "瑞士": "ch", "突尼斯": "tn",
  "土耳其": "tr", "美国": "us", "乌拉圭": "uy", "乌兹别克斯坦": "uz"
};
const TEAM_TLAS = {
  "阿尔及利亚": "ALG", "阿根廷": "ARG", "澳大利亚": "AUS", "奥地利": "AUT",
  "比利时": "BEL", "波黑": "BIH", "巴西": "BRA", "佛得角": "CPV",
  "加拿大": "CAN", "哥伦比亚": "COL", "民主刚果": "COD", "科特迪瓦": "CIV",
  "克罗地亚": "CRO", "库拉索": "CUW", "捷克": "CZE", "厄瓜多尔": "ECU",
  "埃及": "EGY", "英格兰": "ENG", "法国": "FRA", "德国": "GER",
  "加纳": "GHA", "海地": "HAI", "伊朗": "IRN", "伊拉克": "IRQ",
  "日本": "JPN", "约旦": "JOR", "韩国": "KOR", "墨西哥": "MEX",
  "摩洛哥": "MAR", "荷兰": "NED", "新西兰": "NZL", "挪威": "NOR",
  "巴拿马": "PAN", "巴拉圭": "PAR", "葡萄牙": "POR", "卡塔尔": "QAT",
  "沙特阿拉伯": "KSA", "苏格兰": "SCO", "塞内加尔": "SEN", "南非": "RSA",
  "西班牙": "ESP", "瑞典": "SWE", "瑞士": "SUI", "突尼斯": "TUN",
  "土耳其": "TUR", "美国": "USA", "乌拉圭": "URU", "乌兹别克斯坦": "UZB"
};
let activeAgentId = null;
let activeAnalysis = null;
let activeDailyAgentId = "a1";
let activeMatchFilter = "pending";
let activeRankingScope = "ai";
let highlightedTeam = "";
let pinnedMatchId = "";
if (READ_ONLY_MODE) document.body.classList.add("read-only");

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
let state = null;

function loadState() {
  try {
    const embeddedState = READ_ONLY_MODE && window.EMBEDDED_PUBLIC_STATE
      ? structuredClone(window.EMBEDDED_PUBLIC_STATE)
      : null;
    const saved = embeddedState || JSON.parse(localStorage.getItem(STORAGE_KEY)) || { matches: structuredClone(starterMatches) };
    saved.profiles = { ...structuredClone(DEFAULT_AGENT_PROFILES), ...(saved.profiles || {}) };
    if (saved.profileVersion !== PROFILE_VERSION) {
      Object.entries(DEFAULT_AGENT_PROFILES).forEach(([id, profile]) => {
        saved.profiles[id] = { ...saved.profiles[id], alias: profile.alias, country: profile.country, worldRank: profile.worldRank, style: profile.style, sourceNote: profile.sourceNote };
        if (profile.name) saved.profiles[id].name = profile.name;
      });
      saved.profileVersion = PROFILE_VERSION;
    }
    const savedById = new Map((saved.matches || []).map(match => [LEGACY_MATCH_ID_MAP[match.id] || match.id, match]));
    saved.matches = starterMatches.map(fixture => {
      const existing = savedById.get(fixture.id) || {};
      return {
        ...fixture,
        predictions: existing.predictions || fixture.predictions || {},
        result: fixture.result || null
      };
    }).sort((a, b) =>
      `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)
      || Number(a.id?.slice(1)) - Number(b.id?.slice(1))
    );
    saved.scheduleVersion = SCHEDULE_VERSION;
    Object.entries(SEEDED_RESULTS).forEach(([matchId, result]) => {
      const match = saved.matches?.find(item => item.id === matchId);
      if (match && (FORCED_RESULT_MATCH_IDS.has(matchId) || !isOfficialResult(match.result))) match.result = { ...result };
    });
    saved.matches?.forEach(match => {
      if (!SEEDED_RESULTS[match.id] && isOfficialResult(match.result)) match.result = null;
    });
    saved.matches.forEach(match => {
      if (UNKNOWN_FUTURE_MATCH_IDS.has(match.id) && saved.predictionVersion !== PREDICTION_VERSION) {
        match.predictions = {};
      }
      const seeds = FIRST_ROUND_PREDICTIONS[match.id];
      if (!seeds) return;
      match.predictions ||= {};
      Object.entries(seeds).forEach(([agentId, seed]) => {
        if (!HUMAN_AGENT_IDS.has(agentId)) {
          match.predictions[agentId] = { ...seed };
        } else if (!match.predictions[agentId]) match.predictions[agentId] = { ...seed };
        else if (saved.predictionVersion !== PREDICTION_VERSION) {
          match.predictions[agentId].reason = seed.reason;
          if (seed.sourceUrl) match.predictions[agentId].sourceUrl = seed.sourceUrl;
          if (seed.sourceLabel) match.predictions[agentId].sourceLabel = seed.sourceLabel;
        } else if (!match.predictions[agentId].reason) {
          const p = match.predictions[agentId];
          match.predictions[agentId].reason = `综合球队实力、战术特点与首轮比赛求稳倾向，最终选择 ${p.home}:${p.away}。`;
        }
      });
    });
    saved.predictionVersion = PREDICTION_VERSION;
    if (!READ_ONLY_MODE) localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    return saved;
  } catch {
    return loadFreshState();
  }
}
function loadFreshState() {
  const fresh = {
    matches: structuredClone(starterMatches), profiles: structuredClone(DEFAULT_AGENT_PROFILES),
    profileVersion: PROFILE_VERSION, predictionVersion: PREDICTION_VERSION, scheduleVersion: SCHEDULE_VERSION
  };
  fresh.matches.forEach(match => {
    if (FIRST_ROUND_PREDICTIONS[match.id]) match.predictions = structuredClone(FIRST_ROUND_PREDICTIONS[match.id]);
  });
  return fresh;
}
function saveState() {
  if (READ_ONLY_MODE) return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  render();
}
function setAutoScoreStatus(message, status = "") {
  const element = $("#auto-score-status");
  if (!element) return;
  element.textContent = message;
  element.className = `auto-score-status ${status}`.trim();
}
function formatCount(value) {
  return Number(value || 0).toLocaleString("zh-CN");
}
function localVisitorCount() {
  const key = "world-cup-ai-goddess-local-visitor-count";
  const current = Number(localStorage.getItem(key) || "202600") + 1;
  localStorage.setItem(key, String(current));
  return current;
}
async function updateVisitorCounter() {
  const element = $("#visitor-counter");
  if (!element) return;
  try {
    if (location.protocol === "file:") throw new Error("本地预览");
    const response = await fetch("/api/visitor", { cache: "no-store" });
    const text = await response.text();
    if (!text.trim()) throw new Error("观众接口未部署");
    const payload = JSON.parse(text);
    if (!response.ok || !Number.isFinite(Number(payload.count))) throw new Error(payload.error || "观众接口暂不可用");
    element.textContent = `第 ${formatCount(payload.count)} 位观众`;
    element.title = payload.source === "cloudflare-kv" ? "云端全站观众计数" : "云端备用递增计数";
  } catch {
    const count = localVisitorCount();
    element.textContent = `第 ${formatCount(count)} 位观众`;
    element.title = "本地预览计数";
  }
}
function originalTeamTla(matchId, side) {
  const original = starterMatches.find(match => match.id === matchId);
  return TEAM_TLAS[original?.[side]] || TEAM_TLAS[state.matches.find(match => match.id === matchId)?.[side]];
}
async function syncAutomaticResults() {
  if (location.protocol === "file:") {
    setAutoScoreStatus("本地编辑版：部署后自动同步赛果");
    return;
  }
  try {
    const response = await fetch("/api/results", { cache: "no-store" });
    const responseText = await response.text();
    if (!responseText.trim()) throw new Error("自动赛果接口未部署，请检查 Cloudflare 输出目录");
    let payload;
    try {
      payload = JSON.parse(responseText);
    } catch {
      throw new Error("自动赛果接口未运行，请重新部署 GitHub 仓库");
    }
    if (!response.ok) throw new Error(payload.error || "赛果服务暂不可用");
    let updated = 0;
    payload.matches.forEach(result => {
      const match = state.matches.find(item =>
        (originalTeamTla(item.id, "home") === result.homeTla || TEAM_TLAS[resolvedMatch(item).home] === result.homeTla || item.home === result.homeName || resolvedMatch(item).home === result.homeName) &&
        (originalTeamTla(item.id, "away") === result.awayTla || TEAM_TLAS[resolvedMatch(item).away] === result.awayTla || item.away === result.awayName || resolvedMatch(item).away === result.awayName)
      );
      if (!match) return;
      if (isOfficialResult(match.result) && !match.result.automatic) return;
      const nextResult = { home: result.home, away: result.away, automatic: true };
      ["finalHome", "finalAway", "penaltyHome", "penaltyAway", "winner"].forEach(key => {
        if (result[key] !== undefined && result[key] !== null && result[key] !== "") nextResult[key] = result[key];
      });
      if (JSON.stringify(match.result || {}) === JSON.stringify(nextResult)) return;
      match.result = nextResult;
      updated += 1;
    });
    if (updated) render();
    const checkedAt = new Date(payload.updatedAt || Date.now()).toLocaleString("zh-CN", { hour12: false });
    const sourceText = payload.source === "embedded-public-state" ? "自动赛果使用部署内置赛果" : "自动赛果已同步";
    const warningText = payload.warning ? ` · ${payload.warning}` : "";
    setAutoScoreStatus(`${sourceText} · ${updated ? `新增 ${updated} 场 · ` : ""}${checkedAt}${warningText}`, payload.warning ? "warning" : "success");
  } catch (error) {
    setAutoScoreStatus(`自动赛果未连接 · ${error.message}`, "warning");
  }
}
function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[c]);
}
function isOfficialResult(result) {
  return Number.isInteger(result?.home) && Number.isInteger(result?.away);
}
function hasPenaltyResult(result) {
  return Number.isInteger(result?.penaltyHome) && Number.isInteger(result?.penaltyAway);
}
function matchByNumber(number) {
  const padded = `M${String(number).padStart(3, "0")}`;
  return state?.matches?.find(match => match.number === padded || match.id === `m${Number(number)}`);
}
function resultWinnerSide(match) {
  const result = match?.result;
  if (!isOfficialResult(result)) return "";
  if (result.home > result.away) return "home";
  if (result.away > result.home) return "away";
  if (result.winner === "home" || result.winner === match.home) return "home";
  if (result.winner === "away" || result.winner === match.away) return "away";
  if (hasPenaltyResult(result)) {
    if (result.penaltyHome > result.penaltyAway) return "home";
    if (result.penaltyAway > result.penaltyHome) return "away";
  }
  return "";
}
function resolveTeamReference(team, seen = new Set()) {
  const value = String(team || "");
  const reference = value.match(/^第(\d+)场(胜者|负者)$/);
  if (!reference) return value;
  const [, number, type] = reference;
  const key = `${number}:${type}`;
  if (seen.has(key)) return value;
  seen.add(key);
  const source = matchByNumber(number);
  if (!source || !isOfficialResult(source.result)) return value;
  const winnerSide = resultWinnerSide(source);
  if (!winnerSide) return value;
  const side = type === "胜者" ? winnerSide : (winnerSide === "home" ? "away" : "home");
  return resolveTeamReference(source[side], seen);
}
function resolvedMatch(match) {
  if (!match) return match;
  const home = resolveTeamReference(match.home);
  const away = resolveTeamReference(match.away);
  return {
    ...match,
    home: isUnresolvedTeam(home) && match.projectedHome ? match.projectedHome : home,
    away: isUnresolvedTeam(away) && match.projectedAway ? match.projectedAway : away
  };
}
function isUnresolvedTeam(team) {
  return /^第\d+场(胜者|负者)$/.test(String(team || ""));
}
function mainPredictionScore(match) {
  const predictions = match?.predictions || {};
  const votes = new Map();
  AGENTS.filter(agent => !HUMAN_AGENT_IDS.has(agent.id)).forEach((agent, index) => {
    const prediction = predictions[agent.id];
    if (!prediction || !Number.isInteger(prediction.home) || !Number.isInteger(prediction.away)) return;
    const key = `${prediction.home} : ${prediction.away}`;
    const vote = votes.get(key) || { key, count: 0, firstIndex: index };
    vote.count += 1;
    vote.firstIndex = Math.min(vote.firstIndex, index);
    votes.set(key, vote);
  });
  return [...votes.values()].sort((a, b) => b.count - a.count || a.firstIndex - b.firstIndex)[0]?.key || "";
}
function resultScoreText(match) {
  return isOfficialResult(match?.result) ? `${match.result.home} : ${match.result.away}` : "VS";
}
function resultExtraText(match) {
  const result = match?.result;
  if (!isOfficialResult(result)) return "";
  if (hasPenaltyResult(result)) return `点球 ${result.penaltyHome}:${result.penaltyAway}`;
  return "";
}
function resultScoreHtml(match) {
  const extra = resultExtraText(match);
  return `${extra ? `<small>${escapeHtml(extra)}</small>` : ""}<strong>${escapeHtml(resultScoreText(match))}</strong>`;
}
function addDays(dateString, days) {
  const date = new Date(`${dateString}T12:00:00`);
  date.setDate(date.getDate() + days);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
state = loadState();
AGENTS.forEach(agent => {
  if (state.profiles?.[agent.id]?.name) agent.name = state.profiles[agent.id].name;
});
$("#ranking-date").value = today;

function scoreFor(agentId, date) {
  const eligible = state.matches.filter(m => isOfficialResult(m.result) && m.date <= date);
  const scored = eligible.map(match => ({ match, detail: predictionPointDetail(match, agentId) })).filter(item => item.detail.points > 0);
  const predicted = eligible.filter(m => m.predictions?.[agentId]).length;
  const outcomeHits = eligible.filter(m => predictionOutcomeHit(m, agentId)).length;
  const total = scored.reduce((sum, item) => sum + item.detail.points, 0);
  const dailyHits = scored.filter(item => item.match.date === date).reduce((sum, item) => sum + item.detail.points, 0);
  const totalHits = scored.length;
  return {
    total,
    dailyHits,
    totalHits,
    predicted,
    rate: predicted ? Math.round(totalHits / predicted * 100) : 0,
    outcomeHits,
    outcomeRate: predicted ? Math.round(outcomeHits / predicted * 100) : 0
  };
}
function rankingAgentsFor(scope = activeRankingScope) {
  return scope === "ai" ? AGENTS.filter(agent => !HUMAN_AGENT_IDS.has(agent.id)) : AGENTS;
}
function rankingScopeTitle(scope = activeRankingScope) {
  return scope === "ai" ? "AI 10人榜" : "12人机总榜";
}
function exportScopeTitle(scope = activeRankingScope) {
  return scope === "ai" ? "AI 10人榜" : "12人机榜";
}
function displayStage(stage = "") {
  return String(stage).replace(/^32强赛\s*·\s*/, "").replace(/^32强赛$/, "1/16决赛");
}
function matchMetaText(match) {
  return `${match.number} · ${displayStage(match.stage)} · 北京时间 ${match.date} ${match.time || ""}`;
}
function isKnockoutMatch(match) {
  return Boolean(match && !String(match.stage || "").includes("小组赛"));
}
function scoreOutcome(home, away) {
  if (home > away) return "home";
  if (home < away) return "away";
  return "draw";
}
function predictionOutcomeHit(match, agentId) {
  const prediction = match?.predictions?.[agentId];
  if (!prediction || !isOfficialResult(match?.result)) return false;
  return scoreOutcome(prediction.home, prediction.away) === scoreOutcome(match.result.home, match.result.away);
}
function predictionWinner(match, prediction, agentId) {
  if (!match || !prediction) return "";
  const view = resolvedMatch(match);
  if (prediction.home > prediction.away) return view.home;
  if (prediction.away > prediction.home) return view.away;
  if (prediction.penaltyWinner) return prediction.penaltyWinner;
  const seed = `${match.id}:${agentId}:${view.home}:${view.away}`;
  let score = 0;
  for (let i = 0; i < seed.length; i += 1) score = (score * 31 + seed.charCodeAt(i)) % 9973;
  return score % 2 === 0 ? view.home : view.away;
}
function actualPenaltyWinner(match) {
  const view = resolvedMatch(match);
  const result = match?.result;
  if (!isKnockoutMatch(match) || !isOfficialResult(result) || result.home !== result.away) return "";
  if (result.winner === "home" || result.winner === match.home || result.winner === view.home) return view.home;
  if (result.winner === "away" || result.winner === match.away || result.winner === view.away) return view.away;
  if (hasPenaltyResult(result)) {
    if (result.penaltyHome > result.penaltyAway) return view.home;
    if (result.penaltyAway > result.penaltyHome) return view.away;
  }
  return "";
}
function predictionPointDetail(match, agentId) {
  const prediction = match?.predictions?.[agentId];
  if (!prediction || !isOfficialResult(match?.result)) return { points: 0, exact: false, draw: false, penalty: false, labels: [] };
  const exact = prediction.home === match.result.home && prediction.away === match.result.away;
  const draw = exact && isKnockoutMatch(match) && match.result.home === match.result.away && prediction.home === prediction.away;
  const actualWinner = actualPenaltyWinner(match);
  const penalty = Boolean(draw && actualWinner && predictionWinner(match, prediction, agentId) === actualWinner);
  const labels = [];
  if (exact) labels.push("精准比分 +1");
  if (penalty) labels.push("点球晋级 +1");
  return { points: Number(exact) + (penalty ? 1 : 0), exact, draw, penalty, labels };
}
function predictionPointLabel(match, agentId) {
  const detail = predictionPointDetail(match, agentId);
  if (!detail.points) return "";
  return detail.points === 1 ? detail.labels[0] : `得分 +${detail.points}`;
}
function penaltyAnalysis(match, prediction, agent) {
  if (!isKnockoutMatch(match) || !prediction || prediction.home !== prediction.away) return "";
  const winner = predictionWinner(match, prediction, agent?.id);
  const profile = state.profiles?.[agent?.id] || {};
  return `若常规时间打平，${agent?.name || "该选手"}按${profile.style || "自身分析风格"}继续推演加时与点球，点球大战更看好 ${winner} 晋级。`;
}
function penaltyBadgeHtml(match, prediction, agent) {
  const penalty = penaltyAnalysis(match, prediction, agent);
  if (!penalty) return "";
  return `<em class="penalty-badge"><span>点球胜</span><strong>${escapeHtml(predictionWinner(match, prediction, agent.id))}</strong></em>`;
}
function drawPenaltyBadge(context, winner, x, y, w = 104, h = 34) {
  context.save();
  context.fillStyle = "rgba(255,200,90,.16)";
  roundedRect(context, x, y, w, h, 9);
  context.fill();
  context.strokeStyle = "#ffc85a";
  context.lineWidth = 2;
  context.stroke();
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = "#ffc85a";
  context.font = "900 14px sans-serif";
  context.fillText("点球胜", x + w / 2, y + h * .34);
  context.fillStyle = "#fff";
  context.font = "900 13px sans-serif";
  drawFitText(context, winner, x + w / 2, y + h * .78, w - 12);
  context.restore();
}
function rankingExportTitle(scope = activeRankingScope) {
  return scope === "ai" ? "AI选手积分排行榜" : "12位选手积分排行榜";
}
function rankedAgents(scope = activeRankingScope) {
  const date = $("#ranking-date").value || today;
  const ranked = rankingAgentsFor(scope).map(agent => ({ ...agent, ...scoreFor(agent.id, date) }))
    .sort((a, b) => b.total - a.total || b.dailyHits - a.dailyHits || b.rate - a.rate || a.name.localeCompare(b.name));
  let previousTotal = null;
  let rank = 0;
  return ranked.map((agent, index) => {
    if (agent.total !== previousTotal) rank = index + 1;
    previousTotal = agent.total;
    return { ...agent, rank };
  });
}
function hitAgents(match) {
  if (!isOfficialResult(match.result)) return [];
  return AGENTS.filter(a => predictionPointDetail(match, a.id).points > 0);
}
function flagPath(team) {
  return TEAM_FLAGS[team] ? `flags/${TEAM_FLAGS[team]}.svg` : "flags/football.svg";
}
function flagHtml(team) {
  return `<img class="flag-image" src="${flagPath(team)}" alt="${escapeHtml(team)}旗帜">`;
}
function groupName(match) {
  return match.stage?.match(/[A-L]组/)?.[0] || "";
}
function groupStandings() {
  const groups = {};
  state.matches.filter(match => match.stage?.includes("小组赛")).forEach(match => {
    const group = groupName(match);
    if (!group) return;
    groups[group] ||= {};
    [match.home, match.away].forEach(team => {
      groups[group][team] ||= { team, played: 0, win: 0, draw: 0, loss: 0, gf: 0, ga: 0, points: 0 };
    });
    if (!isOfficialResult(match.result)) return;
    const home = groups[group][match.home], away = groups[group][match.away];
    home.played += 1; away.played += 1;
    home.gf += match.result.home; home.ga += match.result.away;
    away.gf += match.result.away; away.ga += match.result.home;
    if (match.result.home > match.result.away) { home.win += 1; away.loss += 1; home.points += 3; }
    else if (match.result.home < match.result.away) { away.win += 1; home.loss += 1; away.points += 3; }
    else { home.draw += 1; away.draw += 1; home.points += 1; away.points += 1; }
  });
  return Object.entries(groups).sort(([a], [b]) => a.localeCompare(b)).map(([group, teams]) => ({
    group,
    rows: Object.values(teams).sort((a, b) =>
      b.points - a.points || (b.gf - b.ga) - (a.gf - a.ga) || b.gf - a.gf || a.team.localeCompare(b.team)
    )
  }));
}
function knockoutStageLabel(match) {
  const number = Number(match.id?.slice(1));
  if (match.stage?.includes("16强")) return "16强";
  if (match.stage?.includes("8强") || (number >= 97 && number <= 100)) return "8强";
  if (match.stage?.includes("半决赛") || (number >= 101 && number <= 102)) return "半决赛";
  if (match.stage?.includes("季军")) return "季军赛";
  if (match.stage?.includes("决赛")) return "决赛";
  if (match.stage?.includes("32强")) return "32强";
  return match.stage || "淘汰赛";
}
function knockoutGroupsData() {
  return ["32强", "16强", "8强", "半决赛", "季军赛", "决赛"].map(label => ({
    label,
    matches: state.matches.filter(match => knockoutStageLabel(match) === label)
      .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`))
  })).filter(group => group.matches.length);
}
function matchFilterPass(match, filter) {
  const number = Number(match.id?.slice(1));
  const rankingDate = $("#ranking-date")?.value || today;
  if (filter === "all") return true;
  if (filter === "pending") return !isOfficialResult(match.result);
  if (filter === "complete") return isOfficialResult(match.result) && match.date === rankingDate;
  if (filter === "group-r1") return match.stage?.includes("小组赛") && match.stage?.includes("第1轮");
  if (filter === "group-r2") return match.stage?.includes("小组赛") && match.stage?.includes("第2轮");
  if (filter === "group-r3") return match.stage?.includes("小组赛") && match.stage?.includes("第3轮");
  if (filter === "r32") return match.stage?.includes("32强");
  if (filter === "r16") return match.stage?.includes("16强");
  if (filter === "qf") return match.stage?.includes("8强") || (number >= 97 && number <= 100);
  if (filter === "sf") return match.stage?.includes("半决赛") || (number >= 101 && number <= 102);
  if (filter === "final") return match.stage === "决赛";
  if (filter === "third") return match.stage === "季军赛";
  return true;
}
function loadCanvasImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = CANVAS_ASSETS[src] || encodeURI(src);
  });
}
function loadCanvasImageSafe(src) {
  return loadCanvasImage(src).catch(() => null);
}
function roundedRect(context, x, y, width, height, radius) {
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
}
function drawImageCover(context, image, x, y, width, height) {
  if (!image) {
    context.save();
    context.fillStyle = "rgba(76,219,220,.16)";
    context.fillRect(x, y, width, height);
    context.fillStyle = "#ffc85a";
    context.font = `900 ${Math.max(20, Math.round(width * .28))}px sans-serif`;
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText("AI", x + width / 2, y + height / 2);
    context.restore();
    return;
  }
  const scale = Math.max(width / image.width, height / image.height);
  const sourceWidth = width / scale;
  const sourceHeight = height / scale;
  context.drawImage(image, (image.width - sourceWidth) / 2, (image.height - sourceHeight) / 2, sourceWidth, sourceHeight, x, y, width, height);
}
function wrapCanvasText(context, text, x, y, maxWidth, lineHeight, maxLines = 3) {
  const chars = [...text];
  let line = "", lines = [];
  chars.forEach(char => {
    const test = line + char;
    if (context.measureText(test).width > maxWidth && line) { lines.push(line); line = char; }
    else line = test;
  });
  if (line) lines.push(line);
  lines.slice(0, maxLines).forEach((value, index) => context.fillText(value, x, y + index * lineHeight));
}
function drawFitText(context, text, x, y, maxWidth) {
  let value = String(text || "");
  while (value.length > 1 && context.measureText(value).width > maxWidth) value = value.slice(0, -1);
  context.fillText(value === String(text || "") ? value : `${value}…`, x, y);
}
function drawPendingPredictionGrid(context, records, x, y, width, height, columns, options = {}) {
  context.save();
  context.textBaseline = "alphabetic";
  context.textAlign = "left";
  context.fillStyle = "#fff";
  context.font = `900 ${options.titleSize || 28}px sans-serif`;
  context.fillText("预测中的全部比赛", x, y);
  context.fillStyle = "#91a6b0";
  context.font = `700 ${options.subSize || 18}px sans-serif`;
  context.fillText(`${records.length} 场 · 全部呈现`, x + (options.titleOffset || 245), y);
  const listY = y + (options.headerGap || 30);
  if (!records.length) {
    context.fillStyle = "rgba(16,29,40,.94)";
    roundedRect(context, x, listY, width, Math.min(110, height - 34), 16);
    context.fill();
    context.fillStyle = "#91a6b0";
    context.font = `800 ${options.emptySize || 22}px sans-serif`;
    context.fillText("目前没有预测中的比赛", x + 24, listY + 60);
    context.restore();
    return;
  }
  const rows = Math.ceil(records.length / columns);
  const gapX = options.gapX ?? 8;
  const gapY = options.gapY ?? 6;
  const cardW = (width - gapX * (columns - 1)) / columns;
  const cardH = Math.max(options.minCardH || 42, Math.floor((height - (listY - y) - gapY * (rows - 1)) / rows));
  const metaSize = Math.max(options.minMetaSize || 9, Math.min(options.metaSize || 14, Math.floor(cardH * .24)));
  const teamSize = Math.max(options.minTeamSize || 10, Math.min(options.teamSize || 17, Math.floor(cardH * .32)));
  const scoreSize = Math.max(options.minScoreSize || 13, Math.min(options.scoreSize || 23, Math.floor(cardH * .43)));
  records.forEach((record, index) => {
    const col = index % columns;
    const row = Math.floor(index / columns);
    const cardX = x + col * (cardW + gapX);
    const cardY = listY + row * (cardH + gapY);
    context.fillStyle = "rgba(16,42,54,.95)";
    roundedRect(context, cardX, cardY, cardW, cardH, 10);
    context.fill();
    context.strokeStyle = "rgba(76,219,220,.22)";
    context.lineWidth = 1.5;
    context.stroke();
    context.fillStyle = "#4cdbdc";
    context.font = `900 ${metaSize}px sans-serif`;
    drawFitText(context, `${record.number || ""} · ${record.date?.slice(5) || ""} ${record.time || ""}`, cardX + 9, cardY + metaSize + 6, cardW - 18);
    context.fillStyle = "#fff";
    context.font = `900 ${teamSize}px sans-serif`;
    drawFitText(context, `${record.home} VS ${record.away}`, cardX + 9, cardY + Math.max(metaSize + teamSize + 13, cardH * .56), cardW - 78);
    context.textAlign = "right";
    context.fillStyle = "#ffc85a";
    context.font = `900 ${scoreSize}px sans-serif`;
    context.fillText(`${record.prediction.home}:${record.prediction.away}`, cardX + cardW - 9, cardY + cardH - 12);
    context.textAlign = "left";
  });
  context.restore();
}
function drawHitRecordColumns(context, records, x, y, width, height, options = {}) {
  context.save();
  context.textBaseline = "alphabetic";
  context.textAlign = "left";
  const rowsPerColumn = options.rowsPerColumn || 4;
  const sourceRecords = Array.isArray(records) ? records : [];
  const visibleRecords = sourceRecords.slice(0, options.limit || sourceRecords.length);
  const columns = Math.min(options.maxColumns || 4, Math.max(1, Math.ceil(visibleRecords.length / rowsPerColumn)));
  const gapX = options.gapX ?? 16;
  const gapY = options.gapY ?? 10;
  const titleSize = options.titleSize || 30;
  const titleGap = options.titleGap || 44;
  context.fillStyle = "#fff";
  context.font = `900 ${titleSize}px sans-serif`;
  context.fillText("预测成功记录", x, y);
  if (!visibleRecords.length) {
    context.fillStyle = "rgba(23,95,73,.45)";
    roundedRect(context, x, y + titleGap, width, 80, 16);
    context.fill();
    context.strokeStyle = "rgba(85,230,155,.35)";
    context.stroke();
    context.fillStyle = "#b7c9ce";
    context.font = `800 ${options.emptySize || 22}px sans-serif`;
    context.fillText("暂无预测成功记录", x + 24, y + titleGap + 50);
    context.restore();
    return;
  }
  const cardW = (width - gapX * (columns - 1)) / columns;
  const cardH = Math.min(options.maxCardH || 58, Math.floor((height - titleGap - gapY * (rowsPerColumn - 1)) / rowsPerColumn));
  visibleRecords.forEach((record, index) => {
    const col = Math.floor(index / rowsPerColumn) % columns;
    const row = index % rowsPerColumn;
    const cardX = x + col * (cardW + gapX);
    const cardY = y + titleGap + row * (cardH + gapY);
    context.fillStyle = "rgba(23,95,73,.58)";
    roundedRect(context, cardX, cardY, cardW, cardH, options.radius || 12);
    context.fill();
    context.strokeStyle = "rgba(85,230,155,.18)";
    context.lineWidth = 1;
    context.stroke();
    context.fillStyle = "#f7fbfc";
    context.font = `900 ${options.teamSize || 18}px sans-serif`;
    const match = record.match || record;
    const prediction = record.prediction || {};
    const score = Number.isFinite(prediction.home) && Number.isFinite(prediction.away)
      ? `${prediction.home}:${prediction.away}`
      : "";
    drawFitText(context, `${match.home || ""}  ${score}  ${match.away || ""}`, cardX + 18, cardY + Math.round(cardH * .63), Math.max(20, cardW - 36));
  });
  context.restore();
}
function canvasBlob(canvas) {
  return new Promise((resolve, reject) => {
    try {
      const context = canvas.getContext("2d");
      context.save();
      context.textAlign = "right";
      context.textBaseline = "bottom";
      context.fillStyle = "rgba(255,255,255,.65)";
      context.font = `700 ${Math.max(18, Math.round(canvas.width / 80))}px sans-serif`;
      context.fillText("光阈实验室 出品", canvas.width - Math.round(canvas.width * .035), canvas.height - Math.round(canvas.height * .025));
      context.textAlign = "left";
      context.fillText("声明：所有信息均来自于大数据整理，仅供娱乐，请谨慎对待，无任何诱导和投机目的。", Math.round(canvas.width * .035), canvas.height - Math.round(canvas.height * .025));
      context.restore();
      const fallback = () => {
        try {
          const dataUrl = canvas.toDataURL("image/png");
          const parts = dataUrl.split(",");
          const binary = atob(parts[1]);
          const bytes = new Uint8Array(binary.length);
          for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
          resolve(new Blob([bytes], { type: "image/png" }));
        } catch (error) {
          reject(error);
        }
      };
      if (typeof canvas.toBlob === "function") {
        canvas.toBlob(blob => blob ? resolve(blob) : fallback(), "image/png");
      } else {
        fallback();
      }
    } catch (error) {
      reject(error);
    }
  });
}
function downloadBlob(blob, filename) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.dataset.lastExport = filename;
  setTimeout(() => {
    URL.revokeObjectURL(link.href);
    link.remove();
  }, 1000);
}
function downloadTextFile(text, filename, mime = "image/svg+xml;charset=utf-8") {
  downloadBlob(new Blob([text], { type: mime }), filename);
}
function downloadAssetLink(url, filename) {
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.dataset.lastExport = filename;
  setTimeout(() => link.remove(), 1000);
}
function exportFailed(label, error) {
  console.error(`${label}素材生成失败`, error);
  document.body.dataset.exportError = error?.message || String(error);
  const message = error?.message ? `\n${error.message}` : "";
  alert(`${label}素材生成失败，请刷新页面后重试。${message}`);
}
function agentRecords(agentId) {
  return [...state.matches]
    .filter(match => match.predictions?.[agentId])
    .sort((a, b) => `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`))
    .map(match => {
      const view = resolvedMatch(match);
      const prediction = match.predictions[agentId];
      const pointDetail = predictionPointDetail(match, agentId);
      return { ...match, home: view.home, away: view.away, prediction, hit: pointDetail.points > 0, pointDetail };
    });
}
function agentProfileData(agentId) {
  const date = $("#ranking-date").value || today;
  const profileScope = HUMAN_AGENT_IDS.has(agentId) ? "all" : activeRankingScope;
  const ranked = rankedAgents(profileScope);
  const agent = ranked.find(item => item.id === agentId) || AGENTS.find(item => item.id === agentId);
  const records = agentRecords(agentId);
  const completed = records.filter(item => isOfficialResult(item.result));
  return {
    ...(state.profiles[agentId] || {}), ...agent, profileScope, date, records, completed: completed.length,
    pendingRecords: records.filter(item => !isOfficialResult(item.result)),
    hitRecords: completed.filter(item => item.hit),
    missedRecords: completed.filter(item => !item.hit)
  };
}
function worldRankLabel(value) {
  return String(value).includes("排名") ? String(value) : `第 ${value} 位`;
}
function beijingRankingTimeLabel() {
  const parts = new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
  }).formatToParts(new Date());
  const value = type => parts.find(part => part.type === type)?.value || "00";
  return `截止北京时间 ${value("hour")}点${value("minute")}分${value("second")}秒累计排名`;
}
async function drawTeamFlag(context, team, x, y, width, height) {
  const image = await loadCanvasImageSafe(flagPath(team));
  if (image) {
    context.drawImage(image, x, y - height / 2, width, height);
    return;
  }
  context.save();
  context.fillStyle = "rgba(76,219,220,.22)";
  context.fillRect(x, y - height / 2, width, height);
  context.fillStyle = "#ffc85a";
  context.font = `900 ${Math.max(10, Math.round(height * .42))}px sans-serif`;
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(TEAM_TLAS[team] || "FLAG", x + width / 2, y);
  context.restore();
}
function paintExportBackground(context, width, height) {
  const gradient = context.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, "#071018");
  gradient.addColorStop(.55, "#123441");
  gradient.addColorStop(1, "#071018");
  context.fillStyle = gradient;
  context.fillRect(0, 0, width, height);
  context.strokeStyle = "rgba(76,219,220,.15)";
  for (let x = 0; x < width; x += 120) { context.beginPath(); context.moveTo(x, 0); context.lineTo(x, height); context.stroke(); }
  for (let y = 0; y < height; y += 120) { context.beginPath(); context.moveTo(0, y); context.lineTo(width, y); context.stroke(); }
}
function drawExportTitle(context, width, title, subtitle, y = 65) {
  context.textAlign = "center";
  context.fillStyle = "#ffc85a";
  context.font = "700 24px sans-serif";
  context.fillText("WORLD CUP · AI PREDICTION", width / 2, y);
  context.fillStyle = "#fff";
  context.font = "900 54px sans-serif";
  context.fillText(title, width / 2, y + 70);
  context.fillStyle = "#91a6b0";
  context.font = "500 22px sans-serif";
  context.fillText(subtitle, width / 2, y + 112);
  context.textAlign = "left";
}
function drawResultScore(context, match, x, y, mainFont = "900 68px sans-serif", extraFont = "800 18px sans-serif") {
  const extra = resultExtraText(match);
  context.save();
  context.textAlign = "center";
  context.textBaseline = "middle";
  if (extra) {
    context.fillStyle = "#4cdbdc";
    context.font = extraFont;
    context.fillText(extra, x, y - 42);
  }
  context.fillStyle = "#ffc85a";
  context.font = mainFont;
  context.fillText(resultScoreText(match), x, y);
  context.restore();
}
async function exportMatchPortrait(match, scope = "all") {
  const view = resolvedMatch(match);
  const agents = rankingAgentsFor(scope);
  const canvas = document.createElement("canvas"); canvas.width = 1080; canvas.height = 1920;
  const context = canvas.getContext("2d"); paintExportBackground(context, 1080, 1920);
  drawExportTitle(context, 1080, "比赛预测中心", matchMetaText(match));
  context.fillStyle = "rgba(16,29,40,.94)"; roundedRect(context, 80, 230, 920, 250, 30); context.fill();
  context.textBaseline = "middle"; context.textAlign = "center";
  await drawTeamFlag(context, view.home, 230, 310, 120, 74);
  await drawTeamFlag(context, view.away, 730, 310, 120, 74);
  context.fillStyle = "#fff"; context.font = "900 38px sans-serif";
  context.fillText(view.home, 290, 405); context.fillText(view.away, 790, 405);
  drawResultScore(context, match, 540, 355, "900 68px sans-serif", "800 19px sans-serif");
  const images = await Promise.all(agents.map(agent => loadCanvasImageSafe(agent.image)));
  agents.forEach((agent, index) => {
    const rowGap = agents.length > 10 ? 205 : 220;
    const column = index % 2, row = Math.floor(index / 2), x = 80 + column * 470, y = 500 + row * rowGap;
    const prediction = match.predictions?.[agent.id];
    const pointLabel = predictionPointLabel(match, agent.id);
    const hit = Boolean(pointLabel);
    context.fillStyle = hit ? "rgba(35,115,78,.72)" : "rgba(16,29,40,.95)"; roundedRect(context, x, y, 430, 174, 20); context.fill();
    context.strokeStyle = hit ? "#55e69b" : "rgba(167,210,226,.24)"; context.lineWidth = hit ? 5 : 2; context.stroke();
    context.save(); context.beginPath(); context.arc(x + 82, y + 87, 50, 0, Math.PI * 2); context.clip(); drawImageCover(context, images[index], x + 32, y + 37, 100, 100); context.restore();
    context.textAlign = "left"; context.fillStyle = "#fff"; context.font = "800 27px sans-serif"; context.fillText(agent.name, x + 160, y + 62);
    context.fillStyle = prediction ? "#ffc85a" : "#91a6b0"; context.font = prediction ? "900 40px sans-serif" : "800 28px sans-serif"; context.fillText(prediction ? `${prediction.home} : ${prediction.away}` : "未预测", x + 160, y + 118);
    const penalty = penaltyAnalysis(match, prediction, agent);
    if (penalty) drawPenaltyBadge(context, predictionWinner(match, prediction, agent.id), x + 270, y + 91, 118, 42);
    if (hit) { context.fillStyle = "#55e69b"; context.font = "800 16px sans-serif"; context.fillText(pointLabel, x + 160, y + (penalty ? 166 : 150)); }
  });
  downloadBlob(await canvasBlob(canvas), `${match.number}-${view.home}-VS-${view.away}-${exportScopeTitle(scope)}-竖屏预测.png`);
}
async function exportMatchGraphic(match, format = "landscape", scope = "all") {
  if (format === "portrait") return exportMatchPortrait(match, scope);
  const view = resolvedMatch(match);
  const agents = rankingAgentsFor(scope);
  const canvas = document.createElement("canvas");
  canvas.width = 1920;
  canvas.height = 1080;
  const context = canvas.getContext("2d");
  const gradient = context.createLinearGradient(0, 0, 1920, 1080);
  gradient.addColorStop(0, "#071018");
  gradient.addColorStop(.5, "#102733");
  gradient.addColorStop(1, "#071018");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 1920, 1080);
  context.strokeStyle = "rgba(76,219,220,.18)";
  context.lineWidth = 2;
  for (let x = 0; x < 1920; x += 120) { context.beginPath(); context.moveTo(x, 0); context.lineTo(x, 1080); context.stroke(); }
  for (let y = 0; y < 1080; y += 120) { context.beginPath(); context.moveTo(0, y); context.lineTo(1920, y); context.stroke(); }

  context.textAlign = "center";
  context.fillStyle = "#ffc85a";
  context.font = "700 26px sans-serif";
  context.fillText("WORLD CUP · AI PREDICTION LEAGUE", 960, 58);
  context.fillStyle = "#f4f7f8";
  context.font = "900 58px sans-serif";
  context.fillText("比赛预测中心", 960, 125);
  context.fillStyle = "#91a6b0";
  context.font = "500 24px sans-serif";
  context.fillText(matchMetaText(match), 960, 168);

  context.fillStyle = "rgba(16,29,40,.94)";
  roundedRect(context, 240, 198, 1440, 180, 30);
  context.fill();
  context.strokeStyle = "rgba(76,219,220,.36)";
  context.stroke();
  context.textBaseline = "middle";
  context.fillStyle = "#fff";
  context.font = "900 42px sans-serif";
  context.textAlign = "right";
  context.fillText(view.home, 670, 285);
  await drawTeamFlag(context, view.home, 710, 285, 82, 50);
  context.textAlign = "center";
  drawResultScore(context, match, 960, 285, "900 62px sans-serif", "800 18px sans-serif");
  context.textAlign = "left";
  await drawTeamFlag(context, view.away, 1128, 285, 82, 50);
  context.fillStyle = "#fff";
  context.font = "900 42px sans-serif";
  context.fillText(view.away, 1230, 285);

  context.textAlign = "left";
  context.fillStyle = "#f4f7f8";
  context.font = "900 34px sans-serif";
  context.fillText("比分预测", 120, 430);
  const images = await Promise.all(agents.map(agent => loadCanvasImageSafe(agent.image)));
  agents.forEach((agent, index) => {
    const columns = agents.length > 10 ? 6 : 5;
    const cardW = agents.length > 10 ? 270 : 330;
    const gapX = agents.length > 10 ? 295 : 355;
    const column = index % columns;
    const row = Math.floor(index / columns);
    const x = agents.length > 10 ? 80 + column * gapX : 80 + column * gapX;
    const y = 470 + row * 250;
    const prediction = match.predictions?.[agent.id];
    const pointLabel = predictionPointLabel(match, agent.id);
    const hit = Boolean(pointLabel);
    context.fillStyle = hit ? "rgba(35,115,78,.72)" : "rgba(16,29,40,.96)";
    roundedRect(context, x, y, cardW, 220, 22);
    context.fill();
    context.strokeStyle = hit ? "#55e69b" : "rgba(167,210,226,.24)";
    context.lineWidth = hit ? 4 : 2;
    context.stroke();
    context.save();
    context.beginPath();
    context.arc(x + cardW / 2, y + 64, 50, 0, Math.PI * 2);
    context.clip();
    drawImageCover(context, images[index], x + cardW / 2 - 50, y + 14, 100, 100);
    context.restore();
    context.textAlign = "center";
    context.fillStyle = "#fff";
    context.font = "800 25px sans-serif";
    context.fillText(agent.name, x + cardW / 2, y + 135);
    context.fillStyle = prediction ? "#ffc85a" : "#91a6b0";
    context.font = prediction ? "900 38px sans-serif" : "800 25px sans-serif";
    context.fillText(prediction ? `${prediction.home} : ${prediction.away}` : "未预测", x + cardW / 2, y + 180);
    const penalty = penaltyAnalysis(match, prediction, agent);
    if (penalty) {
      drawPenaltyBadge(context, predictionWinner(match, prediction, agent.id), x + cardW / 2 - 56, y + 194, 112, 38);
    }
    if (hit) {
      context.fillStyle = "#55e69b";
      context.font = "700 17px sans-serif";
      context.fillText(pointLabel, x + cardW / 2, y + (penalty ? 226 : 208));
    }
  });
  const blob = await canvasBlob(canvas);
  downloadBlob(blob, `${match.number}-${view.home}-VS-${view.away}-${exportScopeTitle(scope)}-横屏预测.png`);
}
async function exportRankingPortrait(scope = activeRankingScope) {
  const ranked = rankedAgents(scope), date = $("#ranking-date").value || today;
  const rankingTime = beijingRankingTimeLabel();
  const images = await Promise.all(ranked.map(agent => loadCanvasImageSafe(agent.image)));
  const canvas = document.createElement("canvas"); canvas.width = 1080; canvas.height = 1920;
  const context = canvas.getContext("2d"); paintExportBackground(context, 1080, 1920); drawExportTitle(context, 1080, rankingExportTitle(scope), `${date} · ${rankingTime}`);
  const compact = ranked.length > 10;
  const startY = compact ? 205 : 225;
  const rowGap = compact ? 130 : 145;
  const cardH = compact ? 112 : 124;
  const avatarSize = compact ? 88 : 94;
  ranked.forEach((agent, index) => {
    const y = startY + index * rowGap, profile = state.profiles[agent.id] || {};
    context.fillStyle = agent.rank <= 3 ? "rgba(74,61,28,.68)" : "rgba(16,29,40,.94)"; roundedRect(context, 50, y, 980, cardH, 18); context.fill();
    context.textAlign = "center"; context.fillStyle = "#ffc85a"; context.font = "900 34px sans-serif"; context.fillText(String(agent.rank), 100, y + cardH / 2 + 12);
    context.save(); context.beginPath(); context.arc(190, y + cardH / 2, avatarSize / 2, 0, Math.PI * 2); context.clip(); drawImageCover(context, images[index], 190 - avatarSize / 2, y + cardH / 2 - avatarSize / 2, avatarSize, avatarSize); context.restore();
    context.textAlign = "left"; context.fillStyle = "#fff"; context.font = compact ? "900 36px sans-serif" : "900 40px sans-serif"; context.fillText(agent.name, 265, y + cardH / 2 - 6);
    context.fillStyle = "#91a6b0"; context.font = "700 16px sans-serif"; context.fillText(`${profile.country || ""} · ${profile.alias || ""}`, 265, y + cardH / 2 + 27);
    context.textAlign = "center";
    context.fillStyle = "#ffc85a";
    context.font = compact ? "900 42px sans-serif" : "900 48px sans-serif";
    context.fillText(`${agent.total} 分`, 700, y + cardH / 2 + 13);
    context.fillStyle = "#d8e5e8";
    context.font = compact ? "900 22px sans-serif" : "900 25px sans-serif";
    context.fillText(`比分 ${agent.rate}%`, 890, y + cardH / 2 - 10);
    context.fillStyle = "#4cdbdc";
    context.fillText(`胜平负 ${agent.outcomeRate}%`, 890, y + cardH / 2 + 24);
  });
  downloadBlob(await canvasBlob(canvas), `${rankingExportTitle(scope)}-${date}-竖屏.png`);
}
async function exportRankingGraphic(format = "landscape", scope = activeRankingScope) {
  if (format === "portrait") return exportRankingPortrait(scope);
  const ranked = rankedAgents(scope);
  const date = $("#ranking-date").value || today;
  const rankingTime = beijingRankingTimeLabel();
  const images = await Promise.all(ranked.map(agent => loadCanvasImageSafe(agent.image)));
  const canvas = document.createElement("canvas");
  canvas.width = 1920;
  canvas.height = 1080;
  const context = canvas.getContext("2d");
  const gradient = context.createLinearGradient(0, 0, 1920, 1080);
  gradient.addColorStop(0, "#071018");
  gradient.addColorStop(.5, "#123441");
  gradient.addColorStop(1, "#071018");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 1920, 1080);
  context.strokeStyle = "rgba(76,219,220,.15)";
  for (let x = 0; x < 1920; x += 120) { context.beginPath(); context.moveTo(x, 0); context.lineTo(x, 1080); context.stroke(); }
  for (let y = 0; y < 1080; y += 120) { context.beginPath(); context.moveTo(0, y); context.lineTo(1920, y); context.stroke(); }
  context.textAlign = "center";
  context.fillStyle = "#ffc85a";
  context.font = "700 26px sans-serif";
  context.fillText("WORLD CUP · AI PREDICTION LEAGUE", 960, 55);
  context.fillStyle = "#fff";
  context.font = "900 62px sans-serif";
  context.fillText(rankingExportTitle(scope), 960, 125);
  context.fillStyle = "#91a6b0";
  context.font = "500 24px sans-serif";
  context.fillText(`${date} · ${rankingTime}`, 960, 168);
  ranked.forEach((agent, index) => {
    const twoColumns = ranked.length <= 10;
    const columns = twoColumns ? 2 : 3;
    const column = index % columns;
    const row = Math.floor(index / columns);
    const cardW = twoColumns ? 830 : 570;
    const cardH = twoColumns ? 138 : 165;
    const x = (twoColumns ? 95 : 60) + column * (twoColumns ? 875 : 610);
    const y = (twoColumns ? 205 : 210) + row * (twoColumns ? 162 : 200);
    const profile = state.profiles[agent.id] || {};
    context.fillStyle = agent.rank <= 3 ? "rgba(74,61,28,.62)" : "rgba(16,29,40,.94)";
    roundedRect(context, x, y, cardW, cardH, 22);
    context.fill();
    context.strokeStyle = agent.rank <= 3 ? "rgba(255,200,90,.6)" : "rgba(167,210,226,.2)";
    context.lineWidth = 2;
    context.stroke();
    context.fillStyle = "#ffc85a";
    context.font = "900 42px sans-serif";
    context.textAlign = "center";
    context.fillText(String(agent.rank), x + 42, y + cardH / 2 + 14);
    context.save();
    context.beginPath();
    context.arc(x + 112, y + cardH / 2, 46, 0, Math.PI * 2);
    context.clip();
    drawImageCover(context, images[index], x + 66, y + cardH / 2 - 46, 92, 92);
    context.restore();
    context.textAlign = "left";
    context.fillStyle = "#fff";
    context.font = "900 28px sans-serif";
    context.fillText(agent.name, x + 180, y + (twoColumns ? 47 : 52));
    context.fillStyle = "#91a6b0";
    context.font = "600 15px sans-serif";
    context.fillText(`${profile.country || ""} · ${profile.alias || ""}`, x + 180, y + (twoColumns ? 78 : 82));
    context.fillStyle = "#4cdbdc";
    context.font = "600 14px sans-serif";
    context.fillText(`世界 AI 排名 ${worldRankLabel(profile.worldRank || "无排名")}`, x + 180, y + (twoColumns ? 106 : 110));
    context.textAlign = "right";
    context.fillStyle = "#ffc85a";
    context.font = twoColumns ? "900 42px sans-serif" : "900 34px sans-serif";
    context.fillText(`${agent.total} 分`, x + cardW - 36, y + (twoColumns ? 58 : 58));
    context.fillStyle = "#d8e5e8";
    context.font = twoColumns ? "900 26px sans-serif" : "900 22px sans-serif";
    context.fillText(`比分 ${agent.rate}%`, x + cardW - 36, y + (twoColumns ? 96 : 96));
    context.fillStyle = "#4cdbdc";
    context.font = twoColumns ? "900 22px sans-serif" : "900 19px sans-serif";
    context.fillText(`胜平负 ${agent.outcomeRate}%`, x + cardW - 36, y + (twoColumns ? 128 : 128));
  });
  downloadBlob(await canvasBlob(canvas), `${rankingExportTitle(scope)}-${date}-横屏.png`);
}
async function drawStandingCard(context, group, x, y, width, height) {
  context.save();
  roundedRect(context, x, y, width, height, 18);
  context.clip();
  context.fillStyle = "rgba(16,29,40,.94)";
  roundedRect(context, x, y, width, height, 18);
  context.fill();
  context.strokeStyle = "rgba(167,210,226,.2)";
  context.lineWidth = 2;
  context.stroke();
  context.fillStyle = "#ffc85a";
  context.font = "900 24px sans-serif";
  context.textAlign = "left";
  context.fillText(group.group, x + 18, y + 34);
  for (const [index, row] of group.rows.entries()) {
    const rowY = y + 64 + index * 32;
    context.fillStyle = index < 2 ? "rgba(76,219,220,.12)" : "rgba(255,255,255,.035)";
    roundedRect(context, x + 14, rowY - 22, width - 28, 28, 8);
    context.fill();
    context.fillStyle = index < 2 ? "#4cdbdc" : "#91a6b0";
    context.font = "900 16px sans-serif";
    context.fillText(String(index + 1), x + 24, rowY);
    const flag = await loadCanvasImageSafe(flagPath(row.team));
    if (flag) context.drawImage(flag, x + 48, rowY - 17, 25, 16);
    context.fillStyle = "#fff";
    context.font = "800 15px sans-serif";
    drawFitText(context, row.team, x + 82, rowY, width - 210);
    context.textAlign = "right";
    context.fillStyle = "#ffc85a";
    context.font = "900 17px sans-serif";
    context.fillText(`${row.points}分`, x + width - 22, rowY);
    context.textAlign = "left";
  }
  context.restore();
}
function drawBracketLine(context, x1, y1, x2, y2, accent = false) {
  context.save();
  context.strokeStyle = accent ? "rgba(255,200,90,.7)" : "rgba(167,210,226,.34)";
  context.lineWidth = accent ? 3 : 2;
  context.beginPath();
  context.moveTo(x1, y1);
  context.lineTo((x1 + x2) / 2, y1);
  context.lineTo((x1 + x2) / 2, y2);
  context.lineTo(x2, y2);
  context.stroke();
  context.restore();
}
async function drawBracketTeam(context, team, x, y, width, align = "left", scale = 1) {
  const flagW = Math.round(46 * scale), flagH = Math.round(30 * scale);
  const flag = await loadCanvasImageSafe(flagPath(team));
  context.save();
  if (flag) context.drawImage(flag, align === "right" ? x + width - flagW : x, y, flagW, flagH);
  context.fillStyle = "#f7fbfc";
  context.font = `900 ${Math.round(20 * scale)}px sans-serif`;
  context.textAlign = align;
  const textX = align === "right" ? x + width - flagW - 10 : x + flagW + 10;
  drawFitText(context, team, textX, y + Math.round(23 * scale), width - flagW - 14);
  context.restore();
}
async function drawBracketMatchNode(context, match, x, y, width, height, options = {}) {
  const view = resolvedMatch(match);
  const small = options.small || false;
  context.save();
  context.fillStyle = options.final ? "rgba(180,28,34,.92)" : "rgba(16,29,40,.96)";
  roundedRect(context, x, y, width, height, options.final ? 12 : 14);
  context.fill();
  context.strokeStyle = options.final ? "rgba(255,255,255,.55)" : "rgba(76,219,220,.32)";
  context.lineWidth = 2;
  context.stroke();
  context.fillStyle = options.final ? "#fff" : "#4cdbdc";
  context.font = `900 ${small ? 13 : 15}px sans-serif`;
  context.textAlign = "center";
  context.fillText(match?.number || options.label || "待定", x + width / 2, y + (small ? 18 : 21));
  context.fillStyle = "#fff";
  context.font = `900 ${small ? 13 : 16}px sans-serif`;
  const text = match ? `${view.home} / ${view.away}` : (options.label || "待定");
  drawFitText(context, text, x + width / 2, y + height - (small ? 10 : 14), width - 18);
  context.restore();
}
async function drawRound32Leaf(context, match, x, y, width, height, side = "left", scale = 1) {
  const view = resolvedMatch(match);
  context.save();
  context.fillStyle = "rgba(255,255,255,.045)";
  roundedRect(context, x, y, width, height, 14);
  context.fill();
  context.strokeStyle = "rgba(167,210,226,.18)";
  context.stroke();
  context.fillStyle = "#ffc85a";
  context.font = `900 ${Math.round(14 * scale)}px sans-serif`;
  context.textAlign = side === "right" ? "right" : "left";
  context.fillText(`${match.number} · ${match.date.slice(5)} ${match.time || ""}`, side === "right" ? x + width - 12 : x + 12, y + Math.round(19 * scale));
  await drawBracketTeam(context, view.home, x + 12, y + Math.round(30 * scale), width - 24, side === "right" ? "right" : "left", scale);
  await drawBracketTeam(context, view.away, x + 12, y + Math.round(66 * scale), width - 24, side === "right" ? "right" : "left", scale);
  context.restore();
}
async function drawKnockoutTree(context, width, height, portrait = false) {
  const r32 = state.matches.filter(match => knockoutStageLabel(match) === "32强")
    .sort((a, b) => Number(a.id.slice(1)) - Number(b.id.slice(1)));
  context.save();
  context.fillStyle = "#f7f9fc";
  context.fillRect(0, 0, width, height);
  context.strokeStyle = "rgba(10,28,64,.06)";
  context.lineWidth = 1;
  for (let x = 0; x < width; x += portrait ? 90 : 120) { context.beginPath(); context.moveTo(x, 0); context.lineTo(x, height); context.stroke(); }
  for (let y = 0; y < height; y += portrait ? 90 : 120) { context.beginPath(); context.moveTo(0, y); context.lineTo(width, y); context.stroke(); }
  context.textAlign = "center";
  context.fillStyle = "#071942";
  context.font = `900 ${portrait ? 34 : 40}px sans-serif`;
  context.fillText("淘汰赛关系图", width / 2, portrait ? 70 : 58);
  context.fillStyle = "#8b0000";
  context.font = `900 ${portrait ? 24 : 30}px sans-serif`;
  context.fillText("32强 · 16强 · 8强 · 半决赛 · 决赛", width / 2, portrait ? 110 : 96);
  if (r32.length < 16) {
    context.fillStyle = "#fff";
    roundedRect(context, width * .15, height * .42, width * .7, 110, 22);
    context.fill();
    context.strokeStyle = "#071942";
    context.stroke();
    context.fillStyle = "#071942";
    context.font = `900 ${portrait ? 28 : 34}px sans-serif`;
    context.textAlign = "center";
    context.fillText("1/16决赛对阵待更新", width / 2, height * .42 + 66);
    context.restore();
    return;
  }

  const theme = {
    ink: "#071942",
    red: "#b00000",
    line: "#071942",
    border: "#071942",
    muted: "#51627a"
  };
  const cfg = portrait ? {
    titleY: 160, margin: 24, boxW: 174, boxH: 78, gapY: 178, nodeW: 118, nodeH: 58,
    r16X: 236, qfX: 374, sfX: 493, finalW: 170, finalH: 84, fontTeam: 21, fontNode: 21,
    flagW: 34, flagH: 22
  } : {
    titleY: 135, margin: 28, boxW: 220, boxH: 76, gapY: 92, nodeW: 160, nodeH: 64,
    r16X: 315, qfX: 535, sfX: 735, finalW: 220, finalH: 92, fontTeam: 24, fontNode: 25,
    flagW: 40, flagH: 26
  };
  const topLabels = portrait
    ? [["32强", cfg.margin + cfg.boxW / 2], ["16强", cfg.r16X + cfg.nodeW / 2], ["8强", cfg.qfX + cfg.nodeW / 2], ["半决赛", cfg.sfX + cfg.nodeW / 2], ["决赛", width / 2], ["半决赛", width - cfg.sfX - cfg.nodeW / 2], ["8强", width - cfg.qfX - cfg.nodeW / 2], ["16强", width - cfg.r16X - cfg.nodeW / 2], ["32强", width - cfg.margin - cfg.boxW / 2]]
    : [["32强", 115], ["16强", 395], ["8强", 615], ["半决赛", 815], ["决赛", width / 2], ["半决赛", width - 815], ["8强", width - 615], ["16强", width - 395], ["32强", width - 115]];
  context.fillStyle = theme.ink;
  context.font = `900 ${portrait ? 24 : 32}px sans-serif`;
  topLabels.forEach(([label, x]) => context.fillText(label, x, cfg.titleY));

  const drawLine = (x1, y1, x2, y2) => {
    context.save();
    context.strokeStyle = theme.line;
    context.lineWidth = portrait ? 3 : 4;
    context.beginPath();
    context.moveTo(x1, y1);
    context.lineTo((x1 + x2) / 2, y1);
    context.lineTo((x1 + x2) / 2, y2);
    context.lineTo(x2, y2);
    context.stroke();
    context.restore();
  };
  const drawNode = (x, y, w, h, label, final = false) => {
    context.save();
    context.fillStyle = final ? theme.red : "#fff";
    roundedRect(context, x, y, w, h, 12);
    context.fill();
    context.strokeStyle = final ? theme.red : theme.border;
    context.lineWidth = 2;
    context.stroke();
    context.textAlign = "center";
    context.fillStyle = final ? "#fff" : theme.ink;
    context.font = `900 ${final ? (portrait ? 31 : 34) : cfg.fontNode}px sans-serif`;
    context.textBaseline = "middle";
    context.fillText(label, x + w / 2, y + h / 2);
    context.textBaseline = "alphabetic";
    context.restore();
  };
  const drawTeamRow = async (team, x, y, w, align = "left") => {
    const flagX = align === "left" ? x + 16 : x + w - cfg.flagW - 16;
    const textX = align === "left" ? x + 16 + cfg.flagW + 12 : x + w - cfg.flagW - 28;
    await drawTeamFlag(context, team, flagX, y, cfg.flagW, cfg.flagH);
    context.textAlign = align;
    context.fillStyle = theme.ink;
    context.font = `900 ${cfg.fontTeam}px sans-serif`;
    drawFitText(context, team, textX, y + 8, w - cfg.flagW - 42);
  };
  const drawMatchBox = async (match, x, y, side = "left") => {
    const view = resolvedMatch(match);
    context.save();
    context.fillStyle = "#fff";
    roundedRect(context, x, y, cfg.boxW, cfg.boxH, 10);
    context.fill();
    context.strokeStyle = theme.border;
    context.lineWidth = 2;
    context.stroke();
    await drawTeamRow(view.home, x, y + cfg.boxH * .32, cfg.boxW, side === "right" ? "right" : "left");
    await drawTeamRow(view.away, x, y + cfg.boxH * .70, cfg.boxW, side === "right" ? "right" : "left");
    context.restore();
  };
  const nodeLabel = (match, fallback) => {
    if (!match) return "待定";
    const view = resolvedMatch(match);
    if (isUnresolvedTeam(view.home) || isUnresolvedTeam(view.away)) return fallback;
    return "晋级队";
  };
  const y0 = portrait ? 225 : 185;
  const leftX = cfg.margin;
  const rightX = width - cfg.margin - cfg.boxW;
  const leftNodes = {
    r16: [0, 1, 2, 3].map(i => ({ x: cfg.r16X, y: y0 + (i * 2 + .5) * cfg.gapY - cfg.nodeH / 2, n: 89 + i })),
    qf: [0, 1].map(i => ({ x: cfg.qfX, y: y0 + (i * 4 + 1.5) * cfg.gapY - cfg.nodeH / 2, n: 97 + i })),
    sf: [{ x: cfg.sfX, y: y0 + 3.5 * cfg.gapY - cfg.nodeH / 2, n: 101 }]
  };
  const rightNodes = {
    r16: [0, 1, 2, 3].map(i => ({ x: width - cfg.r16X - cfg.nodeW, y: y0 + (i * 2 + .5) * cfg.gapY - cfg.nodeH / 2, n: 93 + i })),
    qf: [0, 1].map(i => ({ x: width - cfg.qfX - cfg.nodeW, y: y0 + (i * 4 + 1.5) * cfg.gapY - cfg.nodeH / 2, n: 99 + i })),
    sf: [{ x: width - cfg.sfX - cfg.nodeW, y: y0 + 3.5 * cfg.gapY - cfg.nodeH / 2, n: 102 }]
  };
  for (let i = 0; i < 8; i += 1) {
    const ly = y0 + i * cfg.gapY, ry = ly;
    await drawMatchBox(r32[i], leftX, ly, "left");
    await drawMatchBox(r32[i + 8], rightX, ry, "right");
    const lNode = leftNodes.r16[Math.floor(i / 2)], rNode = rightNodes.r16[Math.floor(i / 2)];
    drawLine(leftX + cfg.boxW, ly + cfg.boxH / 2, lNode.x, lNode.y + cfg.nodeH / 2);
    drawLine(rightX, ry + cfg.boxH / 2, rNode.x + cfg.nodeW, rNode.y + cfg.nodeH / 2);
  }
  for (const node of leftNodes.r16) {
    drawNode(node.x, node.y, cfg.nodeW, cfg.nodeH, nodeLabel(matchByNumber(node.n), "晋级队"));
    const qf = leftNodes.qf[Math.floor((node.n - 89) / 2)];
    drawLine(node.x + cfg.nodeW, node.y + cfg.nodeH / 2, qf.x, qf.y + cfg.nodeH / 2);
  }
  for (const node of rightNodes.r16) {
    drawNode(node.x, node.y, cfg.nodeW, cfg.nodeH, nodeLabel(matchByNumber(node.n), "晋级队"));
    const qf = rightNodes.qf[Math.floor((node.n - 93) / 2)];
    drawLine(node.x, node.y + cfg.nodeH / 2, qf.x + cfg.nodeW, qf.y + cfg.nodeH / 2);
  }
  for (const node of leftNodes.qf) {
    drawNode(node.x, node.y, cfg.nodeW, cfg.nodeH, nodeLabel(matchByNumber(node.n), "晋级队"));
    drawLine(node.x + cfg.nodeW, node.y + cfg.nodeH / 2, leftNodes.sf[0].x, leftNodes.sf[0].y + cfg.nodeH / 2);
  }
  for (const node of rightNodes.qf) {
    drawNode(node.x, node.y, cfg.nodeW, cfg.nodeH, nodeLabel(matchByNumber(node.n), "晋级队"));
    drawLine(node.x, node.y + cfg.nodeH / 2, rightNodes.sf[0].x + cfg.nodeW, rightNodes.sf[0].y + cfg.nodeH / 2);
  }
  drawNode(leftNodes.sf[0].x, leftNodes.sf[0].y, cfg.nodeW, cfg.nodeH, nodeLabel(matchByNumber(101), "晋级队"));
  drawNode(rightNodes.sf[0].x, rightNodes.sf[0].y, cfg.nodeW, cfg.nodeH, nodeLabel(matchByNumber(102), "晋级队"));
  const finalX = width / 2 - cfg.finalW / 2;
  const finalY = y0 + 3.1 * cfg.gapY;
  const thirdY = finalY + (portrait ? 145 : 130);
  drawLine(leftNodes.sf[0].x + cfg.nodeW, leftNodes.sf[0].y + cfg.nodeH / 2, finalX, finalY + cfg.finalH / 2);
  drawLine(rightNodes.sf[0].x, rightNodes.sf[0].y + cfg.nodeH / 2, finalX + cfg.finalW, finalY + cfg.finalH / 2);
  drawNode(finalX, finalY, cfg.finalW, cfg.finalH, "待定", false);
  context.fillStyle = theme.red;
  context.font = `900 ${portrait ? 31 : 36}px sans-serif`;
  context.textAlign = "center";
  context.fillText("决赛", width / 2, finalY - 20);
  drawNode(finalX, thirdY, cfg.finalW, cfg.finalH * .82, "待定", false);
  context.fillStyle = theme.red;
  context.font = `900 ${portrait ? 28 : 32}px sans-serif`;
  context.fillText("三四名", width / 2, thirdY - 16);
  context.restore();
}
async function exportScheduleGraphic(format = "landscape") {
  const portrait = format === "portrait", width = portrait ? 1080 : 1920, height = portrait ? 1920 : 1080;
  const canvas = document.createElement("canvas"); canvas.width = width; canvas.height = height;
  const context = canvas.getContext("2d"); paintExportBackground(context, width, height);
  drawExportTitle(context, width, "赛程总览", "实时小组积分", portrait ? 70 : 55);
  const standings = groupStandings();
  const columns = portrait ? 2 : 4;
  const cardW = portrait ? 470 : 410, cardH = portrait ? 200 : 188;
  const startX = portrait ? 50 : 110, startY = portrait ? 230 : 190;
  const gapX = portrait ? 500 : 430, gapY = portrait ? 220 : 198;
  for (const [index, group] of standings.entries()) {
    await drawStandingCard(context, group, startX + (index % columns) * gapX, startY + Math.floor(index / columns) * gapY, cardW, cardH);
  }
  downloadBlob(await canvasBlob(canvas), `赛程总览-${$("#ranking-date").value || today}-${portrait ? "竖屏" : "横屏"}.png`);
}
async function exportKnockoutGraphic(format = "landscape") {
  const date = $("#ranking-date").value || today;
  const url = format === "portrait" ? KNOCKOUT_BRACKET_PORTRAIT_IMAGE : KNOCKOUT_BRACKET_IMAGE;
  const extension = url.split(".").pop() || "png";
  return downloadAssetLink(url, `淘汰赛关系图-${date}-${format === "portrait" ? "竖屏" : "横屏"}.${extension}`);
}
async function exportAgentPortrait(agentId) {
  const data = agentProfileData(agentId), image = await loadCanvasImageSafe(data.image);
  const canvas = document.createElement("canvas"); canvas.width = 1080; canvas.height = 1920;
  const context = canvas.getContext("2d"); paintExportBackground(context, 1080, 1920); drawExportTitle(context, 1080, data.name, `${data.alias} · 来自 ${data.country}`);
  context.save(); roundedRect(context, 80, 230, 920, 760, 34); context.clip(); drawImageCover(context, image, 80, 230, 920, 760); context.restore();
  context.fillStyle = "rgba(7,16,24,.84)"; roundedRect(context, 80, 1025, 920, 255, 26); context.fill();
  context.fillStyle = "#ffc85a"; context.font = "900 34px sans-serif"; context.fillText(`${rankingScopeTitle(data.profileScope)} · TOP ${data.rank}`, 120, 1085);
  context.fillStyle = "#fff"; context.font = "900 44px sans-serif"; context.fillText(`${data.total} 分 · 比分 ${data.rate}% · 胜平负 ${data.outcomeRate}%`, 120, 1150);
  context.fillStyle = "#d8e5e8"; context.font = "700 24px sans-serif"; context.fillText(`世界 AI 排名${worldRankLabel(data.worldRank)} · 完赛预测 ${data.predicted} 场`, 120, 1200);
  context.fillStyle = "#91a6b0"; context.font = "600 22px sans-serif"; wrapCanvasText(context, `分析风格：${data.style}`, 120, 1240, 830, 32, 2);
  drawHitRecordColumns(context, data.hitRecords, 80, 1335, 920, 400, {
    rowsPerColumn: 4, limit: 16, titleSize: 34, titleGap: 52, gapX: 14, gapY: 12,
    maxCardH: 72, teamSize: 22, radius: 16, emptySize: 25
  });
  downloadBlob(await canvasBlob(canvas), `${data.name}-个人数据-${data.date}-竖屏.png`);
}
async function exportAgentGraphic(agentId, format = "landscape") {
  if (format === "portrait") return exportAgentPortrait(agentId);
  const data = agentProfileData(agentId);
  const canvas = document.createElement("canvas");
  canvas.width = 1920;
  canvas.height = 1080;
  const context = canvas.getContext("2d");
  const gradient = context.createLinearGradient(0, 0, 1920, 1080);
  gradient.addColorStop(0, "#071018");
  gradient.addColorStop(.55, "#123441");
  gradient.addColorStop(1, "#071018");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 1920, 1080);
  context.strokeStyle = "rgba(76,219,220,.15)";
  for (let x = 0; x < 1920; x += 120) { context.beginPath(); context.moveTo(x, 0); context.lineTo(x, 1080); context.stroke(); }
  for (let y = 0; y < 1080; y += 120) { context.beginPath(); context.moveTo(0, y); context.lineTo(1920, y); context.stroke(); }
  const image = await loadCanvasImageSafe(data.image);
  context.save();
  roundedRect(context, 100, 120, 600, 840, 36);
  context.clip();
  drawImageCover(context, image, 100, 120, 600, 840);
  context.restore();
  context.fillStyle = "#ffc85a";
  context.font = "700 25px sans-serif";
  context.fillText("WORLD CUP · AI PREDICTION LEAGUE", 780, 110);
  context.fillStyle = "#fff";
  context.font = "900 66px sans-serif";
  context.fillText(data.name, 780, 200);
  context.fillStyle = "#ffc85a";
  context.font = "700 28px sans-serif";
  context.fillText(data.alias, 780, 250);
  context.fillStyle = "#d8e5e8";
  context.font = "600 22px sans-serif";
  context.fillText(`来自 ${data.country} · 世界 AI 排名${worldRankLabel(data.worldRank)}`, 780, 290);
  context.fillStyle = "#91a6b0";
  context.font = "500 20px sans-serif";
  wrapCanvasText(context, `分析风格：${data.style}`, 780, 335, 1060, 30, 2);
  const metrics = [[`${rankingScopeTitle(data.profileScope)}排名`, `TOP ${data.rank}`], ["累计积分", `${data.total} 分`], ["比分命中率", `${data.rate}%`], ["胜平负命中率", `${data.outcomeRate}%`], ["完赛预测场次", `${data.predicted} 场`]];
  metrics.forEach(([label, value], index) => {
    const columns = index < 4 ? 2 : 1;
    const x = columns === 1 ? 780 : 780 + (index % 2) * 500;
    const y = index < 4 ? 400 + Math.floor(index / 2) * 145 : 690;
    const w = columns === 1 ? 950 : 450;
    context.fillStyle = "rgba(16,29,40,.94)";
    roundedRect(context, x, y, w, 118, 20);
    context.fill();
    context.fillStyle = "#91a6b0";
    context.font = "600 22px sans-serif";
    context.fillText(label, x + 28, y + 42);
    context.fillStyle = "#ffc85a";
    context.font = "900 46px sans-serif";
    context.fillText(value, x + 28, y + 95);
  });
  drawHitRecordColumns(context, data.hitRecords, 780, 790, 950, 245, {
    rowsPerColumn: 5, limit: 20, titleSize: 30, titleGap: 44, gapX: 14, gapY: 9,
    maxCardH: 31, teamSize: 14, radius: 10
  });
  const blob = await canvasBlob(canvas);
  downloadBlob(blob, `${data.name}-个人数据-${data.date}-横屏.png`);
}
async function exportAnalysisGraphic(matchId, agentId, format = "landscape") {
  const match = state.matches.find(item => item.id === matchId), agent = AGENTS.find(item => item.id === agentId);
  const prediction = match?.predictions?.[agentId], profile = state.profiles[agentId];
  if (!match || !agent || !prediction) return;
  const view = resolvedMatch(match);
  const portrait = format === "portrait", width = portrait ? 1080 : 1920, height = portrait ? 1920 : 1080;
  const canvas = document.createElement("canvas"); canvas.width = width; canvas.height = height;
  const context = canvas.getContext("2d"), image = await loadCanvasImageSafe(agent.image);
  paintExportBackground(context, width, height);
  drawExportTitle(context, width, "选手预测依据", matchMetaText(match));
  const imageSize = portrait ? 210 : 250, imageX = portrait ? 80 : 120, imageY = portrait ? 230 : 225;
  context.save(); context.beginPath(); context.arc(imageX + imageSize / 2, imageY + imageSize / 2, imageSize / 2, 0, Math.PI * 2); context.clip(); drawImageCover(context, image, imageX, imageY, imageSize, imageSize); context.restore();
  context.fillStyle = "#fff"; context.font = portrait ? "900 54px sans-serif" : "900 62px sans-serif"; context.fillText(agent.name, imageX + imageSize + 45, imageY + 75);
  context.fillStyle = "#ffc85a"; context.font = portrait ? "700 28px sans-serif" : "700 32px sans-serif"; context.fillText(profile.alias, imageX + imageSize + 45, imageY + 125);
  context.fillStyle = "#91a6b0"; context.font = "500 22px sans-serif"; wrapCanvasText(context, profile.style, imageX + imageSize + 45, imageY + 175, portrait ? 620 : 1100, 32, 3);
  const boxX = portrait ? 80 : 120, boxY = portrait ? 490 : 500, boxW = width - boxX * 2, boxH = portrait ? 330 : 235;
  context.fillStyle = "rgba(16,29,40,.95)"; roundedRect(context, boxX, boxY, boxW, boxH, 26); context.fill();
  const flagW = portrait ? 120 : 110, flagH = portrait ? 74 : 68;
  await drawTeamFlag(context, view.home, portrait ? 185 : 360, boxY + 105, flagW, flagH);
  await drawTeamFlag(context, view.away, portrait ? 775 : 1450, boxY + 105, flagW, flagH);
  context.textAlign = "center"; context.fillStyle = "#fff"; context.font = portrait ? "900 38px sans-serif" : "900 44px sans-serif";
  context.fillText(view.home, portrait ? 245 : 415, boxY + (portrait ? 200 : 185)); context.fillText(view.away, portrait ? 835 : 1505, boxY + (portrait ? 200 : 185));
  context.fillStyle = "#ffc85a"; context.font = portrait ? "900 72px sans-serif" : "900 82px sans-serif"; context.fillText(`${prediction.home} : ${prediction.away}`, width / 2, boxY + 125);
  context.textAlign = "left"; context.fillStyle = "#ffc85a"; context.font = "900 30px sans-serif"; context.fillText("分析依据", boxX, boxY + boxH + 65);
  context.fillStyle = "#e5ecee"; context.font = portrait ? "500 27px sans-serif" : "500 28px sans-serif";
  const penalty = penaltyAnalysis(match, prediction, agent);
  const reasonText = `${penalty ? `${penalty}\n` : ""}${prediction.reason || "暂无分析依据"}`;
  wrapCanvasText(context, reasonText, boxX, boxY + boxH + 120, boxW, portrait ? 46 : 44, portrait ? 18 : 7);
  downloadBlob(await canvasBlob(canvas), `${agent.name}-${view.home}-VS-${view.away}-预测依据-${portrait ? "竖屏" : "横屏"}.png`);
}
function dailyRecords(agentId, date) {
  const tomorrow = new Date(`${date}T12:00:00`);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowDate = `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, "0")}-${String(tomorrow.getDate()).padStart(2, "0")}`;
  const all = agentRecords(agentId);
  return { todayRecords: all.filter(record => record.date === date), tomorrowRecords: all.filter(record => record.date === tomorrowDate), tomorrowDate };
}
async function exportDailyGraphic(agentId, format = "landscape", scope = "all") {
  const agents = rankingAgentsFor(scope);
  const selectedAgent = agents.find(agent => agent.id === agentId) || agents[0] || AGENTS[0];
  const date = $("#ranking-date").value || today, data = agentProfileData(selectedAgent.id), records = dailyRecords(selectedAgent.id, date);
  const portrait = format === "portrait", width = portrait ? 1080 : 1920, height = portrait ? 1920 : 1080;
  const canvas = document.createElement("canvas"); canvas.width = width; canvas.height = height;
  const context = canvas.getContext("2d"), image = await loadCanvasImageSafe(data.image);
  paintExportBackground(context, width, height);
  if (portrait) drawExportTitle(context, width, "世界杯比赛AI预测", `${exportScopeTitle(scope)} · ${records.tomorrowDate} · 明日比赛 · ${data.name}`, 125);
  else drawExportTitle(context, width, "世界杯比赛AI预测", `${exportScopeTitle(scope)} · ${records.tomorrowDate} · 明日比赛 · ${data.name}`);
  const avatar = portrait ? 480 : 130, ax = portrait ? 300 : 120, ay = portrait ? 320 : 205;
  if (portrait) {
    context.save(); roundedRect(context, ax, ay, avatar, avatar, 32); context.clip(); drawImageCover(context, image, ax, ay, avatar, avatar); context.restore();
    context.textAlign = "center"; context.fillStyle = "#fff"; context.font = "900 50px sans-serif"; context.fillText(data.name, 540, 850);
    context.fillStyle = "#ffc85a"; context.font = "700 27px sans-serif"; context.fillText(`${data.alias} · 明日 ${records.tomorrowRecords.length} 场预测`, 540, 896); context.textAlign = "left";
  } else {
    context.save(); context.beginPath(); context.arc(ax + avatar / 2, ay + avatar / 2, avatar / 2, 0, Math.PI * 2); context.clip(); drawImageCover(context, image, ax, ay, avatar, avatar); context.restore();
    context.fillStyle = "#fff"; context.font = "900 48px sans-serif"; context.fillText(data.name, ax + avatar + 35, ay + 60);
    context.fillStyle = "#91a6b0"; context.font = "600 22px sans-serif"; context.fillText(`${data.alias} · 明日 ${records.tomorrowRecords.length} 场预测`, ax + avatar + 35, ay + 105);
  }
  const list = records.tomorrowRecords.slice(0, 8);
  const columns = portrait ? 1 : 2, cardW = portrait ? 760 : 800, startX = portrait ? 145 : 120, startY = portrait ? 950 : 410, gapX = 880, gapY = portrait ? 122 : 150;
  for (const [index, record] of list.entries()) {
    const x = startX + (index % columns) * gapX, y = startY + Math.floor(index / columns) * gapY;
    context.fillStyle = "rgba(16,56,67,.94)";
    roundedRect(context, x, y, cardW, portrait ? 104 : 120, 18); context.fill();
    context.strokeStyle = "rgba(76,219,220,.55)"; context.lineWidth = 3; context.stroke();
    await drawTeamFlag(context, record.home, x + (portrait ? 55 : 25), y + (portrait ? 62 : 66), portrait ? 68 : 68, portrait ? 42 : 42);
    await drawTeamFlag(context, record.away, x + cardW - (portrait ? 123 : 95), y + (portrait ? 62 : 66), portrait ? 68 : 68, portrait ? 42 : 42);
    context.textAlign = "left"; context.fillStyle = "#4cdbdc"; context.font = "800 18px sans-serif";
    context.fillText("明日比赛预测", x + (portrait ? 145 : 120), y + 34);
    context.fillStyle = "#fff"; context.font = portrait ? "900 24px sans-serif" : "900 25px sans-serif"; context.fillText(record.home, x + (portrait ? 145 : 120), y + 78);
    context.textAlign = "right"; context.fillText(record.away, x + cardW - (portrait ? 145 : 120), y + 78);
    context.textAlign = "center"; context.fillStyle = "#ffc85a"; context.font = portrait ? "900 42px sans-serif" : "900 38px sans-serif"; context.fillText(`${record.prediction.home} : ${record.prediction.away}`, x + cardW / 2, y + 72);
    context.textAlign = "left";
  }
  downloadBlob(await canvasBlob(canvas), `${data.name}-${date}-选手比赛预测-${exportScopeTitle(scope)}-${portrait ? "竖屏" : "横屏"}.png`);
}
function renderPredictionDetails(match) {
  return `<div class="match-predictions">
    <div class="prediction-detail-head"><strong>12 位选手比分预测</strong><span>再次点击比赛卡可收起</span></div>
    <div class="prediction-results">${AGENTS.map(agent => {
      const prediction = match.predictions?.[agent.id];
      const pointLabel = predictionPointLabel(match, agent.id);
      const hit = Boolean(pointLabel);
      const penalty = penaltyAnalysis(match, prediction, agent);
      return `<div class="prediction-result ${hit ? "hit" : ""} ${prediction ? "" : "unpredicted"} ${prediction?.reason ? "has-analysis" : ""}" ${prediction?.reason ? `data-analysis-agent="${agent.id}" data-analysis-match="${match.id}" role="button" tabindex="0"` : ""}>
        <img src="${agent.image}" alt="${agent.name}">
        <span>${agent.name}</span>
        <strong>${prediction ? `${prediction.home} : ${prediction.away}` : "未预测"}</strong>
        ${penaltyBadgeHtml(match, prediction, agent)}
        ${hit ? `<b>${escapeHtml(pointLabel)}</b>` : (prediction?.reason ? "<b>点击查看分析依据</b>" : "")}
      </div>`;
    }).join("")}</div>
  </div>`;
}
function renderStats() {
  const completed = state.matches.filter(m => isOfficialResult(m.result)).length;
  const predictions = state.matches.reduce((n, m) => n + Object.keys(m.predictions || {}).length, 0);
  const top = rankedAgents("ai")[0];
  $("#stats-grid").innerHTML = [
    ["比赛总数", state.matches.length], ["已完赛", completed], ["已提交预测", predictions], ["当前领跑", top ? `${top.name} · ${top.total}分` : "暂无"]
  ].map(([label, value]) => `<div class="stat-card"><span>${label}</span><strong>${value}</strong></div>`).join("");
}
function renderTreeMatch(match, compact = false) {
  if (!match) return "";
  const view = resolvedMatch(match);
  const placeholder = isUnresolvedTeam(view.home) || isUnresolvedTeam(view.away);
  return `<button class="tree-match ${compact ? "compact" : ""}" data-match-jump="${match.id}">
    <span class="tree-meta">${escapeHtml(match.number)} · ${escapeHtml(match.date.slice(5))} ${escapeHtml(match.time || "")}</span>
    <div class="tree-team">${placeholder ? "" : flagHtml(view.home)}<strong>${escapeHtml(view.home)}</strong></div>
    <div class="tree-team">${placeholder ? "" : flagHtml(view.away)}<strong>${escapeHtml(view.away)}</strong></div>
  </button>`;
}
function renderKnockoutTreePreview() {
  return `<figure class="static-knockout-figure">
    <img src="${KNOCKOUT_BRACKET_IMAGE}" alt="淘汰赛关系图">
    <figcaption>静态淘汰赛关系图 · 后续手动替换同名图片即可更新</figcaption>
  </figure>`;
}
function renderScheduleOverview() {
  const standings = groupStandings();
  $("#schedule-overview").innerHTML = `
    <div class="standings-grid">
      ${standings.map((group, index) => `<details class="standing-card panel" data-standing-group="${group.group}" data-standing-row="${Math.floor(index / 3)}">
        <summary class="standing-head"><strong>${group.group}</strong><span>${group.rows[0]?.team || "待定"} 领跑 · 点击展开</span></summary>
        <div class="standing-row standing-header"><span>排名</span><span>球队</span><span>场</span><span>胜/平/负</span><span>进/失</span><span>积分</span></div>
        ${group.rows.map((row, index) => `<div class="standing-row ${index < 2 ? "advance" : ""}">
          <span class="standing-rank">${index + 1}</span>
          <button class="standing-team ${row.team === highlightedTeam ? "active" : ""}" data-team-jump="${escapeHtml(row.team)}">${flagHtml(row.team)}<strong>${escapeHtml(row.team)}</strong></button>
          <span>${row.played}</span>
          <span>${row.win}/${row.draw}/${row.loss}</span>
          <span>${row.gf}/${row.ga}</span>
          <b>${row.points}</b>
        </div>`).join("")}
      </details>`).join("")}
    </div>
    <details class="knockout-panel panel">
      <summary class="knockout-title"><strong>淘汰赛关系图</strong><span>分阶段路线 · 点击展开查看</span></summary>
      <div class="knockout-actions"><button class="screenshot-button" data-export-knockout="landscape">导出横屏图片</button><button class="screenshot-button" data-export-knockout="portrait">导出竖屏图片</button></div>
      ${renderKnockoutTreePreview()}
    </details>`;
}
function renderRanking() {
  const date = $("#ranking-date").value || today;
  const ranked = rankedAgents(activeRankingScope);
  $("#ranking-caption").textContent = `${date} · ${rankingScopeTitle(activeRankingScope)} · 截至当日累计排名`;
  $$("[data-ranking-scope]").forEach(button => button.classList.toggle("active", button.dataset.rankingScope === activeRankingScope));
  $("#podium").innerHTML = ranked.slice(0, 3).map((a, i) => `
    <article class="podium-card agent-link" data-agent-profile="${a.id}" role="button" tabindex="0">
      <img src="${a.image}" alt="${a.name}">
      <div class="podium-info"><b>TOP ${a.rank}</b><strong>${a.name}</strong><span>${a.total} 分 · 今日命中 ${a.dailyHits}</span></div>
    </article>`).join("");
  $("#leaderboard").innerHTML = `
    <div class="rank-row header"><span>排名</span><span></span><span>${activeRankingScope === "ai" ? "智能体" : "选手"}</span><span>总分</span><span>今日命中</span><span>总命中数</span><span>比分命中率</span><span>胜平负率</span></div>
    ${ranked.map((a, i) => `<div class="rank-row agent-link" data-agent-profile="${a.id}" role="button" tabindex="0">
      <span class="rank-number">${a.rank}</span><img class="rank-avatar" src="${a.image}" alt="${a.name}">
      <div class="rank-name"><strong>${a.name}</strong><span>完赛预测 ${a.predicted} 场</span></div>
      <div class="rank-metric"><strong>${a.total}</strong><span>积分</span></div>
      <div class="rank-metric"><strong>${a.dailyHits}</strong><span>当日</span></div>
      <div class="rank-metric"><strong>${a.totalHits}</strong><span>累计命中</span></div>
      <div class="rank-metric"><strong>${a.rate}%</strong><span>精准比分</span></div>
      <div class="rank-metric"><strong>${a.outcomeRate}%</strong><span>胜平负</span></div>
    </div>`).join("")}`;
}
function renderDailyPredictions() {
  const date = $("#ranking-date").value || today;
  const agent = AGENTS.find(item => item.id === activeDailyAgentId) || AGENTS[0];
  const profile = state.profiles[agent.id], records = dailyRecords(agent.id, date);
  $("#daily-caption").textContent = `${date} · ${agent.name}`;
  $("#daily-agent-tabs").innerHTML = AGENTS.map(item => `<button class="daily-agent-tab ${item.id === agent.id ? "active" : ""}" data-daily-agent="${item.id}">
    <img src="${item.image}" alt="${item.name}"><strong>${item.name}</strong>
  </button>`).join("");
  const recordHtml = record => `<div class="daily-record">
    <span>${record.date === date ? "当日" : "明日"}</span>
    <strong>${escapeHtml(record.home)} VS ${escapeHtml(record.away)}</strong>
    <b>${record.prediction.home} : ${record.prediction.away}</b>
  </div>`;
  $("#daily-predictions").innerHTML = `<div class="daily-player-head"><img src="${agent.image}" alt="${agent.name}"><div><strong>${agent.name}</strong><span>${escapeHtml(profile.alias)} · ${escapeHtml(profile.style)}</span></div></div>
    <div class="daily-group-title"><strong>当日比赛预测</strong><span>${date} · ${records.todayRecords.length} 场</span></div>
    <div class="daily-record-grid">${records.todayRecords.length ? records.todayRecords.map(recordHtml).join("") : '<div class="agent-no-records">当日暂无比赛预测</div>'}</div>
    <div class="daily-group-title"><strong>明日比赛预测</strong><span>${records.tomorrowDate} · ${records.tomorrowRecords.length} 场</span></div>
    <div class="daily-record-grid">${records.tomorrowRecords.length ? records.tomorrowRecords.map(recordHtml).join("") : '<div class="agent-no-records">明日暂无比赛预测</div>'}</div>`;
}
function renderMatches() {
  const filter = activeMatchFilter;
  $$(".quick-filter").forEach(button => button.classList.toggle("active", button.dataset.matchFilterButton === filter));
  $("#match-search").classList.toggle("match-search-highlight", Boolean(highlightedTeam && $("#match-search").value === highlightedTeam));
  const query = $("#match-search").value.trim().toLowerCase();
  const sortedMatches = [...state.matches].sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));
  const queryMatches = m => {
    const view = resolvedMatch(m);
    return !query || `${view.home} ${view.away} ${m.home} ${m.away} ${m.stage} ${m.number}`.toLowerCase().includes(query);
  };
  const matches = sortedMatches.filter(m => {
    const filterPass = matchFilterPass(m, filter);
    const view = resolvedMatch(m);
    const queryPass = !query || `${view.home} ${view.away} ${m.home} ${m.away} ${m.stage} ${m.number}`.toLowerCase().includes(query);
    return (filterPass || m.id === pinnedMatchId) && queryPass;
  });
  const cardHtml = m => {
    const view = resolvedMatch(m);
    const hits = hitAgents(m);
    const predictionCount = Object.keys(m.predictions || {}).length;
    const expanded = expandedMatches.has(m.id);
    return `<article class="match-card ${expanded ? "expanded" : ""} ${predictionCount ? "has-predictions" : ""}" data-toggle="${predictionCount ? m.id : ""}" ${predictionCount ? 'role="button" tabindex="0"' : ""}>
      <div class="match-top"><span>${escapeHtml(m.number)} · ${escapeHtml(displayStage(m.stage))}</span><span>北京时间 ${m.date} ${m.time || ""}</span></div>
      <div class="versus">
        <span class="team home-team"><strong>${escapeHtml(view.home)}</strong>${flagHtml(view.home)}</span>
        <span class="score">${resultScoreHtml(m)}</span>
        <span class="team away-team">${flagHtml(view.away)}<strong>${escapeHtml(view.away)}</strong></span>
      </div>
      <div class="match-summary"><span class="status ${m.result ? "complete" : ""}">${m.result ? "已完赛" : "等待赛果"} · ${predictionCount}/${AGENTS.length} 已预测</span>
      <span class="hit-names">${predictionCount ? (expanded ? "点击收起预测" : "点击查看 12 位预测") : (m.result ? "本场暂无预测" : "预测进行中")}</span></div>
      <div class="card-actions">${READ_ONLY_MODE ? "" : `<button data-predict="${m.id}" class="primary">录入预测 / 赛果</button>`}${predictionCount ? `<button data-screenshot-ai="${m.id}" class="screenshot-button">AI 10人榜横屏</button><button data-screenshot-ai-portrait="${m.id}" class="screenshot-button">AI 10人榜竖屏</button><button data-screenshot-all="${m.id}" class="screenshot-button">12人机榜横屏</button><button data-screenshot-all-portrait="${m.id}" class="screenshot-button">12人机榜竖屏</button>` : ""}${READ_ONLY_MODE ? "" : `<button data-edit="${m.id}">编辑比赛</button><button data-delete="${m.id}" class="danger-ghost">删除</button>`}</div>
      ${expanded ? renderPredictionDetails(m) : ""}
    </article>`;
  };
  const completed = filter === "pending"
    ? sortedMatches.filter(m => isOfficialResult(m.result) && queryMatches(m))
    : [];
  const completedBlock = completed.length ? `<details class="completed-fold">
    <summary><strong>已完成比赛集合</strong><span>${completed.length} 场 · 点击展开回看赛果与预测</span></summary>
    <div class="completed-match-grid">${completed.map(cardHtml).join("")}</div>
  </details>` : "";
  if (!matches.length && !completedBlock) {
    $("#matches").innerHTML = $("#empty-template").innerHTML;
    return;
  }
  $("#matches").innerHTML = `${matches.map(cardHtml).join("")}${completedBlock}`;
}
function render() { renderStats(); renderScheduleOverview(); renderRanking(); renderDailyPredictions(); renderMatches(); }
function jumpToMatchCenter({ team, matchId } = {}) {
  const match = matchId
    ? state.matches.find(item => item.id === matchId)
    : [...state.matches]
      .sort((a, b) =>
        (isOfficialResult(a.result) - isOfficialResult(b.result))
        || `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`)
      )
      .find(item => {
        const view = resolvedMatch(item);
        return view.home === team || view.away === team || item.home === team || item.away === team;
      });
  if (!match) return;
  activeMatchFilter = "all";
  highlightedTeam = team || "";
  $("#match-search").value = team || match.number;
  expandedMatches.clear();
  renderMatches();
  renderScheduleOverview();
  document.querySelector(".section-block:last-of-type")?.scrollIntoView({ behavior: "smooth", block: "start" });
  setTimeout(() => document.querySelector(`[data-toggle="${match.id}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" }), 150);
}

function openMatchDialog(match = null) {
  if (READ_ONLY_MODE) return;
  $("#dialog-title").textContent = match ? "编辑比赛" : "新增比赛";
  $("#match-id").value = match?.id || "";
  $("#match-number").value = match?.number || `M${String(state.matches.length + 1).padStart(2, "0")}`;
  $("#match-date").value = match?.date || today;
  $("#match-stage").value = match?.stage || "小组赛";
  $("#match-time").value = match?.time || "20:00";
  $("#home-team").value = match?.home || "";
  $("#away-team").value = match?.away || "";
  $("#match-dialog").showModal();
}
function openPredictionDialog(match) {
  if (READ_ONLY_MODE) return;
  const view = resolvedMatch(match);
  $("#prediction-match-id").value = match.id;
  $("#prediction-title").textContent = `${view.home} VS ${view.away}`;
  $("#prediction-fields").innerHTML = AGENTS.map(agent => {
    const p = match.predictions?.[agent.id];
    return `<div class="prediction-row">
      <img src="${agent.image}" alt="${agent.name}"><label>${agent.name}</label>
      <div class="score-inputs"><input data-agent="${agent.id}" data-side="home" type="number" min="0" max="30" value="${p?.home ?? ""}" placeholder="-"><b>:</b><input data-agent="${agent.id}" data-side="away" type="number" min="0" max="30" value="${p?.away ?? ""}" placeholder="-"></div>
    </div>`;
  }).join("");
  $("#result-home").value = match.result?.home ?? "";
  $("#result-away").value = match.result?.away ?? "";
  $("#penalty-home").value = match.result?.penaltyHome ?? "";
  $("#penalty-away").value = match.result?.penaltyAway ?? "";
  $("#penalty-winner").innerHTML = `
    <option value="">自动判定晋级方</option>
    <option value="home">${escapeHtml(view.home)} 点球晋级</option>
    <option value="away">${escapeHtml(view.away)} 点球晋级</option>
  `;
  $("#penalty-winner").value = match.result?.winner ?? "";
  $("#prediction-dialog").showModal();
}
function openAgentDialog(agentId) {
  activeAgentId = agentId;
  const data = agentProfileData(agentId);
  $("#agent-dialog-title").textContent = data.name;
  $("#agent-profile").innerHTML = `<div class="agent-profile-hero">
    <img src="${data.image}" alt="${data.name}">
    <div class="agent-profile-copy">
      <span class="agent-top">${rankingScopeTitle(data.profileScope)} · TOP ${data.rank}</span>
      <h4>${data.name}</h4>
      <strong class="agent-alias">${escapeHtml(data.alias)}</strong>
      <p>来自 ${escapeHtml(data.country)} · 世界 AI 排名${worldRankLabel(data.worldRank)}</p>
      <div class="agent-style"><span>分析风格</span>${escapeHtml(data.style)}</div>
      <div class="agent-metrics">
        <div><span>累计积分</span><strong>${data.total}</strong></div>
        <div><span>比分命中率</span><strong>${data.rate}%</strong></div>
        <div><span>胜平负命中率</span><strong>${data.outcomeRate}%</strong></div>
        <div><span>完赛预测场次</span><strong>${data.predicted}</strong></div>
        <div><span>已出赛果</span><strong>${data.completed}</strong></div>
      </div>
    </div>
  </div>
  <div class="agent-prediction-stats">
    <div><span>预测中</span><strong>${data.pendingRecords.length}</strong></div>
    <div><span>已完赛</span><strong>${data.completed}</strong></div>
    <div><span>精准命中</span><strong>${data.hitRecords.length}</strong></div>
    <div><span>未命中</span><strong>${data.missedRecords.length}</strong></div>
  </div>
  <div class="agent-records-head"><strong>已完赛预测数据</strong><span>${data.completed} 场</span></div>
  <div class="agent-records">${data.completed ? data.records.filter(record => record.result).map(record => `<div class="agent-record ${record.hit ? "hit" : ""}">
    <span>${record.date}</span><strong>${escapeHtml(record.home)} ${record.prediction.home}:${record.prediction.away} ${escapeHtml(record.away)}</strong>
    <b>${record.hit ? `得分 +${record.pointDetail.points}` : (record.result ? `赛果 ${resultScoreText(record)}${resultExtraText(record) ? `（${resultExtraText(record)}）` : ""}` : "等待赛果")}</b>
  </div>`).join("") : '<div class="agent-no-records">暂时还没有已完赛预测</div>'}</div>
  <div class="agent-records-head"><strong>预测中的比赛</strong><span>${data.pendingRecords.length} 场</span></div>
  <div class="agent-records pending-records">${data.pendingRecords.length ? data.pendingRecords.map(record => `<div class="agent-record pending">
    <span>${record.date}</span><strong>${escapeHtml(record.home)} ${record.prediction.home}:${record.prediction.away} ${escapeHtml(record.away)}</strong>
    <b>等待赛果</b>
  </div>`).join("") : '<div class="agent-no-records">目前没有预测中的比赛</div>'}</div>`;
  if (!$("#agent-dialog").open) $("#agent-dialog").showModal();
}
function openAnalysisDialog(matchId, agentId) {
  const match = state.matches.find(item => item.id === matchId);
  const agent = AGENTS.find(item => item.id === agentId);
  const profile = state.profiles[agentId];
  const prediction = match?.predictions?.[agentId];
  if (!match || !agent || !prediction) return;
  const view = resolvedMatch(match);
  activeAnalysis = { matchId, agentId };
  const penalty = penaltyAnalysis(match, prediction, agent);
  $("#analysis-title").textContent = `${agent.name} · ${view.home} ${prediction.home}:${prediction.away} ${view.away}`;
  $("#analysis-content").innerHTML = `<div class="analysis-agent">
    <img src="${agent.image}" alt="${agent.name}">
    <div><strong>${escapeHtml(profile.alias)}</strong><span>${escapeHtml(profile.style)}</span></div>
  </div>
  <div class="analysis-match">${flagHtml(view.home)}<strong>${escapeHtml(view.home)} ${prediction.home} : ${prediction.away} ${escapeHtml(view.away)}</strong>${flagHtml(view.away)}</div>
  ${penalty ? `<div class="analysis-reason penalty-reason"><span>点球晋级判断</span><p>${escapeHtml(penalty)}</p></div>` : ""}
  <div class="analysis-reason"><span>分析依据</span><p>${escapeHtml(prediction.reason || "暂无分析依据")}</p>
  ${prediction.sourceUrl ? `<a href="${prediction.sourceUrl}" target="_blank" rel="noopener">${escapeHtml(prediction.sourceLabel || "查看公开来源")}</a>` : ""}</div>`;
  $("#analysis-dialog").showModal();
}

$("#add-match").addEventListener("click", () => openMatchDialog());
$("#ranking-date").addEventListener("change", render);
$("#match-filter").addEventListener("change", e => { activeMatchFilter = e.target.value || "pending"; highlightedTeam = ""; pinnedMatchId = ""; renderMatches(); });
$("#match-search").addEventListener("input", () => { highlightedTeam = ""; pinnedMatchId = ""; renderMatches(); });
$$("[data-match-filter-button]").forEach(button => button.addEventListener("click", () => {
  activeMatchFilter = button.dataset.matchFilterButton;
  $("#match-filter").value = "";
  highlightedTeam = "";
  pinnedMatchId = "";
  renderMatches();
}));
$("#schedule-overview").addEventListener("click", e => {
  const standingHead = e.target.closest(".standing-head");
  if (standingHead) {
    const card = standingHead.closest(".standing-card");
    if (!card) return;
    e.preventDefault();
    const row = card.dataset.standingRow;
    const rowCards = $$(`.standing-card[data-standing-row="${row}"]`);
    const nextOpen = !card.open;
    rowCards.forEach(item => { item.open = nextOpen; });
    return;
  }
  const team = e.target.closest("[data-team-jump]")?.dataset.teamJump;
  if (team) { e.preventDefault(); return jumpToMatchCenter({ team }); }
  const matchId = e.target.closest("[data-match-jump]")?.dataset.matchJump;
  if (matchId) { e.preventDefault(); return jumpToMatchCenter({ matchId }); }
  const exportButton = e.target.closest("[data-export-knockout]");
  if (exportButton) {
    e.preventDefault();
    return exportKnockoutGraphic(exportButton.dataset.exportKnockout).catch(error => exportFailed("淘汰赛关系图", error));
  }
});
$$("[data-close]").forEach(button => button.addEventListener("click", () => button.closest("dialog").close()));
$("#podium").addEventListener("click", e => {
  const target = e.target.closest("[data-agent-profile]");
  if (target) openAgentDialog(target.dataset.agentProfile);
});
$("#leaderboard").addEventListener("click", e => {
  const target = e.target.closest("[data-agent-profile]");
  if (target) openAgentDialog(target.dataset.agentProfile);
});
[$("#podium"), $("#leaderboard")].forEach(container => container.addEventListener("keydown", e => {
  if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-agent-profile]")) {
    e.preventDefault();
    openAgentDialog(e.target.dataset.agentProfile);
  }
}));
$("#export-agent").addEventListener("click", () => {
  if (activeAgentId) exportAgentGraphic(activeAgentId).catch(error => exportFailed("选手", error));
});
$("#export-agent-portrait").addEventListener("click", () => {
  if (activeAgentId) exportAgentGraphic(activeAgentId, "portrait").catch(error => exportFailed("选手竖屏", error));
});
$$("[data-ranking-scope]").forEach(button => button.addEventListener("click", () => {
  activeRankingScope = button.dataset.rankingScope === "all" ? "all" : "ai";
  renderRanking();
}));
$("#export-ranking-ai").addEventListener("click", () => exportRankingGraphic("landscape", "ai").catch(error => exportFailed("AI选手积分排行榜", error)));
$("#export-ranking-ai-portrait").addEventListener("click", () => exportRankingGraphic("portrait", "ai").catch(error => exportFailed("AI选手积分排行榜竖屏", error)));
$("#export-ranking-all").addEventListener("click", () => exportRankingGraphic("landscape", "all").catch(error => exportFailed("12位选手积分排行榜", error)));
$("#export-ranking-all-portrait").addEventListener("click", () => exportRankingGraphic("portrait", "all").catch(error => exportFailed("12位选手积分排行榜竖屏", error)));
$("#export-schedule").addEventListener("click", () => exportScheduleGraphic().catch(error => exportFailed("赛程总览", error)));
$("#export-schedule-portrait").addEventListener("click", () => exportScheduleGraphic("portrait").catch(error => exportFailed("赛程总览竖屏", error)));
$("#daily-agent-tabs").addEventListener("click", e => {
  const target = e.target.closest("[data-daily-agent]");
  if (target) { activeDailyAgentId = target.dataset.dailyAgent; renderDailyPredictions(); }
});
$("#export-daily-ai").addEventListener("click", () => exportDailyGraphic(activeDailyAgentId, "landscape", "ai").catch(error => exportFailed("AI 10人榜选手比赛预测", error)));
$("#export-daily-ai-portrait").addEventListener("click", () => exportDailyGraphic(activeDailyAgentId, "portrait", "ai").catch(error => exportFailed("AI 10人榜选手比赛预测竖屏", error)));
$("#export-daily-all").addEventListener("click", () => exportDailyGraphic(activeDailyAgentId, "landscape", "all").catch(error => exportFailed("12人机榜选手比赛预测", error)));
$("#export-daily-all-portrait").addEventListener("click", () => exportDailyGraphic(activeDailyAgentId, "portrait", "all").catch(error => exportFailed("12人机榜选手比赛预测竖屏", error)));
$("#export-analysis").addEventListener("click", () => {
  if (activeAnalysis) exportAnalysisGraphic(activeAnalysis.matchId, activeAnalysis.agentId).catch(error => exportFailed("预测依据", error));
});
$("#export-analysis-portrait").addEventListener("click", () => {
  if (activeAnalysis) exportAnalysisGraphic(activeAnalysis.matchId, activeAnalysis.agentId, "portrait").catch(error => exportFailed("预测依据竖屏", error));
});
$("#edit-agent-profile").addEventListener("click", () => {
  if (READ_ONLY_MODE) return;
  const agent = AGENTS.find(item => item.id === activeAgentId);
  const profile = state.profiles[activeAgentId];
  $("#profile-name").value = agent.name;
  $("#profile-alias").value = profile.alias;
  $("#profile-country").value = profile.country;
  $("#profile-world-rank").value = profile.worldRank;
  $("#profile-style").value = profile.style;
  $("#agent-edit-dialog").showModal();
});
$("#agent-edit-form").addEventListener("submit", e => {
  e.preventDefault();
  if (READ_ONLY_MODE) return;
  const agent = AGENTS.find(item => item.id === activeAgentId);
  agent.name = $("#profile-name").value.trim();
  state.profiles[activeAgentId] = {
    name: agent.name, alias: $("#profile-alias").value.trim(), country: $("#profile-country").value.trim(),
    worldRank: $("#profile-world-rank").value.trim(), style: $("#profile-style").value.trim()
  };
  $("#agent-edit-dialog").close();
  saveState();
  openAgentDialog(activeAgentId);
});
$("#match-form").addEventListener("submit", e => {
  e.preventDefault();
  if (READ_ONLY_MODE) return;
  const id = $("#match-id").value || `m${Date.now()}`;
  const current = state.matches.find(m => m.id === id);
  const match = {
    id, number: $("#match-number").value.trim(), date: $("#match-date").value, stage: $("#match-stage").value.trim(),
    time: $("#match-time").value, home: $("#home-team").value.trim(), away: $("#away-team").value.trim(),
    predictions: current?.predictions || {}, result: current?.result || null
  };
  state.matches = current ? state.matches.map(m => m.id === id ? match : m) : [...state.matches, match];
  $("#match-dialog").close();
  saveState();
});
$("#prediction-form").addEventListener("submit", e => {
  e.preventDefault();
  if (READ_ONLY_MODE) return;
  const match = state.matches.find(m => m.id === $("#prediction-match-id").value);
  const previousPredictions = match.predictions || {};
  match.predictions = {};
  AGENTS.forEach(agent => {
    const home = $(`[data-agent="${agent.id}"][data-side="home"]`).value;
    const away = $(`[data-agent="${agent.id}"][data-side="away"]`).value;
    if (home !== "" && away !== "") match.predictions[agent.id] = {
      home: Number(home), away: Number(away),
      reason: previousPredictions[agent.id]?.reason || `综合球队实力与战术特点，最终选择 ${home}:${away}。`
    };
  });
  const rh = $("#result-home").value, ra = $("#result-away").value;
  const ph = $("#penalty-home").value, pa = $("#penalty-away").value;
  const result = rh !== "" && ra !== "" ? { home: Number(rh), away: Number(ra) } : null;
  if (result && ph !== "" && pa !== "") {
    result.penaltyHome = Number(ph);
    result.penaltyAway = Number(pa);
    const selectedWinner = $("#penalty-winner").value;
    result.winner = selectedWinner || (result.penaltyHome > result.penaltyAway ? "home" : result.penaltyAway > result.penaltyHome ? "away" : "");
  }
  match.result = result;
  pinnedMatchId = match.id;
  expandedMatches.add(match.id);
  $("#prediction-dialog").close();
  saveState();
  setTimeout(() => document.querySelector(`[data-toggle="${match.id}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
});
$("#clear-result").addEventListener("click", () => {
  $("#result-home").value = "";
  $("#result-away").value = "";
  $("#penalty-home").value = "";
  $("#penalty-away").value = "";
  $("#penalty-winner").value = "";
});
$("#matches").addEventListener("click", e => {
  const analysis = e.target.closest("[data-analysis-agent]");
  if (analysis) {
    e.stopPropagation();
    return openAnalysisDialog(analysis.dataset.analysisMatch, analysis.dataset.analysisAgent);
  }
  const action = e.target.closest("[data-predict], [data-screenshot-ai], [data-screenshot-ai-portrait], [data-screenshot-all], [data-screenshot-all-portrait], [data-edit], [data-delete]");
  const card = e.target.closest(".match-card");
  const id = action ? (action.dataset.predict || action.dataset.screenshotAi || action.dataset.screenshotAiPortrait || action.dataset.screenshotAll || action.dataset.screenshotAllPortrait || action.dataset.edit || action.dataset.delete) : card?.dataset.toggle;
  const match = state.matches.find(m => m.id === id);
  if (!match) return;
  if (action?.dataset.predict) return openPredictionDialog(match);
  if (action?.dataset.screenshotAi) return exportMatchGraphic(match, "landscape", "ai").catch(error => exportFailed("AI 10人榜比赛", error));
  if (action?.dataset.screenshotAiPortrait) return exportMatchGraphic(match, "portrait", "ai").catch(error => exportFailed("AI 10人榜比赛竖屏", error));
  if (action?.dataset.screenshotAll) return exportMatchGraphic(match, "landscape", "all").catch(error => exportFailed("12人机榜比赛", error));
  if (action?.dataset.screenshotAllPortrait) return exportMatchGraphic(match, "portrait", "all").catch(error => exportFailed("12人机榜比赛竖屏", error));
  if (action?.dataset.edit) return openMatchDialog(match);
  if (action?.dataset.delete && confirm(`确定删除 ${match.home} VS ${match.away}？`)) { state.matches = state.matches.filter(m => m.id !== match.id); return saveState(); }
  if (card?.dataset.toggle) {
    expandedMatches.has(match.id) ? expandedMatches.delete(match.id) : expandedMatches.add(match.id);
    renderMatches();
  }
});
$("#matches").addEventListener("keydown", e => {
  if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-analysis-agent]")) {
    e.preventDefault();
    e.stopPropagation();
    return openAnalysisDialog(e.target.dataset.analysisMatch, e.target.dataset.analysisAgent);
  }
  if ((e.key === "Enter" || e.key === " ") && e.target.matches(".match-card.has-predictions")) {
    e.preventDefault();
    e.target.click();
  }
});
$("#export-data").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `世界杯预测联赛-${today}.json`; a.click(); URL.revokeObjectURL(a.href);
});
$("#import-data").addEventListener("change", async e => {
  if (READ_ONLY_MODE) return;
  try {
    const data = JSON.parse(await e.target.files[0].text());
    if (!Array.isArray(data.matches)) throw new Error();
    state = data; saveState();
  } catch { alert("导入失败：请选择正确的联赛备份文件。"); }
  e.target.value = "";
});
$("#reset-demo").addEventListener("click", () => {
  if (READ_ONLY_MODE) return;
  if (confirm("确定清除所有录入内容并恢复初始比赛吗？")) { state = loadFreshState(); saveState(); }
});

render();
updateVisitorCounter();
syncAutomaticResults();
