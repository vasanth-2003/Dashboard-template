import { createSlice } from "@reduxjs/toolkit";

const themeslice = createSlice({
    name:"theme",
    initialState:{
        isDark:false
    },
    reducers:{
        setTheme:state=>{
           state.isDark=!state.isDark
        }
    }
})

export const {setTheme} = themeslice.actions

export default themeslice.reducer