import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    product: [],
    searchTerm: '',
    filteredData: [],
}

const productSlice = createSlice({
    name: 'product',
    initialState,
    reducers: {
        setProduct(state, action) {
            state.product = action.payload
        },
        setSearchTerm(state, action) {
            state.searchTerm = action.payload
            state.filteredData = state.product.filter(product => 
                product.name.toLowerCase().includes(state.searchTerm.toLowerCase())
            )
        }
    },
   
})

export const {setProduct, setSearchTerm} = productSlice.actions
export default productSlice.reducer