import {expect, test} from '@playwright/test';
import {site} from '../../lib/site';

const PAGES = ['', '/encore', '/presencia', '/mynursedex', '/maruchan-university', '/stub'];

// The showcase is linked from freelance platforms that forbid contact details before a contract.
test('showcase pages carry no contact details and only link to other showcase pages', async ({request}) => {
  for (const locale of ['en', 'es']) {
    for (const path of PAGES) {
      const res = await request.get(`/${locale}/showcase${path}`);
      expect(res.status(), path).toBe(200);
      const html = await res.text();
      for (const banned of [site.email, site.whatsapp, 'wa.me', 'mailto:', 'tel:', 'github.com', 'linkedin.com', 'x.com/', '/cv/', 'John_Casildo_CV', 'data-cv-open']) {
        expect(html.includes(banned), `${locale}${path} contains ${banned}`).toBe(false);
      }
      const hrefs = [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map((m) => m[1] as string);
      expect(hrefs.length).toBeGreaterThan(1);
      for (const href of hrefs) expect(href, path).toMatch(/^(#main|\/(en|es)\/showcase(\/[a-z0-9-]+)?)$/);
      expect(html).toMatch(/<meta name="robots" content="noindex/);
    }
  }
});

test('showcase cards open the showcase version of a project', async ({page}) => {
  await page.goto('/en/showcase');
  await expect(page.getByTestId('project-card')).toHaveCount(5);
  await page.getByRole('link', {name: 'View case study: Encore'}).click();
  await expect(page).toHaveURL(/\/en\/showcase\/encore$/);
  await expect(page.getByRole('heading', {level: 1})).toHaveText('Encore');
  await expect(page.getByTestId('case-cta')).toHaveCount(0);
});
