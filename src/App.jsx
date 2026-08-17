import React, { useState, useMemo } from 'react';
import dadosBrutos from './data/escolas.json';
import { adaptarDadosEscola } from './utils/adapters';
import { EscolaCard } from './components/EscolaCard';
import { EstadoVazio } from './components/EstadoVazio';

export default function App() {
  const [buscaTexto, setBuscaTexto] = useState('');
  const [filtroTipo, setFiltroTipo] = useState('TODOS');
  const [apenasDestaque, setApenasDestaque] = useState(false);

  // Mapeia e adapta os dados brutos da API
  const escolasAdaptadas = useMemo(() => {
    return dadosBrutos.map(adaptarDadosEscola);
  }, []);

  // Lógica de Filtragem (Texto, Categoria e Destaque)
  const escolasFiltradas = useMemo(() => {
    return escolasAdaptadas.filter((escola) => {
      const atendeTexto = escola.nome.toLowerCase().includes(buscaTexto.toLowerCase()) ||
                          escola.bairroDistrito.toLowerCase().includes(buscaTexto.toLowerCase());
      
      const atendeTipo = filtroTipo === 'TODOS' || escola.tipoRede === filtroTipo;
      const atendeDestaque = !apenasDestaque || escola.isDestaque;

      return atendeTexto && atendeTipo && atendeDestaque;
    });
  }, [escolasAdaptadas, buscaTexto, filtroTipo, apenasDestaque]);

  const limparFiltros = () => {
    setBuscaTexto('');
    setFiltroTipo('TODOS');
    setApenasDestaque(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-xl font-extrabold text-indigo-900">
              Escolas de São Paulo
            </h1>
            <p className="text-xs text-gray-500">Aula 12 - Modelagem JSON e Interface Responsiva</p>
          </div>

          {/* Campo de Busca por Texto */}
          <input
            type="text"
            placeholder="Buscar por escola ou bairro..."
            value={buscaTexto}
            onChange={(e) => setBuscaTexto(e.target.value)}
            className="w-full md:w-72 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        {/* Barra de Filtros */}
        <section className="bg-white p-4 rounded-xl border border-gray-200 mb-6 flex flex-wrap items-center justify-between gap-4">
          {/* Filtro por Categoria */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Rede:</span>
            {['TODOS', 'MUNICIPAL', 'ESTADUAL', 'PARTICULAR'].map((tipo) => (
              <button
                key={tipo}
                onClick={() => setFiltroTipo(tipo)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                  filtroTipo === tipo
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {tipo}
              </button>
            ))}
          </div>

          {/* Checkbox Destaque */}
          <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-gray-700">
            <input
              type="checkbox"
              checked={apenasDestaque}
              onChange={(e) => setApenasDestaque(e.target.checked)}
              className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
            />
            Apenas Destaques ★
          </label>
        </section>

        {/* Grid Responsivo de Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {escolasFiltradas.length > 0 ? (
            escolasFiltradas.map((escola) => (
              <EscolaCard key={escola.id} escola={escola} />
            ))
          ) : (
            <EstadoVazio onLimparFiltros={limparFiltros} />
          )}
        </section>
      </main>
    </div>
  );
}