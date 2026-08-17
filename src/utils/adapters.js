// Desafio: Truncar descrições muito longas
export function truncarTexto(texto, limite = 70) {
  if (!texto) return "";
  if (texto.length <= limite) return texto;
  return texto.slice(0, limite) + "...";
}

// Desafio: Adaptar propriedades confusas da API para o Front-End
export function adaptarDadosEscola(escolaBruta) {
  return {
    id: escolaBruta.id,
    nome: escolaBruta.nomasc,              // nomasc -> nome
    tipoRede: escolaBruta.tp_escola,        // tp_escola -> tipoRede
    bairroDistrito: escolaBruta.dstrt,      // dstrt -> bairroDistrito
    isDestaque: escolaBruta.st_destaque,    // st_destaque -> isDestaque
    totalAlunos: escolaBruta.qtd_alun,      // qtd_alun -> totalAlunos
    descricaoInfra: escolaBruta.ds_infra_resumida // ds_infra_resumida -> descricaoInfra
  };
}