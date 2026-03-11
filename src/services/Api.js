import axios from 'axios';

export const fetchProducts = async (page, category, minPrice) => {
    const limit = minPrice ? 100 : 10; // Fetch more if we need to client-side filter by price
    const skip = (page - 1) * limit;

    let url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
    if (category) {
        url = `https://dummyjson.com/products/category/${category}?limit=${limit}&skip=${skip}`;
    }

    const response = await axios.get(url);

    // Simulate server-side price filtering if DummyJSON doesn't support it
    let result = response.data;
    if (minPrice) {
        const filteredProducts = result.products.filter(p => p.price >= parseFloat(minPrice));
        // We artificially slice to limit=10 for the page if we did client-side filtering
        result = {
            ...result,
            products: filteredProducts.slice(0, 10),
            total: filteredProducts.length,
            skip: 0 // Reset skip for visual accuracy with client-side filter
        };
    }

    return result;
};

// Fetch categories for the dropdown
export const fetchCategories = async () => {
    const response = await axios.get('https://dummyjson.com/products/categories');
    return response.data;
};

export const notifications = [
  {
    id: 1,
    name: "Terry Franci",
    message: "requests permission to change",
    project: "Project - Nganter App",
    time: "5 min ago",
    avatar: "https://i.pravatar.cc/40?img=1",
    status: "online",
  },
  {
    id: 2,
    name: "Terry Franci",
    message: "requests permission to change",
    project: "Project - Nganter App",
    time: "5 min ago",
    avatar: "https://i.pravatar.cc/40?img=2",
    status: "offline",
  },
  {
    id: 3,
    name: "Terry Franci",
    message: "requests permission to change",
    project: "Project - Nganter App",
    time: "5 min ago",
    avatar: "https://i.pravatar.cc/40?img=3",
    status: "online",
  },
  {
    id: 4,
    name: "Terry Franci",
    message: "requests permission to change",
    project: "Project - Nganter App",
    time: "5 min ago",
    avatar: "https://i.pravatar.cc/40?img=4",
    status: "online",
  },
];