import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRight, FaBookOpen, FaStar } from 'react-icons/fa';
import {
  formatarDataLancamento,
  getColecoesPrincipais,
  getLancamentos,
} from '@/lib/acervo';

interface VitrineLancamentosProps {
  limite?: number;
  titulo?: string;
  subtitulo?: string;
}

export default function VitrineLancamentos({
  limite = 3,
  titulo = 'Últimos Lançamentos',
  subtitulo = 'Conheça as obras mais recentes publicadas em acesso aberto pelo Selo Editorial Cronópios.',
}: VitrineLancamentosProps) {
  const lancamentos = getLancamentos(limite);
  const colecoes = getColecoesPrincipais();

  if (lancamentos.length === 0) {
    return null;
  }

  const mapaColecoes = new Map(colecoes.map((col) => [col.id, col.name]));

  return (
    <section
      aria-labelledby="heading-vitrine-lancamentos"
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
            <FaStar aria-hidden="true" />
            <span>Novidades no Catálogo</span>
          </div>
          <h2
            id="heading-vitrine-lancamentos"
            className="heading-h2 text-primary"
          >
            {titulo}
          </h2>
          <p className="text-sm sm:text-base text-gray-600 max-w-2xl">
            {subtitulo}
          </p>
        </div>

        <Link
          href="/selo-cronopios/lancamentos"
          className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-primary/30 bg-primary/5 px-5 py-2.5 text-xs sm:text-sm font-semibold text-primary hover:bg-primary hover:text-white transition-colors shrink-0"
        >
          <span>Ver todos os lançamentos</span>
          <FaArrowRight className="text-xs" aria-hidden="true" />
        </Link>
      </div>

      {lancamentos.length === 1 ? (
        (() => {
          const livro = lancamentos[0];
          const nomeColecao = mapaColecoes.get(livro.collection);
          const autoria = Array.isArray(livro.authors)
            ? livro.authors.join(', ')
            : livro.authors;
          const dataFormatada = formatarDataLancamento(
            livro.preLancamento
              ? livro.publishedAt
              : livro.publishedAt || livro.created_at
          );

          return (
            <Link
              href={`/selo-cronopios/acervo/ebooks/${livro.slug}`}
              className="group flex flex-col sm:flex-row items-center sm:items-stretch gap-6 sm:gap-8 rounded-2xl border border-gray-200/80 bg-white p-6 sm:p-8 shadow-sm hover:border-primary/40 hover:shadow-md transition-all"
            >
              {/* Capa + Badge */}
              <div className="relative aspect-[2/3] w-44 sm:w-48 shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-background shadow-sm">
                {livro.cover ? (
                  <Image
                    src={livro.cover}
                    alt={`Capa do e-book ${livro.title}`}
                    fill
                    sizes="(max-width: 640px) 176px, 192px"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-gray-400">
                    <FaBookOpen className="text-2xl text-primary/40" />
                    <span className="text-xs font-medium">
                      Capa em preparação
                    </span>
                  </div>
                )}

                <span
                  className={`absolute top-2.5 left-2.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-sm ${
                    livro.preLancamento ? 'bg-amber-600' : 'bg-primary'
                  }`}
                >
                  {livro.preLancamento ? 'Pré-lançamento' : 'Mais recente'}
                </span>
              </div>

              {/* Metadados + Sinopse */}
              <div className="flex-1 flex flex-col justify-between gap-4 text-center sm:text-left">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    {(dataFormatada || livro.year) && (
                      <span
                        className={`rounded-md px-2.5 py-0.5 text-xs font-bold ${
                          livro.preLancamento
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-primary/10 text-primary'
                        }`}
                      >
                        {livro.preLancamento
                          ? dataFormatada
                            ? `Previsão: ${dataFormatada}`
                            : `Previsão: ${livro.year}`
                          : (dataFormatada ?? livro.year)}
                      </span>
                    )}
                    {nomeColecao && (
                      <span className="text-xs font-medium text-gray-500">
                        {nomeColecao}
                      </span>
                    )}
                  </div>

                  <h3 className="font-bold text-lg sm:text-xl text-gray-900 group-hover:text-primary transition-colors leading-snug">
                    {livro.title}
                  </h3>

                  {autoria && (
                    <p className="text-xs sm:text-sm text-gray-600">
                      <span className="font-semibold text-gray-700">
                        Autoria / Organização:
                      </span>{' '}
                      {autoria}
                    </p>
                  )}

                  {livro.description && (
                    <p className="text-sm text-gray-600 leading-relaxed text-justify line-clamp-3">
                      {livro.description}
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-gray-100 flex justify-center sm:justify-start">
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary group-hover:underline">
                    <span>
                      {livro.preLancamento || !livro.pdf
                        ? 'Ver detalhes do pré-lançamento'
                        : 'Ler sinopse e baixar'}
                    </span>
                    <FaArrowRight className="text-[10px]" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })()
      ) : (
        <div
          className={`grid grid-cols-1 gap-6 ${
            lancamentos.length === 2
              ? 'md:grid-cols-2 max-w-4xl mx-auto'
              : 'md:grid-cols-3'
          }`}
        >
          {lancamentos.map((livro, index) => {
            const nomeColecao = mapaColecoes.get(livro.collection);
            const autoria = Array.isArray(livro.authors)
              ? livro.authors.join(', ')
              : livro.authors;
            const dataFormatada = formatarDataLancamento(
              livro.preLancamento
                ? livro.publishedAt
                : livro.publishedAt || livro.created_at
            );

            return (
              <Link
                key={livro.slug}
                href={`/selo-cronopios/acervo/ebooks/${livro.slug}`}
                className="group rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-4">
                  {/* Capa + Badge */}
                  <div className="relative aspect-[2/3] w-full max-w-[190px] mx-auto overflow-hidden rounded-xl border border-gray-100 bg-background shadow-sm">
                    {livro.cover ? (
                      <Image
                        src={livro.cover}
                        alt={`Capa do e-book ${livro.title}`}
                        fill
                        sizes="(max-width: 768px) 190px, 210px"
                        className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-gray-400">
                        <FaBookOpen className="text-2xl text-primary/40" />
                        <span className="text-xs font-medium">
                          Capa em preparação
                        </span>
                      </div>
                    )}

                    {livro.preLancamento ? (
                      <span className="absolute top-2.5 left-2.5 rounded-full bg-amber-600 px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-sm">
                        Pré-lançamento
                      </span>
                    ) : (
                      index === 0 && (
                        <span className="absolute top-2.5 left-2.5 rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-sm">
                          Mais recente
                        </span>
                      )
                    )}
                  </div>

                  {/* Metadados da Obra */}
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {(dataFormatada || livro.year) && (
                        <span
                          className={`rounded-md px-2 py-0.5 text-xs font-bold ${
                            livro.preLancamento
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-primary/10 text-primary'
                          }`}
                        >
                          {livro.preLancamento
                            ? dataFormatada
                              ? `Previsão: ${dataFormatada}`
                              : `Previsão: ${livro.year}`
                            : (dataFormatada ?? livro.year)}
                        </span>
                      )}
                      {nomeColecao && (
                        <span className="text-xs font-medium text-gray-500 line-clamp-1">
                          {nomeColecao}
                        </span>
                      )}
                    </div>

                    <h3 className="font-bold text-base text-gray-900 group-hover:text-primary transition-colors leading-snug line-clamp-2">
                      {livro.title}
                    </h3>

                    {autoria && (
                      <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
                        <span className="font-semibold text-gray-700">
                          Autoria / Organização:
                        </span>{' '}
                        {autoria}
                      </p>
                    )}
                  </div>
                </div>

                <span className="pt-3 border-t border-gray-100 inline-flex items-center gap-1.5 text-xs font-semibold text-primary group-hover:underline">
                  <span>
                    {livro.preLancamento || !livro.pdf
                      ? 'Ver detalhes do pré-lançamento'
                      : 'Ler sinopse e baixar'}
                  </span>
                  <FaArrowRight className="text-[10px]" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
