import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IGrocery } from "../model/grocery.model";
import mongoose from "mongoose";

interface IGroceryCart extends IGrocery {
    quantity: number
}


interface ICartSlice {
    cartData: IGroceryCart[]
    subtotal:number
    deliveryFee: number
    finalTotal: number
}

const initialState: ICartSlice = {
    cartData: [],
    subtotal:0,
    deliveryFee:40,
    finalTotal: 40
}


const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart: (state, action: PayloadAction<IGroceryCart>) => {
            state.cartData.push(action.payload)
            cartSlice.caseReducers.calculateTotal(state)
        },
        decressQuantity: (state, action: PayloadAction<mongoose.Types.ObjectId>) => {
            const item = state.cartData.find((c) => c._id === action.payload)
            if (item?.quantity && item.quantity >1) {
                item.quantity--
            }else{
                state.cartData = state.cartData.filter(i => i._id !== action.payload)
            }
            cartSlice.caseReducers.calculateTotal(state)
        },
        incressQuantity: (state, action: PayloadAction<mongoose.Types.ObjectId>) => {
            const item = state.cartData.find((c) => c._id === action.payload)
            if (item) {
                item.quantity++
            }
            cartSlice.caseReducers.calculateTotal(state)
        },
        removeToCart:(state , action: PayloadAction<mongoose.Types.ObjectId> ) =>{
              state.cartData = state.cartData.filter(i => i._id !== action.payload)
              cartSlice.caseReducers.calculateTotal(state)
        },
        calculateTotal: (state ) => {
              state.subtotal = state.cartData.reduce((sum , item ) => sum + 
                                          (Number(item.price) * item.quantity ) ,0)
              state.deliveryFee = state.subtotal >= 100 ? 0 : 40
              state.finalTotal = state.deliveryFee + state.subtotal
        }
    }
})

export const { 
    addToCart, 
    incressQuantity , 
    decressQuantity , 
    removeToCart ,
    calculateTotal
} = cartSlice.actions
export default cartSlice.reducer