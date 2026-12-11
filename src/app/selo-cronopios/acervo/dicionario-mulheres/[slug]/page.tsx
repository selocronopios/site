import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getAllVerbetes, getVerbeteComVizinhos } from '@/lib/verbetes';
import { getColecaoPorId } from '@/lib/acervo';
import BotaoCopiarCitacao from '@/components/BotaoCopiarCitacao';
import Breadcrumbs from '@/components/Breadcrumbs';

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://historiaintelectualufmg.com.br';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const verbetes = getAllVerbetes();
  return verbetes.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { verbete } = getVerbeteComVizinhos(slug);

  if (!verbete) {
    return { title: 'Verbete não encontrado | Selo Editorial Cronópios' };
  }

  const description =
    verbete.summaryLine ||
    verbete.biography.slice(0, 160).replace(/\s+/g, ' ').trim() + '...';

  return {
    title: `${verbete.entryTitle} | Dicionário Biográfico de Mulheres Latino-americanas`,
    description,
    alternates: {
      canonical: `/selo-cronopios/acervo/dicionario-mulheres/${slug}`,
    },
    openGraph: {
      type: 'article',
      url: `${siteUrl}/selo-cronopios/acervo/dicionario-mulheres/${slug}`,
      title: `${verbete.entryTitle} — Dicionário Biográfico de Mulheres Latino-americanas`,
      description,
      images: verbete.portrait
        ? [`${siteUrl}${verbete.portrait}`]
        : [`${siteUrl}/logo-selo.png`],
    },
  };
}

function dividirLinhas(texto?: string): string[] {
  if (!texto) return [];
  return texto
    .split('\n')
    .map((linha) => linha.trim())
    .filter(Boolean);
}

