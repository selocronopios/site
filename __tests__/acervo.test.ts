import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from '@jest/globals';
import { getEbooks } from '@/lib/acervo';

describe('Integridade do Acervo de E-books', () => {
  const ebooks = getEbooks();

  // it('deve carregar ao menos um e-book cadastrado', () => {
  //   expect(ebooks.length).toBeGreaterThan(0);
  // });

  it('não deve possuir slugs duplicados', () => {
    const slugs = ebooks.map((livro) => livro.slug);
    const duplicados = slugs.filter(
      (slug, index) => slugs.indexOf(slug) !== index
    );

    expect(duplicados).toEqual([]);
  });

  it('deve validar os campos obrigatórios e arquivos de todos os livros', () => {
    const erros: string[] = [];
    const slugsVistos = new Set<string>();

    for (const livro of ebooks) {
      const identificador = livro.title?.trim() || livro.slug || '(sem título)';

      if (!livro.title?.trim()) {
        erros.push(`Livro com slug "${livro.slug}" está sem título.`);
      }

      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(livro.slug)) {
        erros.push(
          `"${identificador}": slug inválido ("${livro.slug}"). Use apenas letras minúsculas, números e hífens.`
        );
      }

      if (slugsVistos.has(livro.slug)) {
        erros.push(`"${identificador}": slug duplicado ("${livro.slug}").`);
      }
      slugsVistos.add(livro.slug);

      if (!Array.isArray(livro.authors) || livro.authors.length === 0) {
        erros.push(
          `"${identificador}": precisa ter ao menos um nome cadastrado em autoria/organização.`
        );
      }

      if (!livro.collection?.trim() || !livro.collectionName?.trim()) {
        erros.push(
          `"${identificador}": coleção inválida ou não encontrada ("${livro.collection}").`
        );
      }

      if (Number.isNaN(Date.parse(livro.created_at))) {
        erros.push(
          `"${identificador}": data created_at inválida ("${livro.created_at}").`
        );
      }

      if (livro.cover && livro.cover.startsWith('/')) {
        const caminhoCapa = path.join(process.cwd(), 'public', livro.cover);
        if (!fs.existsSync(caminhoCapa)) {
          erros.push(
            `"${identificador}": arquivo de capa não encontrado em public${livro.cover}.`
          );
        }
      }
    }

    expect(erros).toEqual([]);
  });
});
