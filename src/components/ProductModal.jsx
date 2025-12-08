import React from 'react';
import { X } from 'lucide-react';

const ProductModal = (props) => {
    if (!props.isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
            <div className="bg-white p-6 rounded-lg w-full max-w-md">
                <div className="flex justify-between mb-4">
                    <h2 className="text-xl font-bold">{props.editingItem ? 'Update Product' : 'Add Product'}</h2>
                    <button onClick={props.onClose}><X /></button>
                </div>

                <form onSubmit={props.onSubmit} className="space-y-4">
                    <div>
                        <input
                            placeholder="Product Name"
                            className={`w-full border p-2 rounded ${props.formErrors.name ? 'border-red-500' : ''}`}
                            value={props.formData.name}
                            onChange={e => props.setFormData({ ...props.formData, name: e.target.value })}
                        />
                        {props.formErrors.name && <p className="text-red-500 text-sm mt-1">Product name is required</p>}
                    </div>
                    <div>
                        <input
                            placeholder="Price"
                            type="number"
                            className={`w-full border p-2 rounded ${props.formErrors.price ? 'border-red-500' : ''}`}
                            value={props.formData.price}
                            onChange={e => props.setFormData({ ...props.formData, price: e.target.value })}
                        />
                        {props.formErrors.price && <p className="text-red-500 text-sm mt-1">Product price is required</p>}
                    </div>
                    <input
                        placeholder="Category"
                        className="w-full border p-2 rounded"
                        value={props.formData.category}
                        onChange={e => props.setFormData({ ...props.formData, category: e.target.value })}
                    />
                    <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
                        Save Product
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ProductModal;
