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
  // Strikes in ascending order; ATM at 414.0 (closest to spot 414.12)
  { strike: '408.0', callLtp: '$8.45', callChange: '-1.20%', callOi: '1,890', callDelta: '0.85', callGamma: '0.008', callTheta: '-0.06', callVega: '0.15', callVolume: '890',   callIv: '28.5%', callBid: '$8.35',  callOffer: '$8.55',  putLtp: '$0.21', putChange: '-0.50%', putOi: '1,200', putDelta: '-0.15', putGamma: '0.008', putTheta: '-0.03', putVega: '0.15', putVolume: '420',   putIv: '27.8%', putBid: '$0.18',  putOffer: '$0.24'  },
  { strike: '409.0', callLtp: '$7.52', callChange: '-1.15%', callOi: '2,100', callDelta: '0.80', callGamma: '0.010', callTheta: '-0.07', callVega: '0.17', callVolume: '950',   callIv: '29.0%', callBid: '$7.42',  callOffer: '$7.62',  putLtp: '$0.28', putChange: '-0.40%', putOi: '1,450', putDelta: '-0.20', putGamma: '0.010', putTheta: '-0.04', putVega: '0.17', putVolume: '510',   putIv: '28.2%', putBid: '$0.24',  putOffer: '$0.32'  },
  { strike: '410.0', callLtp: '$6.60', callChange: '-1.10%', callOi: '2,340', callDelta: '0.75', callGamma: '0.012', callTheta: '-0.07', callVega: '0.19', callVolume: '1,020', callIv: '29.5%', callBid: '$6.50',  callOffer: '$6.70',  putLtp: '$0.37', putChange: '-0.35%', putOi: '1,680', putDelta: '-0.25', putGamma: '0.012', putTheta: '-0.04', putVega: '0.19', putVolume: '590',   putIv: '28.8%', putBid: '$0.32',  putOffer: '$0.42'  },
  { strike: '411.0', callLtp: '$5.72', callChange: '-1.05%', callOi: '2,580', callDelta: '0.70', callGamma: '0.015', callTheta: '-0.08', callVega: '0.21', callVolume: '1,100', callIv: '30.0%', callBid: '$5.62',  callOffer: '$5.82',  putLtp: '$0.48', putChange: '-0.30%', putOi: '1,920', putDelta: '-0.30', putGamma: '0.015', putTheta: '-0.05', putVega: '0.21', putVolume: '670',   putIv: '29.4%', putBid: '$0.43',  putOffer: '$0.53'  },
  { strike: '412.0', callLtp: '$4.89', callChange: '-1.00%', callOi: '2,810', callDelta: '0.63', callGamma: '0.018', callTheta: '-0.09', callVega: '0.23', callVolume: '1,180', callIv: '30.5%', callBid: '$4.79',  callOffer: '$4.99',  putLtp: '$0.63', putChange: '-0.25%', putOi: '2,150', putDelta: '-0.37', putGamma: '0.018', putTheta: '-0.06', putVega: '0.23', putVolume: '750',   putIv: '30.0%', putBid: '$0.57',  putOffer: '$0.69'  },
  { strike: '413.0', callLtp: '$4.10', callChange: '-0.95%', callOi: '3,020', callDelta: '0.56', callGamma: '0.022', callTheta: '-0.10', callVega: '0.26', callVolume: '1,280', callIv: '31.0%', callBid: '$4.00',  callOffer: '$4.20',  putLtp: '$0.82', putChange: '-0.20%', putOi: '2,380', putDelta: '-0.44', putGamma: '0.022', putTheta: '-0.07', putVega: '0.26', putVolume: '830',   putIv: '30.6%', putBid: '$0.75',  putOffer: '$0.89'  },
  { strike: '414.0', callLtp: '$3.35', callChange: '-0.90%', callOi: '3,250', callDelta: '0.50', callGamma: '0.025', callTheta: '-0.12', callVega: '0.30', callVolume: '2,450', callIv: '31.5%', callBid: '$3.25',  callOffer: '$3.45',  putLtp: '$1.05', putChange: '+0.15%', putOi: '2,600', putDelta: '-0.50', putGamma: '0.025', putTheta: '-0.12', putVega: '0.30', putVolume: '2,380', putIv: '31.2%', putBid: '$0.98',  putOffer: '$1.12', isAtm: true },
  { strike: '415.0', callLtp: '$2.68', callChange: '-0.85%', callOi: '2,980', callDelta: '0.43', callGamma: '0.022', callTheta: '-0.11', callVega: '0.27', callVolume: '1,350', callIv: '32.0%', callBid: '$2.58',  callOffer: '$2.78',  putLtp: '$1.34', putChange: '+0.20%', putOi: '2,820', putDelta: '-0.57', putGamma: '0.022', putTheta: '-0.11', putVega: '0.27', putVolume: '1,020', putIv: '31.8%', putBid: '$1.26',  putOffer: '$1.42'  },
  { strike: '415.5', callLtp: '$2.15', callChange: '-0.80%', callOi: '2,710', callDelta: '0.37', callGamma: '0.020', callTheta: '-0.10', callVega: '0.25', callVolume: '1,150', callIv: '32.5%', callBid: '$2.05',  callOffer: '$2.25',  putLtp: '$1.78', putChange: '+0.25%', putOi: '2,540', putDelta: '-0.63', putGamma: '0.020', putTheta: '-0.10', putVega: '0.25', putVolume: '920',   putIv: '32.2%', putBid: '$1.70',  putOffer: '$1.86'  },
  { strike: '416.0', callLtp: '$1.68', callChange: '-0.75%', callOi: '2,450', callDelta: '0.32', callGamma: '0.018', callTheta: '-0.09', callVega: '0.23', callVolume: '980',   callIv: '33.0%', callBid: '$1.59',  callOffer: '$1.77',  putLtp: '$2.28', putChange: '+0.30%', putOi: '2,270', putDelta: '-0.68', putGamma: '0.018', putTheta: '-0.09', putVega: '0.23', putVolume: '810',   putIv: '32.7%', putBid: '$2.19',  putOffer: '$2.37'  },
  { strike: '417.0', callLtp: '$1.25', callChange: '-0.70%', callOi: '2,180', callDelta: '0.27', callGamma: '0.016', callTheta: '-0.08', callVega: '0.21', callVolume: '820',   callIv: '33.5%', callBid: '$1.17',  callOffer: '$1.33',  putLtp: '$2.82', putChange: '+0.35%', putOi: '2,010', putDelta: '-0.73', putGamma: '0.016', putTheta: '-0.08', putVega: '0.21', putVolume: '700',   putIv: '33.2%', putBid: '$2.73',  putOffer: '$2.91'  },
  { strike: '417.5', callLtp: '$0.98', callChange: '-0.65%', callOi: '1,920', callDelta: '0.23', callGamma: '0.014', callTheta: '-0.07', callVega: '0.19', callVolume: '680',   callIv: '34.0%', callBid: '$0.90',  callOffer: '$1.06',  putLtp: '$3.32', putChange: '+0.40%', putOi: '1,750', putDelta: '-0.77', putGamma: '0.014', putTheta: '-0.07', putVega: '0.19', putVolume: '590',   putIv: '33.7%', putBid: '$3.23',  putOffer: '$3.41'  },
  { strike: '418.0', callLtp: '$0.74', callChange: '-0.60%', callOi: '1,650', callDelta: '0.19', callGamma: '0.012', callTheta: '-0.06', callVega: '0.17', callVolume: '550',   callIv: '34.5%', callBid: '$0.67',  callOffer: '$0.81',  putLtp: '$3.85', putChange: '+0.45%', putOi: '1,490', putDelta: '-0.81', putGamma: '0.012', putTheta: '-0.06', putVega: '0.17', putVolume: '480',   putIv: '34.2%', putBid: '$3.76',  putOffer: '$3.94'  },
];

export const ATM_STRIKE = '414.12';
export const ATM_CHANGE = '+0.25%';
export const TICKER     = 'TSLA';
export const LTP        = '414.12';
export const LTP_CHANGE = '+0.25%';

export const DEFAULT_PREFERENCES: Preferences = {
  view: 'Both',
  ltpChange: false,
  changeValue: 'Percentage',
};
