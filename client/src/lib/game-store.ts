import { create } from 'zustand';
import { toast } from '@/hooks/use-toast';

export type Card = {
  id: string;
  name: string;
  value: number;
  evolveLevel: number;
  image?: string;
};

export type GameState = {
  cash: number;
  cards: Card[];
  bankDeposits: Array<{
    amount: number;
    days: number;
    startDate: number;
    profit: number;
  }>;
  isFishing: boolean;
  fishEndTime: number | null;
  
  // Actions
  addCash: (amount: number) => void;
  removeCash: (amount: number) => boolean;
  addCard: (card: Card) => void;
  evolveCard: (cardId: string) => void;
  depositToBank: (amount: number, days: 7 | 30 | 90) => void;
  startFishing: () => void;
  collectFish: () => void;
};

const INITIAL_CARDS: Card[] = [
  { id: '1', name: 'Dragon', value: 100000, evolveLevel: 0 },
  { id: '2', name: 'Knight', value: 50000, evolveLevel: 0 },
  { id: '3', name: 'Wizard', value: 75000, evolveLevel: 0 },
];

export const useGameStore = create<GameState>((set, get) => ({
  cash: 5000000, // Start with 5M for testing
  cards: INITIAL_CARDS,
  bankDeposits: [],
  isFishing: false,
  fishEndTime: null,

  addCash: (amount: number) => set((state) => ({ cash: state.cash + amount })),
  
  removeCash: (amount: number) => {
    const { cash } = get();
    if (cash >= amount) {
      set({ cash: cash - amount });
      return true;
    }
    return false;
  },

  addCard: (card: Card) => set((state) => ({ cards: [...state.cards, card] })),

  evolveCard: (cardId: string) => set((state) => {
    const cardIndex = state.cards.findIndex((c) => c.id === cardId);
    if (cardIndex === -1) return state;

    const newCards = [...state.cards];
    const card = newCards[cardIndex];
    
    // Evolve cost logic: 10M * 10^level
    const cost = 10000000 * Math.pow(10, card.evolveLevel);
    
    if (state.cash < cost) {
      toast({ title: "Insufficient Funds", description: `You need ${cost.toLocaleString()} cash to evolve.` });
      return state;
    }

    // 10% chance
    const success = Math.random() < 0.1;
    
    if (!success) {
      toast({ title: "Evolve Failed", description: "The evolution failed, but you kept the card.", variant: "destructive" });
      return { cash: state.cash - cost };
    }

    // Success
    card.evolveLevel += 1;
    card.value *= 2;
    toast({ title: "Evolve Successful!", description: `${card.name} is now level +${card.evolveLevel}!` });

    return {
      cash: state.cash - cost,
      cards: newCards
    };
  }),

  depositToBank: (amount: number, days: 7 | 30 | 90) => {
    const profitRates = { 7: 0.05, 30: 0.45, 90: 3.11 };
    const profit = amount * profitRates[days];
    
    set((state) => ({
      cash: state.cash - amount,
      bankDeposits: [...state.bankDeposits, {
        amount,
        days,
        startDate: Date.now(),
        profit
      }]
    }));
    
    toast({ title: "Deposit Successful", description: `Deposited ${amount.toLocaleString()} for ${days} days.` });
  },

  startFishing: () => {
    const duration = 15 * 60 * 1000; // 15 minutes
    set({ isFishing: true, fishEndTime: Date.now() + duration });
    toast({ title: "Fishing Started", description: "Come back in 15 minutes!" });
  },

  collectFish: () => {
    const newCard: Card = {
      id: Math.random().toString(36).substr(2, 9),
      name: "Aquatic Beast",
      value: 25000,
      evolveLevel: 0
    };
    set((state) => ({
      isFishing: false,
      fishEndTime: null,
      cards: [...state.cards, newCard]
    }));
    toast({ title: "Fishing Complete!", description: "You caught an Aquatic Beast!" });
  }
}));
