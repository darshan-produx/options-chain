import { ExpiryTab, ExpiryGroup, OptionsRow, Preferences } from '../types';

export const EXPIRY_TABS: ExpiryTab[] = [
  { id: '0d',  label: '19 Mar 2026', sublabel: '0D' },
  { id: '1d',  label: '20 Mar 2026', sublabel: '1D' },
  { id: '3d',  label: '24 Mar 2026', sublabel: '3D' },
  { id: 'w1',  label: '26 Mar 2026', sublabel: '1W' },
  { id: 'w2',  label: '2 Apr 2026',  sublabel: '2W' },
  { id: 'w3',  label: '9 Apr 2026',  sublabel: '3W' },
  { id: 'w4',  label: '16 Apr 2026', sublabel: '4W' },
  { id: 'apr', label: '17 Apr 2026', sublabel: 'Apr' },
  { id: 'may', label: '15 May 2026', sublabel: 'May' },
  { id: 'jun', label: '19 Jun 2026', sublabel: 'Jun' },
  { id: 'sep', label: '18 Sep 2026', sublabel: 'Sep' },
  { id: 'dec', label: '18 Dec 2026', sublabel: 'Dec' },
  { id: 'jan27', label: '15 Jan 2027', sublabel: "Jan '27" },
  { id: 'jan28', label: '21 Jan 2028', sublabel: "Jan '28" },
];

export const EXPIRY_GROUPS: ExpiryGroup[] = [
  {
    label: 'Daily',
    tabs: EXPIRY_TABS.filter(t => ['0d','1d','3d'].includes(t.id)),
  },
  {
    label: 'Weekly',
    tabs: EXPIRY_TABS.filter(t => ['w1','w2','w3','w4'].includes(t.id)),
  },
  {
    label: 'Monthly',
    tabs: EXPIRY_TABS.filter(t => ['apr','may','jun','sep','dec'].includes(t.id)),
  },
  {
    label: 'LEAPS',
    tabs: EXPIRY_TABS.filter(t => ['jan27','jan28'].includes(t.id)),
  },
];

