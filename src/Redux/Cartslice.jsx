import {createSlice} from "@reduxjs/toolkit"

const initialState={
    items:localStorage.getItem('cart')?JSON.parse(localStorage.getItem('cart')):[]
}

const cartSlice = createSlice({
    name:"Cart",
    initialState,
    reducers:{
        add(state,action){
            state.items.push(action.payload);
            localStorage.setItem('cart',JSON.stringify(state.items))
            
        },
        remove(state,action){
            const cartData = state.items.filter((item)=>item.id !== action.payload);
            state.items = cartData;
            localStorage.setItem('cart',JSON.stringify(state.items))
        },
        clearAllItems:(state)=>{
            state.items=[]
        }
    }

})

export const {add,remove, clearAllItems} = cartSlice.actions;
export default cartSlice.reducer;
