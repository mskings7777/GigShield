import { create } from 'zustand';

export const useStore = create((set) => ({
  worker: null,
  policy: null,
  risk: null,
  weather: null,
  aqi: null,
  claims: [],
  ui: {
    isLoading: false,
    activeTab: 'dashboard',
  },

  setWorker: (worker) => set({ worker }),
  setPolicy: (policy) => set({ policy }),
  setRisk: (risk) => set({ risk }),
  setWeather: (weather) => set({ weather }),
  setAqi: (aqi) => set({ aqi }),
  setClaims: (claims) => set({ claims }),
  setUi: (uiOverrides) => set((state) => ({ ui: { ...state.ui, ...uiOverrides } })),
  
  // Actions
  login: async (workerData) => {
    set((state) => ({ ui: { ...state.ui, isLoading: true } }));
    set({ worker: workerData });
    set((state) => ({ ui: { ...state.ui, isLoading: false } }));
  },
  
  logout: () => {
    set({ worker: null, policy: null, risk: null, claims: [] });
  }
}));
