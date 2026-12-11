import fs from 'fs';
import path from 'path';

export interface Verbete {
  slug: string;
  entryTitle: string; // Ex: "FLORESTA, Nísia"
  fullName: string; // Ex: "Nísia Floresta Brasileira Augusta"
  vitalDates?: string; // Ex: "Papari, RN, 12/10/1810 – Rouen, França, 24/04/1885"
  country: string;
  summaryLine?: string;
  portrait?: string;
  biography: string;
  works?: string;
  sources?: string;
  entryAuthors: string[];
  keywords?: string[];
  publishedYear: number;
  updatedAt?: string;
  published?: boolean;
}

const VERBETES_DIR = path.join(process.cwd(), 'src/content/verbetes');

export function getAllVerbetes(): Verbete[] {
  if (!fs.existsSync(VERBETES_DIR)) {
    return [];
  }

  const arquivos = fs
    .readdirSync(VERBETES_DIR)
    .filter((file) => file.endsWith('.json'));

  const verbetes = arquivos
    .map((file) => {
      const slug = file.replace(/\.json$/, '');
      const fullPath = path.join(VERBETES_DIR, file);
      const raw = fs.readFileSync(fullPath, 'utf-8');
      const data = JSON.parse(raw) as Omit<Verbete, 'slug'>;

      return {
        slug,
        ...data,
        entryAuthors: data.entryAuthors || [],
        publishedYear: data.publishedYear || new Date().getFullYear(),
      };
    })
    .filter((v) => v.published !== false);

  return verbetes.sort((a, b) =>
    a.entryTitle.localeCompare(b.entryTitle, 'pt-BR', { sensitivity: 'base' })
  );
}

export function getVerbeteComVizinhos(slug: string): {
  verbete: Verbete | null;
  anterior: Pick<Verbete, 'slug' | 'entryTitle'> | null;
  proximo: Pick<Verbete, 'slug' | 'entryTitle'> | null;
} {
  const todos = getAllVerbetes();
  const index = todos.findIndex((v) => v.slug === slug);

  if (index === -1) {
    return { verbete: null, anterior: null, proximo: null };
  }

  const anterior =
    index > 0
      ? { slug: todos[index - 1].slug, entryTitle: todos[index - 1].entryTitle }
      : null;

  const proximo =
    index < todos.length - 1
      ? { slug: todos[index + 1].slug, entryTitle: todos[index + 1].entryTitle }
      : null;

  return {
    verbete: todos[index],
    anterior,
    proximo,
  };
}
