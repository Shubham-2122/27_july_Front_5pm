import { configureStore } from "@reduxjs/toolkit";
import  counterSlice  from "../features/Counter/counterSlice";
import  todoSlice  from "../features/Counter/todoSlice";

export const  store = configureStore({
    reducer:{
        count : counterSlice,
        todo : todoSlice
    }
})