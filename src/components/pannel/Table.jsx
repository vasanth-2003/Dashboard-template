import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import {fetchProducts} from "../../services/Api"
import {fetchCategories} from "../../services/Api"
import TableLayout from '../layout/TableLayout';


const Table = () => {
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  
  // Fetch categories
      const { data: categories } = useQuery({
          queryKey: ['categories'],
          queryFn: fetchCategories,
          staleTime: 1000 * 60 * 60, // 1 hour
      });

    return (
        <div className="pb-20 p-8  mx-auto min-h-screen h-screen overflow-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Products Listing</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-2">Manage and view all products in the catalog</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                    {/* Filters */}
                    <div className="flex gap-2 bg-white dark:bg-gray-800 rounded-lg p-1 border border-gray-200 dark:border-gray-600 shadow-sm dark:shadow-gray-700">
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="bg-transparent border-none text-sm font-medium text-gray-600 dark:text-gray-300 focus:ring-0 cursor-pointer outline-none pl-2 py-2"
                        >
                            <option value="">All Categories</option>
                            {categories?.map((cat) => (
                                <option key={typeof cat === 'object' ? cat.slug : cat} value={typeof cat === 'object' ? cat.slug : cat}>
                                    {typeof cat === 'object' ? cat.name : cat}
                                </option>
                            ))}
                        </select>
                        <div className="w-px bg-gray-200 dark:bg-gray-600 mx-1 my-2"></div>
                        <div className="flex items-center px-2">
                            <span className="text-gray-400 dark:text-gray-500 font-medium text-sm mr-1">$</span>
                            <input
                                type="number"
                                placeholder="Min Price"
                                value={minPrice}
                                onChange={(e) => setMinPrice(e.target.value)}
                                className="w-20 bg-transparent border-none text-sm font-medium text-gray-600 dark:text-gray-300 focus:ring-0 outline-none"
                            />
                        </div>
                    </div>

                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm transition-all flex items-center justify-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Add Product
                    </button>
                </div>
            </div>

            <TableLayout category = {category}/>
        </div>
    );
};

export default Table;
