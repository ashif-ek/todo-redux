import { createSlice } from "@reduxjs/toolkit"

const todoReducer = createSlice({
    name:'todo',
    initialState: [],
    reducers:{
        addTodo:(state, action) => {state.push(action.payload)},
        deleteTodo:(state, action) => {state.splice(action.payload, 1)}

    }
})

export const {addTodo, deleteTodo} = todoReducer.actions;
export default todoReducer.reducer;