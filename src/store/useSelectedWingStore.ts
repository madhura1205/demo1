import { create } from 'zustand';

interface WingStore {
    selectedWingId: string | null;
    hoveredWingId: string | null;
    actions: {
        selectWing: (id: string | null) => void;
        hoverWing: (id: string | null) => void;
    };
}

export const useSelectedWingStore = create<WingStore>((set) => ({
    selectedWingId: null,
    hoveredWingId: null,
    actions: {
        selectWing: (id) => set({ selectedWingId: id }),
        hoverWing: (id) => set({ hoveredWingId: id }),
    },
}));

export const useWingActions = () => useSelectedWingStore((state) => state.actions);
