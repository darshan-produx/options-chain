export interface OptionsRow {
  // Call side
  callLtp: string;
  callChange?: string;
  callOi?: string;
  callDelta?: string;
  callGamma?: string;
  callTheta?: string;
  callVega?: string;
  callVolume?: string;
  callIv?: string;
  callBid?: string;
  callOffer?: string;
  // Center
  strike: string;
  isAtm?: boolean;
  // Put side
  putLtp: string;
  putChange?: string;
  putOi?: string;
  putDelta?: string;
  putGamma?: string;
  putTheta?: string;
  putVega?: string;
  putVolume?: string;
  putIv?: string;
  putBid?: string;
  putOffer?: string;
}

export interface ExpiryTab {
  id: string;
  label: string;
  sublabel?: string;
}

export interface ExpiryGroup {
  label: string;
  tabs: ExpiryTab[];
}

export type ViewMode = 'Both' | 'Call' | 'Put';
export type ChangeValueMode = 'Percentage' | 'Absolute';

export interface Preferences {
  view: ViewMode;
  ltpChange: boolean;
  changeValue: ChangeValueMode;
}

export interface ColDef {
  id: string;
  header: string;
  width: number;
  getValue: (row: OptionsRow) => string;
  getChange?: (row: OptionsRow) => string;
}
