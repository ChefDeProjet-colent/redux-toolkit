import { createSlice } from "@reduxjs/toolkit";
import type { ActionUser, User } from "./types";

const initialUsers:User[]=[
{
    id:1,
    nom:"Diallo",
    prenom:"Elhadj lama",
    adress: "Dabompa"
}
]
const utilsateurSlice=createSlice({
    name:"users",
    initialState: initialUsers,
    reducers: {
        addUser: (state:User[], action)=>{
            state.push(action.payload)
        },
        deleteUser: (state, action)=>{
           return state.filter((item)=>item.id!= action.payload)
        }
    }
})

export const  {addUser, deleteUser} =utilsateurSlice.actions;

export default utilsateurSlice.reducer;
// export const utilisateurReducer= utilsateurSlice.reducer;