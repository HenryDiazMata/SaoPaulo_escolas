import React from 'react';

export function EstadoVazio({ onLimparFiltros }) {
  return (
    <div className="col-span-full py-12 text-center bg-gray-50 rounded-xl border border-dashed border-gray-300 p-6">
      <div className="text-4xl mb-3">🔍</div>
      <h3 className="text-lg font-bold text-gray-800 mb-1">Nenhuma escola encontrada</h3>
      <p className="text-sm text-gray-500 mb-4">
        Não encontramos nenhum resultado para os filtros aplicados.
      </p>
      <button
        onClick={onLimparFiltros}
        className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors"
      >
        Limpar Filtros
      </button>
    </div>
  );
}