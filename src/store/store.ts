import { configureStore } from '@reduxjs/toolkit';

import {
    TypedUseSelectorHook,
    useDispatch,
    useSelector,
} from 'react-redux';

import scoutReducer from './scoutSlice';

export const store = configureStore({
  reducer: {
    scout: scoutReducer,
  },
});

export type RootState = ReturnType<
  typeof store.getState
>;

export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () =>
  useDispatch<AppDispatch>();

export const useAppSelector:
  TypedUseSelectorHook<RootState> = useSelector;