import { newE2EPage } from '@stencil/core/testing';

describe('selfie-capture', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<selfie-capture></selfie-capture>');

    const element = await page.find('selfie-capture');
    expect(element).toHaveClass('hydrated');
  });
});
