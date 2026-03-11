import { configureStore } from "@reduxjs/toolkit";
import themeslice from "../redux/feature/themeslice"


const store = configureStore({
    reducer:{
        theme:themeslice
    }
})

export default store