import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import {fetchProducts} from "../../services/Api"
import {fetchCategories} from "../../services/Api"


const TableLayout = ({ category: categoryProp }) => {
    const [page, setPage] = useState(1);
    const [category, setCategory] = useState(categoryProp || '');
    const [minPrice, setMinPrice] = useState('');

    // Update local category state when prop changes from parent
    useEffect(() => {
        setCategory(categoryProp || '');
        setPage(1); // Reset to first page when category changes
    }, [categoryProp]);

    // TanStack Query for data fetching
    const { data, isLoading, isError, error, isFetching } = useQuery({
        queryKey: ['products', page, category, minPrice],
        queryFn: () => fetchProducts(page, category, minPrice),
        keepPreviousData: true,
    });

    // Reset pagination when price filter changes
    useEffect(() => {
        setPage(1);
        
    }, [minPrice]);

    const totalPages = data?.total ? Math.ceil(data.total / 10) : 0;

    // Generate dynamic page numbers array
    const getPageNumbers = () => {
        const pages = [];
        const maxVisiblePages = 5; // Show max 5 page numbers

        if (totalPages <= maxVisiblePages) {
            // Show all pages if total is small
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            // Show pages around current page
            let startPage = Math.max(1, page - 2);
            let endPage = Math.min(totalPages, page + 2);

            // Adjust if we're near the beginning or end
            if (page <= 3) {
                startPage = 1;
                endPage = maxVisiblePages;
            } else if (page >= totalPages - 2) {
                startPage = totalPages - maxVisiblePages + 1;
                endPage = totalPages;
            }

            for (let i = startPage; i <= endPage; i++) {
                pages.push(i);
            }
        }

        return pages;
    };

    const pageNumbers = getPageNumbers();

    const handlePrevious = () => {
        if (page > 1) setPage((prev) => prev - 1);
    };

    const handleNext = () => {
        if (page < totalPages) setPage((prev) => prev + 1);
    };

    const handlePageChange = (selectedPage) => {
        if (selectedPage >= 1 && selectedPage <= totalPages) {
            setPage(selectedPage);
        }
    };
   
    return (
        <div className="pb-20">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm dark:shadow-gray-700 border border-gray-100 dark:border-gray-700 overflow-hidden">
                {/* State Handling */}
                {isLoading && (
                    <div className="flex justify-center items-center p-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                    </div>
                )}

                {isError && (
                    <div className="flex justify-center items-center  text-red-500">
                        <p>Error loading products: {error.message}</p>
                    </div>
                )}

                {!isLoading && !isError && data && (
                    <>
                        <div className={`overflow-x-auto transition-opacity duration-300 ${isFetching ? 'opacity-50' : 'opacity-100'}`}>
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-sm uppercase tracking-wider border-b border-gray-200 dark:border-gray-600">
                                        <th className="p-4 font-semibold w-24">Image</th>
                                        <th className="p-4 font-semibold">Title</th>
                                        <th className="p-4 font-semibold">Category</th>
                                        <th className="p-4 font-semibold">Price</th>
                                        <th className="p-4 font-semibold">Stock</th>
                                        <th className="p-4 font-semibold text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {data?.products.map((product) => (
                                        <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                                            <td className="p-4">
                                                <div className="h-14 w-14 rounded-lg bg-gray-100 dark:bg-gray-600 border border-gray-200 dark:border-gray-500 overflow-hidden flex items-center justify-center">
                                                    <img
                                                        src={product.thumbnail}
                                                        alt={product.title}
                                                        className="h-full w-full object-cover"
                                                        loading="lazy"
                                                    />
                                                </div>
                                            </td>
                                            <td className="p-4">
                                                <div className="font-medium text-gray-800 dark:text-white line-clamp-1">{product.title}</div>
                                                <div className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-1 truncate max-w-xs" title={product.description}>
                                                    {product.description}
                                                </div>
                                            </td>
                                            <td className="p-4">
                                                <span className="inline-block px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full text-xs font-medium capitalize">
                                                    {product.category}
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <div className="font-semibold text-gray-800 dark:text-white">${product.price.toFixed(2)}</div>
                                                {product.discountPercentage > 0 && (
                                                    <div className="text-xs text-green-600 font-medium">-{product.discountPercentage}%</div>
                                                )}
                                            </td>
                                            <td className="p-4">
                                                <div className="flex items-center gap-2">
                                                    <div className={`w-2 h-2 rounded-full ${product.stock > 0 ? 'bg-green-500' : 'bg-red-500'}`}></div>
                                                    <span className={product.stock > 0 ? 'text-gray-700 dark:text-gray-300' : 'text-red-500 dark:text-red-400 font-medium'}>
                                                        {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="p-4 text-right">
                                                <button className="text-blue-600 hover:text-blue-800 font-medium text-sm mr-4 transition-colors">
                                                    Edit
                                                </button>
                                                <button className="text-red-600 hover:text-red-800 font-medium text-sm transition-colors">
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination Controls */}
                        <div className="p-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
                            <div className="text-sm text-gray-600">
                                Showing <span className="font-medium">{data.skip + 1}</span> to <span className="font-medium">{Math.min(data.skip + data.limit, data.total)}</span> of <span className="font-medium">{data.total}</span> products
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={handlePrevious}
                                    disabled={page === 1}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${page === 1
                                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                        : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                                        }`}
                                >
                                    Previous
                                </button>

                                {/* Dynamic Page Numbers */}
                                <div className="flex gap-1">
                                    {pageNumbers.map((pageNum) => (
                                        <button
                                            key={pageNum}
                                            onClick={() => handlePageChange(pageNum)}
                                            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                                                page === pageNum
                                                    ? 'bg-blue-600 text-white border border-blue-600'
                                                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                                            }`}
                                        >
                                            {pageNum}
                                        </button>
                                    ))}
                                </div>

                                <button
                                    onClick={handleNext}
                                    disabled={page === totalPages || totalPages === 0}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${page === totalPages || totalPages === 0
                                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                        : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                                        }`}
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                        
                    </>
                )}
            </div>
        </div>
    );
};

export default TableLayout;
