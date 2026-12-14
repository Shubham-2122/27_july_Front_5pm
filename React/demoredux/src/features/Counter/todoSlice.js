import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    todos : ["shubham","chetan"]
}

export const todoSlice = createSlice({
    name:"todo",
    initialState,
    reducers:{
        addtodo:(state,action)=>{
            state.todos.push(action.payload)
        },
        deletetodo:(state,action)=>{
            state.todos = state.todos.filter((data,index) => index !== action.payload)
        },
        edittodo:(state,action)=>{
            
        }
    }
})

export const {addtodo,deletetodo} = todoSlice.actions;

export default todoSlice.reducer;