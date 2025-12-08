import React from 'react';
import { Pencil, Trash2, ChevronLeft, ChevronRight, List, Grid } from 'lucide-react';

const ProductList = (props) => {
  const { products, currentPage, totalPages, onPageChange, viewMode, setViewMode } = props;

  if (products.length === 0) {
    return (
      <div className="bg-white p-6 rounded shadow text-center">
        <p className="text-gray-500">No data found</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* View Mode Tabs */}
      <div className="bg-gray-50 p-2">
        <div className="flex gap-1">
          <button
            onClick={() => setViewMode('list')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${viewMode === 'list' ? 'bg-white text-blue-600 shadow-sm border border-blue-200' : 'text-gray-600 hover:bg-gray-100'
              }`}
            title='List view'
          >
            <List size={16} />
          </button>
          <button
            onClick={() => setViewMode('tile')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${viewMode === 'tile' ? 'bg-white text-blue-600 shadow-sm border border-blue-200' : 'text-gray-600 hover:bg-gray-100'
              }`}
            title='Tile view'
          >
            <Grid size={16} />
          </button>
        </div>
      </div>

      {/* List View */}
      {viewMode === 'list' && (
        <div className="bg-white rounded shadow overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Price</th>
                <th className="p-3">Category</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(item => (
                <tr key={item.id} className="border-t hover:bg-gray-50">
                  <td className="p-3">{item.name || 'N/A'}</td>
                  <td className="p-3">₹{item.price || 'N/A'}</td>
                  <td className="p-3">{item.category || 'N/A'}</td>
                  <td className="p-3 flex gap-2">
                    <button onClick={() => props.onEdit(item)} className="text-blue-500"
                      title='Update Product'><Pencil size={16} /></button>
                    <button onClick={() => props.onDelete(item.id)} className="text-red-500"
                      title='Delete Product'><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tile View */}
      {viewMode === 'tile' && (
        <div className="bg-white rounded shadow p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {products.map(item => (
              <div key={item.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow relative">
                <div className="absolute top-2 right-2 flex gap-1">
                  <button onClick={() => props.onEdit(item)}
                    title='Update Product'
                    className="text-blue-500 hover:text-blue-700 p-1">
                    <Pencil size={16} />
                  </button>
                  <button onClick={() => props.onDelete(item.id)}
                    title='Delete Product'
                    className="text-red-500 hover:text-red-700 p-1">
                    <Trash2 size={16} />
                  </button>
                </div>
                <h3 className="font-semibold text-lg mb-2 pr-16">{item.name || 'N/A'}</h3>
                <p className="text-gray-600 mb-1">₹{item.price || 'N/A'}</p>
                <p className="text-sm text-gray-500">{item.category || 'N/A'}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 bg-white p-4 rounded shadow">
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="p-2 rounded border disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          >
            <ChevronLeft size={16} />
          </button>

          <span className="text-sm text-gray-600">
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="p-2 rounded border disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductList;
