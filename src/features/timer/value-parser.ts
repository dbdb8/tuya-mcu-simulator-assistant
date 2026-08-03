export type ValuePoint = { kind: string };

export function splitValues(text: string) {
  return text
    .split(/[\n,，]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function splitDpValues(point: ValuePoint | undefined, text: string) {
  if (point?.kind !== "string") return splitValues(text);
  const trimmed = text.trim();
  if (!trimmed) return [];

  // String DP 常用于 JSON；完整 object/array 必须作为一个候选值，不能按内部逗号切开。
  try {
    const parsed = JSON.parse(trimmed) as unknown;
    if (parsed !== null && typeof parsed === "object") return [trimmed];
  } catch {
    // 普通字符串不是 JSON 时继续按换行解析轮询候选。
  }

  return text
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}
