import { createSlice } from "@reduxjs/toolkit";
import type { NotificationType } from "./types";

const initialNotif:NotificationType[]=[]


const notificationSlice=createSlice({
    name:"notifications",
    initialState:initialNotif,
    reducers: {
        addNotif:(state,action)=>{
          state.push(action.payload)
        },
        deleteNotif:(state, action)=>{
            return state.filter((notif)=>notif.id!=action.payload.id)
        }
    }
})

export const {addNotif, deleteNotif}=notificationSlice.actions;
export const notificationReducer=notificationSlice.reducer;