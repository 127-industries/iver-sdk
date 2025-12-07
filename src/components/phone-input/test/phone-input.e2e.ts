import { newE2EPage } from '@stencil/core/testing';

describe('phone-input', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<phone-input></phone-input>');

    const element = await page.find('phone-input');
    expect(element).toHaveClass('hydrated');
  });
});
