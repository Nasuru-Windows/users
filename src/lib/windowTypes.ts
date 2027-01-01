// Window estimator data. Rates are a typical 2026 Nigerian guide price per square
// metre (supply only, clear glass) and are editable per line in the estimator, so
// a customer or staff can tune them to a live quote. Edit this list to add window
// types or adjust default rates.

export type Unit = 'm' | 'ft';

/** Multiplier to convert a value in `unit` to metres. */
export const UNIT_TO_M: Record<Unit, number> = { m: 1, ft: 0.3048 };

export interface WindowType {
  id: string;
  name: string;
  /** Guide price in Naira per square metre (supply only, clear glass). */
  ratePerSqm: number;
}

export const WINDOW_TYPES: WindowType[] = [
  { id: 'casement', name: 'Casement (aluminium)', ratePerSqm: 45000 },
  { id: 'casement-burglary', name: 'Casement with burglary proof', ratePerSqm: 62000 },
  { id: 'sliding', name: 'Sliding (aluminium)', ratePerSqm: 48000 },
  { id: 'awning', name: 'Projected / awning (aluminium)', ratePerSqm: 50000 },
  { id: 'fixed', name: 'Fixed / picture window', ratePerSqm: 35000 },
  { id: 'louvre', name: 'Louvre', ratePerSqm: 30000 },
  { id: 'security', name: 'Security / burglary-proof', ratePerSqm: 70000 },
  { id: 'double-glazed', name: 'Double-glazed casement', ratePerSqm: 80000 },
  { id: 'custom', name: 'Custom (enter your own rate)', ratePerSqm: 0 },
];

export const findWindowType = (id: string): WindowType =>
  WINDOW_TYPES.find((t) => t.id === id) ?? WINDOW_TYPES[0];