export const OPTIONS_ROWS: OptionsRow[] = [
  { callLtp: '$14.02', callChange: '-3.71%', callOi: '3,010', callDelta: '0.82', callGamma: '0.012', callTheta: '-0.08', callVega: '0.21', callVolume: '1,204', callIv: '32.4%', callBid: '$13.90', callOffer: '$14.15', strike: '417.5', putLtp: '$0.71', putChange: '+1.24%', putOi: '2,890', putDelta: '-0.18', putGamma: '0.012', putTheta: '-0.05', putVega: '0.21', putVolume: '980',  putIv: '31.1%', putBid: '$0.65', putOffer: '$0.77' },
  { callLtp: '$14.02', callChange: '-3.71%', callOi: '3,010', callDelta: '0.81', callGamma: '0.013', callTheta: '-0.08', callVega: '0.20', callVolume: '1,200', callIv: '32.1%', callBid: '$13.88', callOffer: '$14.16', strike: '417.5', putLtp: '$0.71', putChange: '+1.24%', putOi: '2,870', putDelta: '-0.19', putGamma: '0.013', putTheta: '-0.05', putVega: '0.20', putVolume: '975',  putIv: '31.0%', putBid: '$0.64', putOffer: '$0.78' },
  { callLtp: '$14.02', callChange: '-3.71%', callOi: '3,010', callDelta: '0.79', callGamma: '0.014', callTheta: '-0.09', callVega: '0.22', callVolume: '1,190', callIv: '31.8%', callBid: '$13.85', callOffer: '$14.18', strike: '415.0', putLtp: '$0.71', putChange: '+1.24%', putOi: '2,850', putDelta: '-0.21', putGamma: '0.014', putTheta: '-0.06', putVega: '0.22', putVolume: '960',  putIv: '30.8%', putBid: '$0.63', putOffer: '$0.79' },
  { callLtp: '$14.02', callChange: '-3.71%', callOi: '3,010', callDelta: '0.77', callGamma: '0.015', callTheta: '-0.09', callVega: '0.23', callVolume: '1,180', callIv: '31.5%', callBid: '$13.82', callOffer: '$14.20', strike: '415.6', putLtp: '$0.71', putChange: '+1.24%', putOi: '2,830', putDelta: '-0.23', putGamma: '0.015', putTheta: '-0.06', putVega: '0.23', putVolume: '945',  putIv: '30.5%', putBid: '$0.62', putOffer: '$0.80' },
  { callLtp: '$14.02', callChange: '-3.71%', callOi: '3,010', callDelta: '0.75', callGamma: '0.016', callTheta: '-0.10', callVega: '0.24', callVolume: '1,170', callIv: '31.2%', callBid: '$13.80', callOffer: '$14.22', strike: '415.0', putLtp: '$0.71', putChange: '+1.24%', putOi: '2,810', putDelta: '-0.25', putGamma: '0.016', putTheta: '-0.07', putVega: '0.24', putVolume: '930',  putIv: '30.2%', putBid: '$0.61', putOffer: '$0.81' },
  { callLtp: '$14.02', callChange: '-3.71%', callOi: '3,010', callDelta: '0.50', callGamma: '0.025', callTheta: '-0.12', callVega: '0.30', callVolume: '2,500', callIv: '30.0%', callBid: '$13.78', callOffer: '$14.24', strike: '410.0', putLtp: '$0.71', putChange: '+1.24%', putOi: '2,790', putDelta: '-0.50', putGamma: '0.025', putTheta: '-0.12', putVega: '0.30', putVolume: '2,450', putIv: '30.0%', putBid: '$0.60', putOffer: '$0.82', isAtm: true },
  { callLtp: '$14.02', callChange: '-3.71%', callOi: '3,010', callDelta: '0.48', callGamma: '0.024', callTheta: '-0.11', callVega: '0.29', callVolume: '1,150', callIv: '29.8%', callBid: '$13.76', callOffer: '$14.26', strike: '413.0', putLtp: '$0.71', putChange: '+1.24%', putOi: '2,770', putDelta: '-0.52', putGamma: '0.024', putTheta: '-0.11', putVega: '0.29', putVolume: '910',  putIv: '29.7%', putBid: '$0.59', putOffer: '$0.83' },
  { callLtp: '$14.02', callChange: '-3.71%', callOi: '3,010', callDelta: '0.45', callGamma: '0.023', callTheta: '-0.11', callVega: '0.28', callVolume: '1,140', callIv: '29.5%', callBid: '$13.74', callOffer: '$14.28', strike: '412.0', putLtp: '$0.71', putChange: '+1.24%', putOi: '2,750', putDelta: '-0.55', putGamma: '0.023', putTheta: '-0.11', putVega: '0.28', putVolume: '895',  putIv: '29.5%', putBid: '$0.58', putOffer: '$0.84' },
  { callLtp: '$14.02', callChange: '-3.71%', callOi: '3,010', callDelta: '0.42', callGamma: '0.022', callTheta: '-0.10', callVega: '0.27', callVolume: '1,130', callIv: '29.2%', callBid: '$13.72', callOffer: '$14.30', strike: '414.0', putLtp: '$0.71', putChange: '+1.24%', putOi: '2,730', putDelta: '-0.58', putGamma: '0.022', putTheta: '-0.10', putVega: '0.27', putVolume: '880',  putIv: '29.3%', putBid: '$0.57', putOffer: '$0.85' },
  { callLtp: '$14.02', callChange: '-3.71%', callOi: '3,010', callDelta: '0.39', callGamma: '0.021', callTheta: '-0.10', callVega: '0.26', callVolume: '1,120', callIv: '28.9%', callBid: '$13.70', callOffer: '$14.32', strike: '415.0', putLtp: '$0.71', putChange: '+1.24%', putOi: '2,710', putDelta: '-0.61', putGamma: '0.021', putTheta: '-0.10', putVega: '0.26', putVolume: '865',  putIv: '29.1%', putBid: '$0.56', putOffer: '$0.86' },
  { callLtp: '$14.02', callChange: '-3.71%', callOi: '3,010', callDelta: '0.36', callGamma: '0.020', callTheta: '-0.09', callVega: '0.25', callVolume: '1,110', callIv: '28.6%', callBid: '$13.68', callOffer: '$14.34', strike: '416.0', putLtp: '$0.71', putChange: '+1.24%', putOi: '2,690', putDelta: '-0.64', putGamma: '0.020', putTheta: '-0.09', putVega: '0.25', putVolume: '850',  putIv: '28.9%', putBid: '$0.55', putOffer: '$0.87' },
  { callLtp: '$14.02', callChange: '-3.71%', callOi: '3,010', callDelta: '0.33', callGamma: '0.019', callTheta: '-0.09', callVega: '0.24', callVolume: '1,100', callIv: '28.3%', callBid: '$13.66', callOffer: '$14.36', strike: '417.0', putLtp: '$0.71', putChange: '+1.24%', putOi: '2,670', putDelta: '-0.67', putGamma: '0.019', putTheta: '-0.09', putVega: '0.24', putVolume: '835',  putIv: '28.7%', putBid: '$0.54', putOffer: '$0.88' },
  { callLtp: '$14.02', callChange: '-3.71%', callOi: '3,010', callDelta: '0.30', callGamma: '0.018', callTheta: '-0.08', callVega: '0.23', callVolume: '1,090', callIv: '28.0%', callBid: '$13.64', callOffer: '$14.38', strike: '418.0', putLtp: '$0.71', putChange: '+1.24%', putOi: '2,650', putDelta: '-0.70', putGamma: '0.018', putTheta: '-0.08', putVega: '0.23', putVolume: '820',  putIv: '28.5%', putBid: '$0.53', putOffer: '$0.89' },
];

export const ATM_STRIKE = '411.34';
export const ATM_CHANGE = '-0.62%';
export const TICKER     = 'TSLA';
export const LTP        = '411.82';
export const LTP_CHANGE = '+0.03%';

export const DEFAULT_PREFERENCES: Preferences = {
  view: 'Both',
  ltpChange: false,
  changeValue: 'Percentage',
};
