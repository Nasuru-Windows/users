'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Plus, Trash2, Calculator } from 'lucide-react';
import { UNIT_TO_M, WINDOW_TYPES, findWindowType, type Unit } from '@/lib/windowTypes';

const UNITS: Unit[] = ['m', 'ft'];

const num = (s: string) => {
  const n = parseFloat(String(s).replace(',', '.'));
  return Number.isFinite(n) && n > 0 ? n : 0;
};
const int = (s: string) => {
  const n = parseInt(String(s), 10);
  return Number.isFinite(n) && n > 0 ? n : 0;
};
const naira = (n: number) => `₦${Math.round(n).toLocaleString('en-NG')}`;

interface Line {
  id: number;
  typeId: string;
  rate: string; // ₦ per m²
  width: string;
  height: string;
  qty: string;
}

let seq = 1;
const newLine = (): Line => ({
  id: seq++,
  typeId: WINDOW_TYPES[0].id,
  rate: String(WINDOW_TYPES[0].ratePerSqm),
  width: '',
  height: '',
  qty: '1',
});

const inputCls =
  'w-full border border-brand-ink/15 bg-white px-3 py-2.5 text-sm text-brand-ink focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20';
const labelCls = 'mb-1 block text-xs font-semibold text-brand-muted';

/**
 * Window cost estimator. For each window the visitor picks a type (which prefills a
 * guide rate per m²), adjusts the rate if needed, and enters the size and quantity.
 * The estimate is rate × area × quantity, summed across every line, with a WhatsApp
 * hand-off that sends the full itemised breakdown for a firm quote.
 */
