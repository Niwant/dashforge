function normalizeValue(value) {
  if (value === null || value === undefined) {
    return null;
  }
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed.length === 0 ? null : trimmed;
  }
  return value;
}

function detectPrimitiveType(value) {
  const normalized = normalizeValue(value);
  if (normalized === null) {
    return "unknown";
  }
  if (typeof normalized === "boolean") {
    return "boolean";
  }
  if (typeof normalized === "number" && Number.isFinite(normalized)) {
    return "number";
  }
  if (typeof normalized === "string") {
    const asNumber = Number(normalized);
    if (!Number.isNaN(asNumber) && normalized !== "") {
      return "number";
    }
    const asDate = new Date(normalized);
    if (!Number.isNaN(asDate.getTime())) {
      return "date";
    }
    const lowered = normalized.toLowerCase();
    if (lowered === "true" || lowered === "false") {
      return "boolean";
    }
    return "string";
  }
  if (normalized instanceof Date && !Number.isNaN(normalized.getTime())) {
    return "date";
  }
  return "unknown";
}

function toNumber(value) {
  const normalized = normalizeValue(value);
  if (normalized === null) {
    return null;
  }
  if (typeof normalized === "number" && Number.isFinite(normalized)) {
    return normalized;
  }
  const parsed = Number(normalized);
  return Number.isNaN(parsed) ? null : parsed;
}

function toDateIso(value) {
  const normalized = normalizeValue(value);
  if (normalized === null) {
    return null;
  }
  const parsed = normalized instanceof Date ? normalized : new Date(String(normalized));
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }
  return parsed.toISOString();
}

function inferColumnType(typeCounts) {
  const order = ["number", "date", "boolean", "string"];
  for (const type of order) {
    if ((typeCounts[type] ?? 0) > 0) {
      return type;
    }
  }
  return "unknown";
}

function profileData(rows, columns) {
  return columns.map((column) => {
    const typeCounts = { number: 0, date: 0, boolean: 0, string: 0, unknown: 0 };
    const uniqueValues = new Set();
    const sampleValues = [];
    let nullableCount = 0;
    let min = null;
    let max = null;
    let dateMin = null;
    let dateMax = null;

    for (const row of rows) {
      const rawValue = row[column];
      const normalized = normalizeValue(rawValue);
      const detectedType = detectPrimitiveType(normalized);
      typeCounts[detectedType] = (typeCounts[detectedType] ?? 0) + 1;

      if (normalized === null) {
        nullableCount += 1;
        continue;
      }

      uniqueValues.add(String(normalized));
      if (sampleValues.length < 5) {
        sampleValues.push(normalized);
      }

      const numericValue = toNumber(normalized);
      if (numericValue !== null) {
        min = min === null ? numericValue : Math.min(min, numericValue);
        max = max === null ? numericValue : Math.max(max, numericValue);
      }

      const dateValue = toDateIso(normalized);
      if (dateValue !== null) {
        dateMin = dateMin === null ? dateValue : dateMin < dateValue ? dateMin : dateValue;
        dateMax = dateMax === null ? dateValue : dateMax > dateValue ? dateMax : dateValue;
      }
    }

    const inferredType = inferColumnType(typeCounts);
    return {
      name: column,
      inferredType,
      nullableCount,
      uniqueCount: uniqueValues.size,
      sampleValues,
      min: inferredType === "date" ? dateMin : min,
      max: inferredType === "date" ? dateMax : max,
    };
  });
}

module.exports = { profileData };
