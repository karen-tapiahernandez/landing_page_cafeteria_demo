import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';

const indexHtml = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8');

describe('index.html', () => {
  beforeEach(() => {
    document.open();
    document.write(indexHtml);
    document.close();
  });

  it('carga la estructura principal y las secciones con sus ids', () => {
    expect(document.querySelector('main')).not.toBeNull();
    expect(document.querySelectorAll('h1')).toHaveLength(1);
    expect(['inicio', 'menu', 'horarios', 'ubicacion', 'contacto'].every(
      (id) => document.getElementById(id) !== null,
    )).toBe(true);
  });
});
