// ---------------------------------------------------------------------------
// "Zero values are not shown in reports."
//  1. A row whose numeric values are ALL zero is removed (e.g. LWF 0.00, Panelty 0.00).
//  2. In a row that stays, an individual zero is shown blank (e.g. no previous-period amount).
//  3. A table left with no rows shows one "No data" line instead of disappearing.
// Applied once when the reports are built, so the dashboard and the Excel / Word / PDF
// exports always agree. Totals used in KPIs and reconciliation checks are not affected.
// ---------------------------------------------------------------------------
const isNum = (v) => typeof v === 'number' && Number.isFinite(v);
const isZero = (v) => isNum(v) && Math.abs(v) < 0.005;

export function pruneBlock(block) {
  const numKeys = block.columns.filter((c) => c.type !== 'text').map((c) => c.key);
  const textKey = block.columns.find((c) => c.type === 'text')?.key;

  const kept = block.rows.filter((r) => {
    const vals = numKeys.map((k) => r.cells[k]).filter(isNum);
    return vals.length === 0 || vals.some((v) => !isZero(v));
  });
  const rows = kept.map((r) => {
    const cells = { ...r.cells };
    for (const k of numKeys) if (isZero(cells[k])) cells[k] = '';
    return { ...r, cells };
  });
  const noData = rows.length === 0 || (!rows.some((r) => r.kind === 'data') && block.rows.some((r) => r.kind === 'data'));
  if (noData && textKey) {
    return { ...block, rows: [{ kind: 'data', cells: { [textKey]: 'No data for this period' }, search: '' }] };
  }
  return { ...block, rows };
}

export function pruneReport(report) {
  return {
    ...report,
    blocks: report.blocks.map((b) => (b.type === 'panels' ? { ...b, panels: b.panels.map(pruneBlock) } : pruneBlock(b))),
  };
}
