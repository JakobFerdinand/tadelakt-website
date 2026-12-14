// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import UeberMich from '../pages/ueber-mich';

afterEach(cleanup);

test('ueber-mich page maps both printed sheets in reading order', () => {
  const { container } = render(<UeberMich />);
  expect(container.querySelector('header, nav, footer')).toBeNull();
  const sheets = screen.getAllByRole('region');
  expect(sheets).toHaveLength(2);

  const first = within(sheets[0]);
  expect(
    first.getByRole('heading', {
      level: 1,
      name: 'Atelier Manfred Wegenschimmel',
    }),
  ).toBeDefined();
  expect(
    first.getByRole('heading', {
      name: 'Zwischen Wandlung und tätiger Hoffnung',
    }),
  ).toBeDefined();
  expect(
    first.getByRole('heading', {
      name: 'Über Atelier Manfred Wegenschimmel',
    }),
  ).toBeDefined();
  expect(first.getByRole('heading', { name: 'Materialethik' })).toBeDefined();
  expect(
    screen.getByRole('heading', { name: 'Cooperation Partners' }),
  ).toBeDefined();
  expect(sheets[0].textContent).toContain(
    'Wandlung ist das Wesen der Materie.',
  );
  expect(sheets[0].textContent).toContain('Panta rhei');
  expect(sheets[0].textContent).not.toContain('KIRCHENPLATZ 5');
  expect(screen.getByText('KIRCHENPLATZ 5, 4943 GEINBERG')).toBeDefined();
  expect(
    screen.getByRole('link', { name: '0043 676 6258629' }).getAttribute('href'),
  ).toBe('tel:+436766258629');
  expect(
    screen
      .getByRole('link', { name: 'M.WEGENSCHIMMEL@GMAIL.COM' })
      .getAttribute('href'),
  ).toBe('mailto:m.wegenschimmel@gmail.com');
  // The contact block appears exactly once, at the very end of the page.
  expect(
    screen.getByText('KIRCHENPLATZ 5, 4943 GEINBERG').parentElement,
  ).not.toBe(sheets[0]);
  expect(screen.queryByText('Jakob Wegenschimmel')).toBeNull();

  const second = within(sheets[1]);
  const workTitles = second
    .getAllByRole('heading', { level: 2 })
    .map((heading) => heading.textContent);
  expect(workTitles).toEqual([
    expect.stringContaining('Die Große Göttin'),
    expect.stringContaining('I Ging – das Buch der Wandlungen'),
    expect.stringContaining('Das Labyrinth'),
    expect.stringContaining('Empört euch – Indignez-vous'),
  ]);
  expect(sheets[1].textContent).toContain('„Die Weiße Göttin“');
  expect(sheets[1].textContent).toContain('„EMPÖRT EUCH!“');
});

test('ueber-mich page embeds all fourteen photographs', () => {
  render(<UeberMich />);
  const images = screen.getAllByRole('img');
  expect(images).toHaveLength(14);
  for (const image of images) {
    const src = image.getAttribute('src');
    expect(src).toMatch(/^\/ueber-mich\/.+\.webp$/);
    expect(image.getAttribute('alt')).toBeTruthy();
    expect(image.getAttribute('width')).toBe(image.getAttribute('width'));
  }
  const sources = images.map((image) => image.getAttribute('src'));
  expect(sources).toContain('/ueber-mich/atelier-portrait.webp');
  expect(sources).toContain('/ueber-mich/grosse-goettin-1.webp');
  expect(sources).toContain('/ueber-mich/grosse-goettin-2.webp');
  expect(sources).toContain('/ueber-mich/i-ging-1.webp');
  expect(sources).toContain('/ueber-mich/i-ging-2.webp');
  expect(sources).toContain('/ueber-mich/labyrinth-1.webp');
  expect(sources).toContain('/ueber-mich/labyrinth-2.webp');
  expect(sources.filter((src) => src?.includes('empoert-euch-'))).toHaveLength(
    4,
  );
  expect(sources.filter((src) => src?.includes('materialethik-'))).toHaveLength(
    3,
  );
});
