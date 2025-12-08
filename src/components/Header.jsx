import React from 'react';
import { Plus, Search } from 'lucide-react';

const Header = (props) => {
    return (
        <div className="flex flex-col md:flex-row justify-between gap-4 bg-white p-4 rounded shadow-sm">
            <h1 className="text-2xl font-bold">Products</h1>

            <div className="flex gap-2 items-center flex-wrap">
                {/* Search */}
                <div className="relative">
                    <Search className="absolute left-2 top-2.5 text-gray-400 w-4 h-4" />
                    <input
                        className="pl-8 pr-4 py-2 border rounded focus:outline-blue-500"
                        placeholder="Search products"
                        value={props.search}
                        onChange={(e) => props.setSearch(e.target.value)}
                    />
                </div>

                {/* Add Product Button */}
                <button onClick={() => props.onAddNew()}
                    title='Add Product'
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center gap-2">
                    <Plus size={16} /> Add New Product
                </button>
            </div>
        </div>
    );
};

export default Header;