export default async function VerbetePage({ params }: PageProps) {
  const { slug } = await params;
  const { verbete, anterior, proximo } = getVerbeteComVizinhos(slug);

  if (!verbete) {
    notFound();
  }

  const colecaoMae = getColecaoPorId('historia-intelectual-e-genero');
  const nomeColecaoMae = colecaoMae?.name || 'História Intelectual e Gênero';

  const paragrafosBiografia = verbete.biography
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const listaObras = dividirLinhas(verbete.works);
  const listaFontes = dividirLinhas(verbete.sources);

  const urlVerbete = `${siteUrl}/selo-cronopios/acervo/dicionario-mulheres/${slug}`;
  const autoresFormatados = verbete.entryAuthors.join('; ');
  const citacao = `${autoresFormatados}. ${verbete.entryTitle}. In: Dicionário Biográfico de Mulheres Latino-americanas. Belo Horizonte: Selo Editorial Cronópios, ${verbete.publishedYear}. Disponível em: ${urlVerbete}.`;

  const breadcrumbItems = [
    {
      label: nomeColecaoMae,
      href: '/selo-cronopios/acervo/historia-intelectual-e-genero',
    },
    {
      label: 'Dicionário Biográfico de Mulheres Latino-americanas',
      href: '/selo-cronopios/acervo/dicionario-mulheres',
    },
    {
      label: verbete.entryTitle,
      href: `/selo-cronopios/acervo/dicionario-mulheres/${slug}`,
    },
  ];

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: siteUrl },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Selo Editorial Cronópios',
        item: `${siteUrl}/selo-cronopios`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Acervo',
        item: `${siteUrl}/selo-cronopios/acervo`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: nomeColecaoMae,
        item: `${siteUrl}/selo-cronopios/acervo/historia-intelectual-e-genero`,
      },
      {
        '@type': 'ListItem',
        position: 5,
        name: 'Dicionário Biográfico de Mulheres Latino-americanas',
        item: `${siteUrl}/selo-cronopios/acervo/dicionario-mulheres`,
      },
      {
        '@type': 'ListItem',
        position: 6,
        name: verbete.entryTitle,
        item: urlVerbete,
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

      <div className="bg-background text-text min-h-screen">
        <div className="max-w-7xl mx-auto px-4 pt-8">
          <Breadcrumbs items={breadcrumbItems} />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 pb-10 space-y-6">
          {/* Ficha Enciclopédica do Verbete */}
          <article className="bg-white rounded-xl shadow-sm border border-primary/10 p-6 sm:p-10 space-y-8">
            {/* Cabeçalho Biográfico */}
            <header className="border-b border-gray-100 pb-6 flex flex-col sm:flex-row sm:items-start justify-between gap-6">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded bg-primary/10 text-primary">
                    {verbete.country}
                  </span>
                  {verbete.vitalDates && (
                    <span className="text-sm text-textSuave">
                      ({verbete.vitalDates})
                    </span>
                  )}
                </div>

                <h1 className="heading-h1 text-primary">
                  {verbete.entryTitle}
                </h1>

                {verbete.fullName &&
                  verbete.fullName.toLowerCase() !==
                    verbete.entryTitle.toLowerCase() && (
                    <p className="text-sm text-textSuave">
                      <span className="font-medium text-text">
                        Nome completo:
                      </span>{' '}
                      {verbete.fullName}
                    </p>
                  )}

                {verbete.summaryLine && (
                  <p className="text-base text-textSuave italic pt-1">
                    {verbete.summaryLine}
                  </p>
                )}
              </div>

              {verbete.portrait && (
                <div className="shrink-0 mx-auto sm:mx-0">
                  <Image
                    src={verbete.portrait}
                    alt={verbete.fullName || verbete.entryTitle}
                    width={140}
                    height={180}
                    className="rounded-lg border border-primary/15 object-cover w-32 h-40 sm:w-36 sm:h-44"
                  />
                </div>
              )}
            </header>

            {/* Texto Biográfico */}
            <div className="space-y-4 text-text leading-relaxed text-justify">
              {paragrafosBiografia.map((paragrafo, idx) => (
                <p key={idx} className="whitespace-pre-line">
                  {paragrafo}
                </p>
              ))}
            </div>

            {/* Assinatura do(a) autor(a) do verbete */}
            <div className="pt-2 text-right border-t border-gray-100">
              <p className="text-sm font-semibold text-secondary">
                {autoresFormatados}
              </p>
              {verbete.updatedAt && (
                <p className="text-xs text-textSuave mt-0.5">
                  Atualizado em {verbete.updatedAt}
                </p>
              )}
            </div>

            {/* Obras da biografada (se houver) */}
            {listaObras.length > 0 && (
              <section className="border-t border-gray-100 pt-6 space-y-3">
                <h2 className="heading-h2 text-secondary">Obras</h2>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-text leading-relaxed">
                  {listaObras.map((obra, i) => (
                    <li key={i}>{obra}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* Fontes e Bibliografia (se houver) */}
            {listaFontes.length > 0 && (
              <section className="border-t border-gray-100 pt-6 space-y-3">
                <h2 className="heading-h2 text-secondary">
                  Fontes e Bibliografia
                </h2>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-text leading-relaxed">
                  {listaFontes.map((fonte, i) => (
                    <li key={i}>{fonte}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* Palavras-chave */}
            {verbete.keywords && verbete.keywords.length > 0 && (
              <div className="border-t border-gray-100 pt-5 flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-textSuave">
                  Palavras-chave:
                </span>
                {verbete.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="text-xs px-2.5 py-1 rounded-full bg-background text-textSuave border border-primary/10"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            )}

            {/* Bloco "Como citar este verbete" */}
            <aside className="bg-background rounded-lg border border-primary/15 p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-primary uppercase tracking-wide">
                  Como citar este verbete
                </h2>
                <BotaoCopiarCitacao texto={citacao} />
              </div>
              <p className="text-xs sm:text-sm text-textSuave leading-relaxed select-all">
                {citacao}
              </p>
            </aside>
          </article>

          {/* Navegação Alfabética Anterior / Próximo */}
          {(anterior || proximo) && (
            <nav
              aria-label="Navegação entre verbetes"
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2"
            >
              <div>
                {anterior && (
                  <Link
                    href={`/selo-cronopios/acervo/dicionario-mulheres/${anterior.slug}`}
                    className="block bg-white rounded-xl border border-primary/10 p-4 hover:border-primary transition"
                  >
                    <span className="text-xs text-textSuave block">
                      ← Verbete anterior
                    </span>
                    <span className="text-sm font-semibold text-primary">
                      {anterior.entryTitle}
                    </span>
                  </Link>
                )}
              </div>

              <div className="sm:text-right">
                {proximo && (
                  <Link
                    href={`/selo-cronopios/acervo/dicionario-mulheres/${proximo.slug}`}
                    className="block bg-white rounded-xl border border-primary/10 p-4 hover:border-primary transition"
                  >
                    <span className="text-xs text-textSuave block">
                      Próximo verbete →
                    </span>
                    <span className="text-sm font-semibold text-primary">
                      {proximo.entryTitle}
                    </span>
                  </Link>
                )}
              </div>
            </nav>
          )}
        </div>
      </div>
    </>
  );
}
