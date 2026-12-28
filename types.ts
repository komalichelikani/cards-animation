
export interface BankProfile {
  id: string;
  bankName: string;
  tier: string;
  balance: number; // Stored as number, formatted later
  currency: string;
  colorTheme: {
    primary: string;
    secondary: string;
    accent: string;
    text: string;
    gradientFrom: string;
    gradientTo: string;
  };
  cardNumber: string;
  expiry: string;
  network: 'Visa' | 'Mastercard';
}

export const MOCK_BANKS: BankProfile[] = [
  {
    id: 'b1',
    bankName: 'SWISS OMEGA VAULT',
    tier: 'INFINITE OBSIDIAN',
    balance: 3420500000.00,
    currency: 'USD',
    colorTheme: {
      primary: '#000000',
      secondary: '#1a1a1a',
      accent: '#D4AF37', // Gold
      text: '#ffffff',
      gradientFrom: 'rgba(20,20,20,0.8)',
      gradientTo: 'rgba(0,0,0,0.95)',
      
    },
    cardNumber: '4921 0000 8888 9999',
    expiry: '12/99',
    network: 'Visa'
  },
  {
    id: 'b2',
    bankName: 'CAYMAN APEX TRUST',
    tier: 'CENTURION BLACK',
    balance: 8150200000.50,
    currency: 'USD',
    colorTheme: {
      primary: '#0f172a',
      secondary: '#1e293b',
      accent: '#38bdf8', // Cyan
      text: '#e2e8f0',
      gradientFrom: 'rgba(15, 23, 42, 0.8)',
      gradientTo: 'rgba(2, 6, 23, 0.95)'
    },
    cardNumber: '5500 1234 5678 0000',
    expiry: '08/30',
    network: 'Mastercard'
  },
  {
    id: 'b3',
    bankName: 'ROYAL DUBAI RESERVE',
    tier: 'SOVEREIGN PLATINUM',
    balance: 12900000000.00,
    currency: 'USD',
    colorTheme: {
      primary: '#ffffff',
      secondary: '#f8fafc',
      accent: '#94a3b8', // Silver
      text: '#0f172a',
      gradientFrom: 'rgba(255, 255, 255, 0.7)',
      gradientTo: 'rgba(240, 240, 240, 0.9)'
    },
    cardNumber: '4000 9999 1111 2222',
    expiry: '01/45',
    network: 'Visa'
  },
  {
    id: 'b4',
    bankName: 'TOKYO QUANTUM SYNDICATE',
    tier: 'CRIMSON DYNASTY',
    balance: 5600000000.00,
    currency: 'USD',
    colorTheme: {
      primary: '#450a0a',
      secondary: '#7f1d1d',
      accent: '#ef4444', // Red
      text: '#ffe4e6',
      gradientFrom: 'rgba(69, 10, 10, 0.85)',
      gradientTo: 'rgba(20, 0, 0, 0.95)'
    },
    cardNumber: '3569 8888 7777 1010',
    expiry: '10/50',
    network: 'Mastercard'
  },
  {
    id: 'b5',
    bankName: 'MONACO ROYAL TREASURY',
    tier: 'AMETHYST IMPERIAL',
    balance: 9250000000.00,
    currency: 'USD',
    colorTheme: {
      primary: '#2e1065',
      secondary: '#5b21b6',
      accent: '#c084fc', // Violet
      text: '#faf5ff',
      gradientFrom: 'rgba(46, 16, 101, 0.85)',
      gradientTo: 'rgba(10, 5, 30, 0.95)'
    },
    cardNumber: '4999 0000 1111 2222',
    expiry: '12/88',
    network: 'Visa'
  }
];
