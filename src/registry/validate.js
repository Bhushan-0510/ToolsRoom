import { KNOWN_ICONS } from "./icon-names.js";

const KEBAB_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function isRealIsoDate(value) {
  if (typeof value !== "string" || !ISO_DATE_RE.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

export function validateToolEntry(tool, categories, seenIds, seenRoutes) {
  const errors = [];
  const label = tool?.id || tool?.name || "(unknown)";
  const categoryIds = new Set(categories.map((c) => c.id));
  const iconSet = new Set(KNOWN_ICONS);

  if (!tool || typeof tool !== "object") {
    return [`${label}: entry must be an object`];
  }

  if (typeof tool.id !== "string" || !KEBAB_RE.test(tool.id)) {
    errors.push(`${label}: id must be kebab-case`);
  } else {
    if (seenIds.has(tool.id)) {
      errors.push(`${label}: duplicate id "${tool.id}"`);
    }
    seenIds.add(tool.id);
  }

  if (typeof tool.name !== "string" || !tool.name.trim()) {
    errors.push(`${label}: name is required`);
  }

  if (typeof tool.action !== "string" || !tool.action.trim()) {
    errors.push(`${label}: action is required`);
  }

  if (typeof tool.example !== "string" || !tool.example.trim()) {
    errors.push(`${label}: example is required`);
  }

  if (typeof tool.description !== "string" || !tool.description.trim()) {
    errors.push(`${label}: description is required`);
  } else if (tool.description.length > 160) {
    errors.push(`${label}: description exceeds 160 characters (${tool.description.length})`);
  }

  if (typeof tool.category !== "string" || !categoryIds.has(tool.category)) {
    errors.push(`${label}: unknown category "${tool.category}"`);
  }

  const expectedRoute = `/tools/${tool.id}`;
  if (typeof tool.route !== "string" || tool.route !== expectedRoute) {
    errors.push(`${label}: route must equal "${expectedRoute}"`);
  } else {
    if (seenRoutes.has(tool.route)) {
      errors.push(`${label}: duplicate route "${tool.route}"`);
    }
    seenRoutes.add(tool.route);
  }

  if (typeof tool.component !== "string" || !tool.component.trim()) {
    errors.push(`${label}: component path is required`);
  } else {
    const parts = tool.component.split("/");
    const folderName = parts[parts.length - 1];
    if (folderName !== tool.id) {
      errors.push(`${label}: component folder "${folderName}" must match id "${tool.id}"`);
    }
    if (parts.length !== 2 || parts[0] !== tool.category) {
      errors.push(`${label}: component "${tool.component}" must be "<category>/<id>"`);
    }
  }

  if (
    !Array.isArray(tool.keywords) ||
    tool.keywords.length < 3 ||
    tool.keywords.some((k) => typeof k !== "string" || !k.trim())
  ) {
    errors.push(`${label}: keywords must be an array of at least 3 non-empty strings`);
  }

  if (typeof tool.icon !== "string" || !iconSet.has(tool.icon)) {
    errors.push(`${label}: unknown icon "${tool.icon}"`);
  }

  for (const boolField of ["featured", "popular", "isActive"]) {
    if (typeof tool[boolField] !== "boolean") {
      errors.push(`${label}: ${boolField} must be a boolean`);
    }
  }

  if (!isRealIsoDate(tool.dateAdded)) {
    errors.push(`${label}: dateAdded must be a real YYYY-MM-DD date`);
  }

  if (tool.isActive) {
    if (
      !tool.seo ||
      typeof tool.seo.title !== "string" ||
      !tool.seo.title.trim() ||
      typeof tool.seo.description !== "string" ||
      !tool.seo.description.trim()
    ) {
      errors.push(`${label}: active tools must define seo.title and seo.description`);
    }
  }

  if (
    !tool.content ||
    typeof tool.content.howItWorks !== "string" ||
    !tool.content.howItWorks.trim() ||
    !Array.isArray(tool.content.faq)
  ) {
    errors.push(`${label}: content.howItWorks and content.faq are required`);
  }

  return errors;
}

export function validateRegistry(toolList, categoryList) {
  const seenIds = new Set();
  const seenRoutes = new Set();
  const valid = [];
  const errors = [];

  for (const tool of toolList) {
    const entryErrors = validateToolEntry(tool, categoryList, seenIds, seenRoutes);
    if (entryErrors.length > 0) {
      errors.push(...entryErrors);
    } else {
      valid.push(tool);
    }
  }

  return { valid, errors };
}
