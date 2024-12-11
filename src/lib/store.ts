import LocomotiveScroll from "locomotive-scroll";
import { create } from "zustand";

type Store = {
  scroll: LocomotiveScroll | null;
  setScroll: (scroll: LocomotiveScroll) => void;
};

const useStore = create<Store>()((set) => ({
  scroll: null,
  setScroll: (scroll) => set({ scroll }),
}));

export { useStore };
