import { readdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { describe, expect, test } from 'bun:test';

const root = resolve(import.meta.dir, '..');

async function filesUnder(directory: string, prefix = ''): Promise<string[]> {
  let entries: Array<import('node:fs').Dirent>;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }

  const files: string[] = [];
  for (const entry of entries) {
    const relativePath = prefix ? `${prefix}/${entry.name}` : entry.name;
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await filesUnder(path, relativePath)));
    } else if (entry.isFile()) {
      files.push(relativePath);
    }
  }
  return files.sort();
}

async function readJson(relativePath: string): Promise<Record<string, unknown>> {
  return JSON.parse(await readFile(resolve(root, relativePath), 'utf8')) as Record<
    string,
    unknown
  >;
}

describe('published marketplace state', () => {
  test('contains only the published v3 source bundles', async () => {
    expect(await filesUnder(resolve(root, 'packages'))).toEqual([
      'v3/alvin/debugger/1.0.0/avatar.webp',
      'v3/alvin/debugger/1.0.0/package.json',
      'v3/alvin/documenter/1.0.0/avatar.webp',
      'v3/alvin/documenter/1.0.0/package.json',
      'v3/alvin/fast-generic/1.0.0/avatar.webp',
      'v3/alvin/fast-generic/1.0.0/package.json',
      'v3/alvin/janitor/1.0.1/avatar.webp',
      'v3/alvin/janitor/1.0.1/package.json',
      'v3/alvin/paladin/1.0.1/avatar.webp',
      'v3/alvin/paladin/1.0.1/package.json',
      'v3/alvin/validator/1.0.0/package.json',
      'v3/alvin/validator/1.0.1/avatar.webp',
      'v3/alvin/validator/1.0.1/package.json',
      'v3/bacondroid/mesugaki/1.0.0/avatar.webp',
      'v3/bacondroid/mesugaki/1.0.0/package.json',
      'v3/bacondroid/mesugaki/1.0.1/avatar.webp',
      'v3/bacondroid/mesugaki/1.0.1/package.json',
      'v3/bacondroid/mesugaki/1.0.2/avatar.webp',
      'v3/bacondroid/mesugaki/1.0.2/package.json',
      'v3/capybearista/arbiter/1.0.0/avatar.webp',
      'v3/capybearista/arbiter/1.0.0/package.json',
      'v3/capybearista/arbiter/1.1.0/avatar.webp',
      'v3/capybearista/arbiter/1.1.0/package.json',
      'v3/capybearista/chronicler/1.0.0/avatar.webp',
      'v3/capybearista/chronicler/1.0.0/package.json',
      'v3/capybearista/chronicler/1.1.0/avatar.webp',
      'v3/capybearista/chronicler/1.1.0/package.json',
      'v3/capybearista/hunter/1.0.0/avatar.webp',
      'v3/capybearista/hunter/1.0.0/package.json',
      'v3/capybearista/hunter/1.1.0/avatar.webp',
      'v3/capybearista/hunter/1.1.0/package.json',
      'v3/capybearista/proctor/1.0.0/avatar.webp',
      'v3/capybearista/proctor/1.0.0/package.json',
      'v3/capybearista/proctor/1.1.0/avatar.webp',
      'v3/capybearista/proctor/1.1.0/package.json',
      'v3/hyperpostulate/loremaster/1.0.0/avatar.webp',
      'v3/hyperpostulate/loremaster/1.0.0/package.json',
      'v3/mhenke/principal/1.0.0/avatar.webp',
      'v3/mhenke/principal/1.0.0/package.json',
      'v3/mhenke/skeptic/1.0.0/avatar.webp',
      'v3/mhenke/skeptic/1.0.0/package.json',
    ]);
  });

  test('links each capybearista agent manifest to the publisher', async () => {
    for (const agent of ['arbiter', 'chronicler', 'hunter', 'proctor']) {
      const bundle = await readJson(
        `packages/v3/capybearista/${agent}/1.0.0/package.json`,
      );
      const manifest = bundle.manifest as {
        id: string;
        author: { url: string };
      };
      expect(manifest.id).toBe(`capybearista/${agent}`);
      expect(manifest.author.url).toBe('https://github.com/capyBearista');
    }
  });

  test('publishes Principal with its identity, prompt, and prior-attempt boundary', async () => {
    const bundle = await readJson('packages/v3/mhenke/principal/1.0.0/package.json');
    const manifest = bundle.manifest as {
      id: string;
      displayName: string;
      agentName: string;
      prompt: string;
      routing: { delegateWhen: string[]; avoid: string[] };
    };
    expect(manifest.id).toBe('mhenke/principal');
    expect(manifest.displayName).toBe('Principal');
    expect(manifest.agentName).toBe('principal');
    expect(manifest.prompt.startsWith('You are Principal')).toBe(true);
    expect(manifest.routing.delegateWhen).toHaveLength(3);
    expect(manifest.routing.delegateWhen[0]).toContain('unresolved');
    expect(manifest.routing.avoid).toContain(
      'A decision with no evidence of prior specialist attempts; use the ordinary specialist first.',
    );
  });

  test('contains only v3 generated artifacts and no retirements', async () => {
    expect(await filesUnder(resolve(root, 'dist/v1/artifacts'))).toEqual([]);
    expect(await filesUnder(resolve(root, 'dist/v2/artifacts'))).toEqual([]);
    expect(await filesUnder(resolve(root, 'dist/v3/artifacts'))).toEqual([
      'alvin/debugger/1.0.0.json',
      'alvin/debugger/1.0.0.webp',
      'alvin/documenter/1.0.0.json',
      'alvin/documenter/1.0.0.webp',
      'alvin/fast-generic/1.0.0.json',
      'alvin/fast-generic/1.0.0.webp',
      'alvin/janitor/1.0.1.json',
      'alvin/janitor/1.0.1.webp',
      'alvin/paladin/1.0.1.json',
      'alvin/paladin/1.0.1.webp',
      'alvin/validator/1.0.0.json',
      'alvin/validator/1.0.1.json',
      'alvin/validator/1.0.1.webp',
      'bacondroid/mesugaki/1.0.0.json',
      'bacondroid/mesugaki/1.0.0.webp',
      'bacondroid/mesugaki/1.0.1.json',
      'bacondroid/mesugaki/1.0.1.webp',
      'bacondroid/mesugaki/1.0.2.json',
      'bacondroid/mesugaki/1.0.2.webp',
      'capybearista/arbiter/1.0.0.json',
      'capybearista/arbiter/1.0.0.webp',
      'capybearista/arbiter/1.1.0.json',
      'capybearista/arbiter/1.1.0.webp',
      'capybearista/chronicler/1.0.0.json',
      'capybearista/chronicler/1.0.0.webp',
      'capybearista/chronicler/1.1.0.json',
      'capybearista/chronicler/1.1.0.webp',
      'capybearista/hunter/1.0.0.json',
      'capybearista/hunter/1.0.0.webp',
      'capybearista/hunter/1.1.0.json',
      'capybearista/hunter/1.1.0.webp',
      'capybearista/proctor/1.0.0.json',
      'capybearista/proctor/1.0.0.webp',
      'capybearista/proctor/1.1.0.json',
      'capybearista/proctor/1.1.0.webp',
      'hyperpostulate/loremaster/1.0.0.json',
      'hyperpostulate/loremaster/1.0.0.webp',
      'mhenke/principal/1.0.0.json',
      'mhenke/principal/1.0.0.webp',
      'mhenke/skeptic/1.0.0.json',
      'mhenke/skeptic/1.0.0.webp',
    ]);

    const v1Index = await readJson('dist/v1/index.json');
    const v2Index = await readJson('dist/v2/index.json');
    const v3Index = await readJson('dist/v3/index.json');
    expect(v1Index.entries).toEqual([]);
    expect(v2Index.entries).toEqual([]);
    expect(v2Index.retirements).toEqual([]);
    expect(v3Index.entries).toHaveLength(21);
    expect(v3Index.retirements).toEqual([]);
    expect(
      (v3Index.entries as Array<{ id: string }>).map((entry) => entry.id),
    ).toEqual([
      'alvin/debugger',
      'alvin/documenter',
      'alvin/fast-generic',
      'alvin/janitor',
      'alvin/paladin',
      'alvin/validator',
      'alvin/validator',
      'bacondroid/mesugaki',
      'bacondroid/mesugaki',
      'bacondroid/mesugaki',
      'capybearista/arbiter',
      'capybearista/arbiter',
      'capybearista/chronicler',
      'capybearista/chronicler',
      'capybearista/hunter',
      'capybearista/hunter',
      'capybearista/proctor',
      'capybearista/proctor',
      'hyperpostulate/loremaster',
      'mhenke/principal',
      'mhenke/skeptic',
    ]);
  });

  test('contains exactly the published catalog entries in every output', async () => {
    const expected = [
      { id: 'alvin/debugger', state: 'active' },
      { id: 'alvin/documenter', state: 'active' },
      { id: 'alvin/fast-generic', state: 'active' },
      { id: 'alvin/janitor', state: 'active' },
      { id: 'alvin/paladin', state: 'active' },
      { id: 'alvin/validator', state: 'active' },
      { id: 'bacondroid/mesugaki', state: 'active' },
      { id: 'capybearista/arbiter', state: 'active' },
      { id: 'capybearista/chronicler', state: 'active' },
      { id: 'capybearista/hunter', state: 'active' },
      { id: 'capybearista/proctor', state: 'active' },
      { id: 'hyperpostulate/loremaster', state: 'active' },
      { id: 'mhenke/principal', state: 'active' },
      { id: 'mhenke/skeptic', state: 'active' },
    ];
    for (const path of ['catalog.json', 'dist/v2/catalog.json', 'dist/v3/catalog.json']) {
      expect((await readJson(path)).agents).toEqual(expected);
    }
  });
});