export default function WindowEstimator({ whatsapp }: { whatsapp?: string }) {
  const [unit, setUnit] = useState<Unit>('m');
  const [lines, setLines] = useState<Line[]>([newLine()]);

  const k = UNIT_TO_M[unit];

  const rows = useMemo(
    () =>
      lines.map((l) => {
        const areaOne = num(l.width) * k * (num(l.height) * k); // m² per window
        const qty = int(l.qty);
        const rate = num(l.rate);
        const area = areaOne * qty;
        const subtotal = rate * area;
        return { ...l, areaOne, qty, rate, area, subtotal };
      }),
    [lines, k],
  );

  const totalWindows = rows.reduce((s, r) => s + r.qty, 0);
  const totalArea = rows.reduce((s, r) => s + r.area, 0);
  const grandTotal = rows.reduce((s, r) => s + r.subtotal, 0);
  const ready = grandTotal > 0;

  const update = (id: number, patch: Partial<Line>) =>
    setLines((ls) => ls.map((l) => (l.id === id ? { ...l, ...patch } : l)));

  const changeType = (id: number, typeId: string) => {
    const t = findWindowType(typeId);
    // Prefill the type's guide rate (custom keeps whatever is typed).
    update(id, typeId === 'custom' ? { typeId } : { typeId, rate: String(t.ratePerSqm) });
  };

  const addLine = () => setLines((ls) => [...ls, newLine()]);
  const removeLine = (id: number) => setLines((ls) => (ls.length > 1 ? ls.filter((l) => l.id !== id) : ls));

  const waHref = useMemo(() => {
    const digits = (whatsapp || '').replace(/\D/g, '');
    if (!digits || !ready) return null;
    const body = [
      'Hello Nasuru Windows Technologies, I used your window estimator.',
      '',
      ...rows
        .filter((r) => r.subtotal > 0)
        .map((r, i) => {
          const name = findWindowType(r.typeId).name;
          return `${i + 1}. ${name} — ${r.qty} × (${r.width}${unit} x ${r.height}${unit}) @ ${naira(r.rate)}/m² = ${naira(r.subtotal)}`;
        }),
      '',
      `Total windows: ${totalWindows}`,
      `Total area: ${totalArea.toFixed(2)} m²`,
      `Estimated total: ${naira(grandTotal)}`,
      '',
      'Please confirm the final price (with glass, finish, security and installation) and timeline.',
    ].join('\n');
    return `https://wa.me/${digits}?text=${encodeURIComponent(body)}`;
  }, [whatsapp, ready, rows, unit, totalWindows, totalArea, grandTotal]);

  return (
    <div className="border border-brand-ink/8 bg-white p-5 shadow-card sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-2 font-serif text-xl font-semibold text-brand-ink">
          <Calculator size={20} className="text-brand-primary" aria-hidden="true" />
          Window cost estimator
        </p>
        <fieldset className="flex items-center gap-1.5">
          <legend className="sr-only">Measure in</legend>
          {UNITS.map((u) => (
            <button
              key={u}
              type="button"
              aria-pressed={unit === u}
              onClick={() => setUnit(u)}
              className={`min-h-9 border px-3 py-1.5 text-xs font-semibold transition-colors ${
                unit === u ? 'border-brand-primary bg-brand-primary text-white' : 'border-brand-ink/15 hover:border-brand-primary'
              }`}
            >
              {u === 'm' ? 'Metres' : 'Feet'}
            </button>
          ))}
        </fieldset>
      </div>
      <p className="mt-1 text-sm leading-relaxed text-brand-muted">
        Add a line for each window type. Rates are 2026 guide prices per square metre (supply only) — adjust them to your quote.
      </p>

      <div className="mt-5 space-y-4">
        {rows.map((r, i) => (
          <div key={r.id} className="border border-brand-ink/10 bg-brand-bg p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-muted">Window {i + 1}</span>
              {lines.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeLine(r.id)}
                  aria-label={`Remove window ${i + 1}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand-muted hover:text-red-600"
                >
                  <Trash2 size={14} aria-hidden="true" /> Remove
                </button>
              )}
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor={`type-${r.id}`} className={labelCls}>Window type</label>
                <select
                  id={`type-${r.id}`}
                  className={inputCls}
                  value={r.typeId}
                  onChange={(e) => changeType(r.id, e.target.value)}
                >
                  {WINDOW_TYPES.map((t) => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor={`rate-${r.id}`} className={labelCls}>Rate (₦ per m²)</label>
                <input
                  id={`rate-${r.id}`}
                  inputMode="numeric"
                  className={inputCls}
                  value={r.rate}
                  autoComplete="off"
                  placeholder="45000"
                  onChange={(e) => update(r.id, { rate: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor={`qty-${r.id}`} className={labelCls}>Number of windows</label>
                <input
                  id={`qty-${r.id}`}
                  inputMode="numeric"
                  className={inputCls}
                  value={r.qty}
                  autoComplete="off"
                  placeholder="1"
                  onChange={(e) => update(r.id, { qty: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor={`w-${r.id}`} className={labelCls}>Width ({unit})</label>
                <input
                  id={`w-${r.id}`}
                  inputMode="decimal"
                  className={inputCls}
                  value={r.width}
                  autoComplete="off"
                  placeholder={unit === 'm' ? '1.2' : '4'}
                  onChange={(e) => update(r.id, { width: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor={`h-${r.id}`} className={labelCls}>Height ({unit})</label>
                <input
                  id={`h-${r.id}`}
                  inputMode="decimal"
                  className={inputCls}
                  value={r.height}
                  autoComplete="off"
                  placeholder={unit === 'm' ? '1.2' : '4'}
                  onChange={(e) => update(r.id, { height: e.target.value })}
                />
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-brand-ink/10 pt-3 text-sm">
              <span className="text-brand-muted">
                {r.qty} × {r.areaOne ? r.areaOne.toFixed(2) : '0.00'} m² = {r.area.toFixed(2)} m²
              </span>
              <span className="font-semibold text-brand-ink">{naira(r.subtotal)}</span>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={addLine}
        className="mt-4 inline-flex items-center gap-2 border border-brand-primary/30 px-4 py-2.5 text-sm font-semibold text-brand-primary transition-colors hover:border-brand-primary hover:bg-brand-primary hover:text-white"
      >
        <Plus size={16} aria-hidden="true" /> Add another window
      </button>

      <div className="mt-6 bg-brand-ink p-5 text-white" aria-live="polite" aria-atomic="true">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-white/60">Estimated total</p>
            <p className="mt-1 font-serif text-3xl font-semibold text-brand-gold">{naira(grandTotal)}</p>
          </div>
          <p className="text-sm text-white/70">
            {totalWindows} window{totalWindows === 1 ? '' : 's'} · {totalArea.toFixed(2)} m²
          </p>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-white/60">
          Supply-only guide estimate. Final price depends on glass type, finish, security and installation.
        </p>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        {waHref ? (
          <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-gold w-full">
            Send this estimate on WhatsApp
          </a>
        ) : (
          <Link href="/about" className="btn-gold w-full">
            Get a firm quote
          </Link>
        )}
        <p className="text-center text-xs text-brand-muted">
          We supply and install across Nigeria. Send your estimate for an exact, no-obligation quote.
        </p>
      </div>
    </div>
  );
}
