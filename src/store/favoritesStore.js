import { create } from "zustand";
import { persist } from "zustand/middleware";

function isSameCity(first, second) {
  return (
    first.latitude === second.latitude && first.longitude === second.longitude
  );
}

export const useFavoritesStore = create(
  persist(
    (set) => ({
      favorites: [],
      toggleFavorite: (city) =>
        set((state) => {
          const saved = state.favorites.some((item) => isSameCity(item, city));
          if (saved) {
            return {
              favorites: state.favorites.filter(
                (item) => !isSameCity(item, city),
              ),
            };
          }
          return { favorites: [...state.favorites, city] };
        }),
      removeFavorite: (city) =>
        set((state) => ({
          favorites: state.favorites.filter((item) => !isSameCity(item, city)),
        })),
    }),
    { name: "favorite-cities" },
  ),
);
