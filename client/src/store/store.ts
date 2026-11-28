import { combineReducers, configureStore } from "@reduxjs/toolkit";
import {
  persistReducer,
  persistStore,
  type PersistConfig,
} from "redux-persist";
import storageModule from "redux-persist/lib/storage";
import authReducer from "./auth/authSlice";
import usersReducer from "./users/userSlice";
import employeesReducer from "./employees/employeeSlice";
import tablesReducer from "./tables/tableSlice";
import categoriesReducer from "./categories/categorySlice";
import reservationsReducer from "./reservations/reservationSlice";
import dishReducer from "./menu/dishSlice";
import ordersReducer from "./orders/orderSlice";
import settingsReducer from "./settings/settingsSlice";
import sessionsReducer from "./settings/sessionsState/sessionsSlice";
import notificationsReducer from "./notifications/notificationSlice";
import customersReducer from "./customers/customerSlice";
import { useDispatch, useSelector } from "react-redux";

const rootReducer = combineReducers({
  auth: authReducer,
  users: usersReducer,
  employees: employeesReducer,
  reservations: reservationsReducer,
  tables: tablesReducer,
  categories: categoriesReducer,
  menu: dishReducer,
  orders: ordersReducer,
  settings: settingsReducer,
  sessions: sessionsReducer,
  notifications: notificationsReducer,
  customers: customersReducer,
});

const storage = (storageModule as any).default ?? storageModule;

const persistConfig: PersistConfig<ReturnType<typeof rootReducer>> = {
  key: "root",
  storage,
  whitelist: ["auth"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          "persist/PERSIST",
          "persist/REHYDRATE",
          "persist/PAUSE",
          "persist/FLUSH",
          "persist/PURGE",
          "persist/REGISTER",
        ],
      },
    }),
});

export const persistor = persistStore(store);

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
