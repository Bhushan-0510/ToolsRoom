export function editDistanceWithinOne(a, b) {
  if (a === b) return true;
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > 1) return false;

  let i = 0;
  let j = 0;
  let edits = 0;

  while (i < la && j < lb) {
    if (a[i] === b[j]) {
      i++;
      j++;
    } else {
      edits++;
      if (edits > 1) return false;
      if (la > lb) i++;
      else if (lb > la) j++;
      else {
        i++;
        j++;
      }
    }
  }
  if (i < la || j < lb) edits++;
  return edits <= 1;
}

function scoreField(text, token, weight) {
  if (!text) return 0;
  const normalized = text.toLowerCase();
  if (normalized === token) return weight * 4;
  if (normalized.startsWith(token)) return weight * 3;
  const words = normalized.split(/[^a-z0-9]+/).filter(Boolean);
  for (const w of words) {
    if (w === token) return weight * 3;
    if (w.startsWith(token)) return weight * 2;
  }
  if (normalized.includes(token)) return weight * 1.5;

  if (token.length >= 4) {
    for (const w of words) {
      if (w.length >= 4 && editDistanceWithinOne(w, token)) {
        return weight * 1;
      }
    }
  }
  return 0;
}

export function searchTools(tools, query, categoryFilter = "") {
  const filteredByCategory = categoryFilter
    ? tools.filter((t) => t.category === categoryFilter)
    : tools;

  const trimmed = (query || "").trim().toLowerCase();
  if (!trimmed) return filteredByCategory;

  const tokens = trimmed.split(/\s+/).filter(Boolean);

  const scored = [];
  for (const tool of filteredByCategory) {
    let totalScore = 0;
    let allTokensMatched = true;

    for (const token of tokens) {
      const nameScore = Math.max(
        scoreField(tool.name, token, 100),
        scoreField(tool.action || "", token, 100)
      );
      const keywordScore = Math.max(
        0,
        ...(tool.keywords || []).map((k) => scoreField(k, token, 50))
      );
      const categoryScore = scoreField(tool.category, token, 25);
      const descScore = scoreField(tool.description, token, 10);

      const best = Math.max(nameScore, keywordScore, categoryScore, descScore);
      if (best === 0) {
        allTokensMatched = false;
        break;
      }
      totalScore += nameScore + keywordScore + categoryScore + descScore;
    }

    if (allTokensMatched && totalScore > 0) {
      scored.push({ tool, score: totalScore });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.tool.name.localeCompare(b.tool.name));
  return scored.map((item) => item.tool);
}

export function getClosestTools(tools, limit = 4) {
  const popular = tools.filter((t) => t.popular);
  return (popular.length > 0 ? popular : tools).slice(0, limit);
}
