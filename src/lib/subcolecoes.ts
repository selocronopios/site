import { getAllVerbetes } from './verbetes';

export interface ColecaoBase {
  id: string;
  parentCollection?: string | null;
}

export interface EbookBase {
  collection: string;
}

export function contarItensDaColecao(
  colecaoId: string,
  todasColecoes: ColecaoBase[],
  todosEbooks: EbookBase[]
): number {
  const ebooksDiretos = todosEbooks.filter(
    (livro) => livro.collection === colecaoId
  ).length;

  const subcolecoes = todasColecoes.filter(
    (col) => col.parentCollection === colecaoId
  );

  const itensNasSubcolecoes = subcolecoes.reduce((acc, sub) => {
    const ebooksNaSub = todosEbooks.filter(
      (livro) => livro.collection === sub.id
    ).length;

    return acc + resolverSubcolecao(sub.id, ebooksNaSub).total;
  }, 0);

  return ebooksDiretos + itensNasSubcolecoes;
}

export const ID_SUBCOLECAO_DICIONARIO =
  'dicionario-biografico-mulheres-latino-americanas';

export const ROTA_DICIONARIO = '/selo-cronopios/acervo/dicionario-mulheres';
export interface SubcolecaoResolvida {
  total: number;
  href: string;
  labelContagem: string;
  labelAcao: string;
}

export function isSubcolecaoDicionario(subId: string): boolean {
  return subId === ID_SUBCOLECAO_DICIONARIO || subId === 'dicionario-mulheres';
}

export function resolverSubcolecao(
  subId: string,
  totalEbooksNaSubcolecao: number
): SubcolecaoResolvida {
  if (isSubcolecaoDicionario(subId)) {
    const totalVerbetes = getAllVerbetes().length;
    return {
      total: totalVerbetes,
      href: ROTA_DICIONARIO,
      labelContagem:
        totalVerbetes === 1 ? '1 verbete' : `${totalVerbetes} verbetes`,
      labelAcao: 'Acessar dicionário →',
    };
  }

  return {
    total: totalEbooksNaSubcolecao,
    href: `/selo-cronopios/acervo/${subId}`,
    labelContagem:
      totalEbooksNaSubcolecao === 1
        ? '1 volume'
        : `${totalEbooksNaSubcolecao} volumes`,
    labelAcao: 'Acessar subcoleção →',
  };
}
