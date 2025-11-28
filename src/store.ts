import { configureStore } from "@reduxjs/toolkit";
import utilisateurReducer from "./redux/userSlice"
import { notificationReducer } from "./redux/notificationSlice";
// import { utilisateurReducer } from "./redux/userSlice";
export const store=configureStore({
    reducer: {
       users: utilisateurReducer,
       notifications:notificationReducer
    }
})