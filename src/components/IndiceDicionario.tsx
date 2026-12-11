'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

export interface VerbeteResumo {
  slug: string;
  entryTitle: string; // Ex: "ALVES, Margarida Maria"
  country: string;
  vitalDates?: string;
  summaryLine?: string;
  entryAuthors: string[];
}

const ALFABETO = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

function normalizarLetra(texto: string): string {
  return texto
    .trim()
    .charAt(0)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase();
}

export default function IndiceDicionario({
  verbetes,
}: {
  verbetes: VerbeteResumo[];
}) {
  const [busca, setBusca] = useState('');
  const [paisSelecionado, setPaisSelecionado] = useState('Todos');

  const paises = useMemo(() => {
    const unicos = Array.from(new Set(verbetes.map((v) => v.country))).sort(
      (a, b) => a.localeCompare(b, 'pt-BR')
    );
    return ['Todos', ...unicos];
  }, [verbetes]);

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return verbetes
      .filter((v) => {
        const matchPais =
          paisSelecionado === 'Todos' || v.country === paisSelecionado;
        const matchTexto =
          !termo ||
          v.entryTitle.toLowerCase().includes(termo) ||
          v.country.toLowerCase().includes(termo) ||
          v.summaryLine?.toLowerCase().includes(termo) ||
          v.entryAuthors.some((a) => a.toLowerCase().includes(termo));
        return matchPais && matchTexto;
      })
      .sort((a, b) => a.entryTitle.localeCompare(b.entryTitle, 'pt-BR'));
  }, [verbetes, busca, paisSelecionado]);

  const agrupadosPorLetra = useMemo(() => {
    const mapa: Record<string, VerbeteResumo[]> = {};
    for (const item of filtrados) {
      const letra = normalizarLetra(item.entryTitle);
      if (!mapa[letra]) mapa[letra] = [];
      mapa[letra].push(item);
    }
    return mapa;
  }, [filtrados]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Cabeçalho editorial */}
      <header className="space-y-6">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-wider text-secondary font-semibold">
            Subcoleção · Selo Editorial Cronópios
          </p>
          <h1 className="heading-h1 text-primary">
            Dicionário Biográfico de Mulheres Latino-americanas
          </h1>
        </div>

        <div className="bg-white rounded-xl border border-primary/10 shadow-sm p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          {/* Apresentação e proposta metodológica */}
          <div className="lg:col-span-2 space-y-4 text-sm sm:text-base text-textSuave leading-relaxed text-justify">
            <p>
              O{' '}
              <strong className="font-semibold text-text">
                Dicionário Biográfico de Mulheres Latino-americanas
              </strong>{' '}
              é um projeto em fase de implantação, vinculado à coleção{' '}
              <em className="italic">História Intelectual e Gênero</em> do Selo
              Editorial Cronópios. Será uma base de dados digital e de acesso
              aberto, pensada como uma obra em construção permanente e coletiva.
              Reunirá verbetes sobre mulheres que atuaram na universidade, na
              ciência, na política, nos movimentos sociais e em diversos outros
              campos da vida intelectual e pública da América Latina.
            </p>
            <p>
              O dicionário dialogará com os estudos biográficos e
              prosopográficos, que vêm ganhando espaço na história e nas
              ciências sociais. Cada verbete reconstituirá uma trajetória
              singular. Lidos em conjunto, os verbetes permitirão acompanhar as
              redes e os circuitos de ideias em que essas mulheres se moveram,
              muitas vezes à margem das narrativas consagradas. Interessarão ao
              projeto tanto as figuras de reconhecida projeção pública quanto
              aquelas cuja atuação se deu em espaços menos visíveis.
            </p>
          </div>

          {/* Destaque lateral: Obra coletiva e colaborações */}
          <aside className="bg-background rounded-lg border-l-4 border-secondary p-5 space-y-2.5 text-sm leading-relaxed">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-secondary">
              Projeto em implantação
            </span>
            <p className="text-textSuave">
              Os verbetes serão escritos por pesquisadoras e pesquisadores de
              diferentes instituições. O dicionário estará aberto a
              colaborações, e as orientações para o envio de propostas serão
              divulgadas nesta página.
            </p>
          </aside>
        </div>
      </header>

      {/* Filtros, Barra A–Z e Resultados: exibidos apenas quando há verbetes publicados */}
      {verbetes.length > 0 && (
        <>
          {/* Filtros: Busca + País */}
          <div className="bg-white p-4 rounded-xl border border-primary/10 shadow-sm flex flex-col sm:flex-row gap-3">
            <input
              type="search"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar por nome, país, atuação ou autor(a) do verbete..."
              className="flex-1 px-3.5 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-primary"
            />

            <select
              value={paisSelecionado}
              onChange={(e) => setPaisSelecionado(e.target.value)}
              aria-label="Filtrar por país"
              className="px-3.5 py-2 rounded-lg border border-gray-200 text-sm bg-white focus:outline-none focus:border-primary"
            >
              {paises.map((pais) => (
                <option key={pais} value={pais}>
                  {pais === 'Todos' ? 'Todos os países' : pais}
                </option>
              ))}
            </select>
          </div>

          {/* Barra Alfabética A–Z */}
          <nav
            aria-label="Índice alfabético"
            className="flex flex-wrap gap-1.5 bg-white p-3 rounded-xl border border-primary/10"
          >
            {ALFABETO.map((letra) => {
              const ativa = Boolean(agrupadosPorLetra[letra]?.length);
              return ativa ? (
                <a
                  key={letra}
                  href={`#letra-${letra}`}
                  className="w-8 h-8 flex items-center justify-center rounded-md text-sm font-semibold text-primary hover:bg-primary hover:text-white transition"
                >
                  {letra}
                </a>
              ) : (
                <span
                  key={letra}
                  className="w-8 h-8 flex items-center justify-center rounded-md text-sm text-gray-300 select-none"
                >
                  {letra}
                </span>
              );
            })}
          </nav>

          {/* Listagem por Letra */}
          {Object.keys(agrupadosPorLetra).length === 0 ? (
            <p className="text-center text-textSuave py-12">
              Nenhum verbete encontrado para os filtros selecionados.
            </p>
          ) : (
            <div className="space-y-10">
              {ALFABETO.filter((l) => agrupadosPorLetra[l]?.length).map(
                (letra) => (
                  <section
                    key={letra}
                    id={`letra-${letra}`}
                    className="scroll-mt-28 bg-white rounded-xl border border-primary/10 p-6 shadow-sm"
                  >
                    <div className="flex items-baseline justify-between border-b border-gray-100 pb-2 mb-4">
                      <h2 className="heading-h2 text-secondary">{letra}</h2>
                      <span className="text-xs text-textSuave">
                        {agrupadosPorLetra[letra].length}{' '}
                        {agrupadosPorLetra[letra].length === 1
                          ? 'verbete'
                          : 'verbetes'}
                      </span>
                    </div>

                    <ul className="divide-y divide-gray-100">
                      {agrupadosPorLetra[letra].map((verbete) => (
                        <li
                          key={verbete.slug}
                          className="py-3 first:pt-0 last:pb-0"
                        >
                          <Link
                            href={`/selo-cronopios/acervo/dicionario-mulheres/${verbete.slug}`}
                            className="group block"
                          >
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <span className="font-semibold text-primary group-hover:underline">
                                {verbete.entryTitle}
                              </span>
                              <span className="text-xs px-2 py-0.5 rounded bg-background text-textSuave">
                                {verbete.country}
                              </span>
                            </div>
                            {verbete.summaryLine && (
                              <p className="text-sm text-textSuave mt-1">
                                {verbete.summaryLine}
                              </p>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                )
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
