export function editDistance<T>(reference: readonly T[], hypothesis: readonly T[]): number {
  const previous = Array.from({ length: hypothesis.length + 1 }, (_, index) => index);
  for (let i = 1; i <= reference.length; i++) {
    const current = [i];
    for (let j = 1; j <= hypothesis.length; j++) {
      current[j] = Math.min(
        (current[j - 1] ?? 0) + 1,
        (previous[j] ?? 0) + 1,
        (previous[j - 1] ?? 0) + (reference[i - 1] === hypothesis[j - 1] ? 0 : 1),
      );
    }
    previous.splice(0, previous.length, ...current);
  }
  return previous[hypothesis.length] ?? 0;
}

export function characterErrorRate(reference: string, hypothesis: string): number {
  if (!reference.length) return 0;
  return (editDistance([...reference], [...hypothesis]) / reference.length) * 100;
}

export function wordErrorRate(reference: string, hypothesis: string): number {
  const referenceWords = reference.trim() ? reference.trim().split(/\s+/) : [];
  const hypothesisWords = hypothesis.trim() ? hypothesis.trim().split(/\s+/) : [];
  if (!referenceWords.length) return 0;
  return (editDistance(referenceWords, hypothesisWords) / referenceWords.length) * 100;
}
