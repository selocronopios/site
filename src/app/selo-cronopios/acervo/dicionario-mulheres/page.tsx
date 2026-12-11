import type { Metadata } from 'next';
import { getAllVerbetes } from '@/lib/verbetes';
import { getColecaoPorId } from '@/lib/acervo';
import IndiceDicionario from '@/components/IndiceDicionario';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title:
    'Dicionário Biográfico de Mulheres Latino-americanas | Selo Editorial Cronópios',
  description:
    'Índice alfabético e por países do Dicionário Biográfico de Mulheres Latino-americanas (Selo Editorial Cronópios / UFMG).',
  alternates: {
    canonical: '/selo-cronopios/acervo/dicionario-mulheres',
  },
};

export default function DicionarioMulheresPage() {
  const colecaoMae = getColecaoPorId('historia-intelectual-e-genero');

  const verbetes = getAllVerbetes().map(
    ({ slug, entryTitle, country, vitalDates, summaryLine, entryAuthors }) => ({
      slug,
      entryTitle,
      country,
      vitalDates,
      summaryLine,
      entryAuthors,
    })
  );

  const breadcrumbItems = [
    {
      label: colecaoMae?.name || 'História Intelectual e Gênero',
      href: '/selo-cronopios/acervo/historia-intelectual-e-genero',
    },
    {
      label: 'Dicionário Biográfico de Mulheres Latino-americanas',
      href: '/selo-cronopios/acervo/dicionario-mulheres',
    },
  ];

  return (
    <div className="bg-background text-text min-h-screen">
      <div className="max-w-7xl mx-auto px-4 pt-8">
        <Breadcrumbs items={breadcrumbItems} />
      </div>

      <IndiceDicionario verbetes={verbetes} />
    </div>
  );
}
