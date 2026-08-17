import React from 'react';
import { truncarTexto } from '../utils/adapters';

export function EscolaCard({ escola }) {
  // Define a cor da badge de acordo com o tipo da rede
  const getBadgeColor = (tipo) => {
    switch (tipo) {
      case 'MUNICIPAL': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'ESTADUAL': return 'bg-green-100 text-green-800 border-green-300';
      case 'PARTICULAR': return 'bg-purple-100 text-purple-800 border-purple-300';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="relative flex flex-col justify-between p-5 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
      <div>
        {/* Selo Visual: Destaque */}
        {escola.isDestaque && (
          <span className="absolute -top-3 right-4 px-3 py-0.5 text-xs font-bold text-amber-900 bg-amber-300 rounded-full border border-amber-400 shadow-sm">
            ★ Destaque
          </span>
        )}

        {/* Nome da Escola */}
        <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight">
          {escola.nome}
        </h3>

        {/* Badges de Categoria e Bairro */}
        <div className="flex flex-wrap gap-2 mb-3">
          <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-md border ${getBadgeColor(escola.tipoRede)}`}>
            {escola.tipoRede}
          </span>
          <span className="px-2.5 py-0.5 text-xs font-semibold bg-gray-100 text-gray-700 rounded-md border border-gray-200">
            📍 {escola.bairroDistrito}
          </span>
        </div>

        {/* Descrição Truncada */}
        <p className="text-sm text-gray-600 mb-4">
          {truncarTexto(escola.descricaoInfra, 80)}
        </p>
      </div>

      {/* Footer do Card com Qtd de Alunos */}
      <div className="pt-3 border-t border-gray-100 flex justify-between items-center text-xs text-gray-500 font-medium">
        <span>Total de Matrículas</span>
        <span className="text-sm font-bold text-gray-800">{escola.totalAlunos} alunos</span>
      </div>
    </div>
  );
}