import {
    createSlice,
    PayloadAction,
} from '@reduxjs/toolkit';

import type { Player } from '../types/player';

interface ScoutState {
  catalog: Player[];
  favorites: Player[];
  comparison: Player[];
  selected: Player | null;
}

const initialState: ScoutState = {
  catalog: [],
  favorites: [],
  comparison: [],
  selected: null,
};

const scoutSlice = createSlice({
  name: 'scout',

  initialState,

  reducers: {
    setCatalog(
      state,
      action: PayloadAction<Player[]>
    ) {
      state.catalog = action.payload;
    },

    setFavorites(
      state,
      action: PayloadAction<Player[]>
    ) {
      state.favorites = action.payload;
    },

    selectPlayer(
      state,
      action: PayloadAction<Player>
    ) {
      state.selected = action.payload;
    },

    toggleFavorite(
      state,
      action: PayloadAction<Player>
    ) {
      const player = action.payload;

      const exists = state.favorites.some(
        item => item.key === player.key
      );

      if (exists) {
        state.favorites = state.favorites.filter(
          item => item.key !== player.key
        );
      } else {
        state.favorites.push(player);
      }
    },

    toggleComparison(
      state,
      action: PayloadAction<Player>
    ) {
      const player = action.payload;

      const exists = state.comparison.some(
        item => item.key === player.key
      );

      if (exists) {
        state.comparison =
          state.comparison.filter(
            item => item.key !== player.key
          );
      } else if (state.comparison.length < 2) {
        state.comparison.push(player);
      }
    },

    clearComparison(state) {
      state.comparison = [];
    },
  },
});

export const {
  setCatalog,
  setFavorites,
  selectPlayer,
  toggleFavorite,
  toggleComparison,
  clearComparison,
} = scoutSlice.actions;

export default scoutSlice.reducer;