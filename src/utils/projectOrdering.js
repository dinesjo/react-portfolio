// Selected projects use month-precision ISO dates; a null end means ongoing.
// Fixed dates keep ordering deterministic without parsing the display labels.
export function compareProjectRecency(first, second) {
  const firstPeriod = first.timeline ?? {};
  const secondPeriod = second.timeline ?? {};
  const ongoingOrder = Number(secondPeriod.end === null) - Number(firstPeriod.end === null);
  // "YYYY-MM" strings sort correctly by code unit. localeCompare would build an
  // ICU collator during the first page render for no difference in order.
  const firstDate = firstPeriod.end ?? firstPeriod.start ?? "";
  const secondDate = secondPeriod.end ?? secondPeriod.start ?? "";

  return ongoingOrder || (secondDate > firstDate ? 1 : secondDate < firstDate ? -1 : 0);
}
