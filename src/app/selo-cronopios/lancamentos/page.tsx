import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  FaArrowLeft,
  FaArrowRight,
  FaBookOpen,
  FaFeatherAlt,
  FaStar,
} from 'react-icons/fa';
import {
  formatarDataLancamento,
  getColecoesPrincipais,
  getLancamentos,
} from '@/lib/acervo';

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://historiaintelectualufmg.com.br';

export const metadata: Metadata = {
  title: 'Lançamentos | Selo Editorial Cronópios',
  description:
    'Acompanhe os e-books recém-publicados em acesso aberto pelo Selo Editorial Cronópios na área de História Intelectual.',
  alternates: {
    canonical: '/selo-cronopios/lancamentos',
  },
  openGraph: {
    type: 'website',
    url: `${siteUrl}/selo-cronopios/lancamentos`,
    title: 'Lançamentos | Selo Editorial Cronópios',
    description:
      'E-books gratuitos em acesso aberto recém-lançados pelo Selo Editorial Cronópios.',
    images: [`${siteUrl}/logo-selo.png`],
  },
};

export default function LancamentosPage() {
  const lancamentos = getLancamentos(9);
  const colecoes = getColecoesPrincipais();
  const mapaColecoes = new Map(colecoes.map((col) => [col.id, col.name]));

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Início',
        item: siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Selo Editorial Cronópios',
        item: `${siteUrl}/selo-cronopios`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Lançamentos',
        item: `${siteUrl}/selo-cronopios/lancamentos`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <div className="bg-background text-text min-h-screen py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 space-y-10">
          {/* Cabeçalho da Página */}
          <section className="rounded-2xl border border-primary/20 bg-white p-6 sm:p-10 shadow-sm space-y-5">
            <Link
              href="/selo-cronopios"
              className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:underline"
            >
              <FaArrowLeft className="text-[10px]" aria-hidden="true" />
              <span>Voltar para Selo Editorial Cronópios</span>
            </Link>

            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                <FaStar aria-hidden="true" />
                <span>Novidades no Catálogo</span>
              </div>

              <h1 className="heading-h1 text-primary leading-tight">
                Lançamentos do Selo
              </h1>

              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                Confira os e-books mais recentes incorporados ao catálogo do
                Selo Editorial Cronópios. Todas as obras estão disponíveis para
                leitura e download gratuito em acesso aberto.
              </p>
            </div>

            <div className="pt-1 flex flex-wrap gap-3">
              <Link
                href="/selo-cronopios/acervo"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
              >
                <FaBookOpen aria-hidden="true" />
                <span>Ver acervo completo</span>
              </Link>

              <Link
                href="/selo-cronopios/publique-conosco"
                className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-5 py-2.5 text-sm font-semibold text-primary hover:bg-primary hover:text-white transition-colors"
              >
                <FaFeatherAlt aria-hidden="true" />
                <span>Submeter original</span>
              </Link>
            </div>
          </section>

          {/* Lista de Lançamentos */}
          {lancamentos.length > 0 ? (
            <section
              aria-label="Lista de lançamentos recentes"
              className="space-y-6"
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
                  <article
                    key={livro.slug}
                    className="rounded-2xl border border-gray-200/80 bg-white p-6 sm:p-8 shadow-sm hover:border-primary/40 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start">
                      {/* Capa do Livro */}
                      <Link
                        href={`/selo-cronopios/acervo/ebooks/${livro.slug}`}
                        className="relative aspect-[2/3] w-40 sm:w-44 shrink-0 mx-auto sm:mx-0 overflow-hidden rounded-xl border border-gray-100 bg-background shadow-sm group"
                      >
                        {livro.cover ? (
                          <Image
                            src={livro.cover}
                            alt={`Capa do e-book ${livro.title}`}
                            fill
                            sizes="176px"
                            className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-gray-400">
                            <FaBookOpen className="text-2xl text-primary/40" />
                            <span className="text-xs">Capa em breve</span>
                          </div>
                        )}
                      </Link>

                      {/* Informações da Obra */}
                      <div className="flex-1 flex flex-col justify-between space-y-4 w-full">
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center gap-2">
                            {livro.preLancamento ? (
                              <span className="rounded-full bg-amber-600 px-3 py-0.5 text-xs font-semibold text-white">
                                Pré-lançamento
                              </span>
                            ) : (
                              index < 3 && (
                                <span className="rounded-full bg-primary px-3 py-0.5 text-xs font-semibold text-white">
                                  Lançamento
                                </span>
                              )
                            )}

                            {(dataFormatada || livro.year) && (
                              <span
                                className={`rounded-full px-3 py-0.5 text-xs font-bold ${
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
                              <Link
                                href={`/selo-cronopios/acervo/${livro.collection}`}
                                className="rounded-full bg-gray-100 px-3 py-0.5 text-xs font-medium text-gray-700 hover:bg-primary/10 hover:text-primary transition-colors"
                              >
                                {nomeColecao}
                              </Link>
                            )}
                          </div>

                          <h2 className="font-bold text-lg sm:text-xl text-gray-900 leading-snug">
                            <Link
                              href={`/selo-cronopios/acervo/ebooks/${livro.slug}`}
                              className="hover:text-primary transition-colors"
                            >
                              {livro.title}
                            </Link>
                          </h2>

                          {autoria && (
                            <p className="text-sm text-gray-700">
                              <strong className="font-semibold text-gray-900">
                                Autoria / Organização:
                              </strong>{' '}
                              {autoria}
                            </p>
                          )}

                          {livro.description && (
                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed text-justify line-clamp-4">
                              {livro.description}
                            </p>
                          )}
                        </div>

                        <div className="pt-2">
                          <Link
                            href={`/selo-cronopios/acervo/ebooks/${livro.slug}`}
                            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:opacity-90 transition-opacity"
                          >
                            <span>
                              {livro.preLancamento || !livro.pdf
                                ? 'Conhecer obra em pré-lançamento'
                                : 'Acessar obra e download gratuito'}
                            </span>
                            <FaArrowRight
                              className="text-xs"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </section>
          ) : (
            <div className="rounded-2xl border border-gray-200/80 bg-white p-8 text-center space-y-3">
              <p className="text-base font-semibold text-gray-800">
                Novos lançamentos em preparação.
              </p>
              <p className="text-sm text-gray-600">
                Enquanto preparamos as próximas publicações, explore as obras já
                disponíveis no acervo.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
