import { newE2EPage } from '@stencil/core/testing';

describe('address-form', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<address-form></address-form>');

    const element = await page.find('address-form');
    expect(element).toHaveClass('hydrated');
  });
});
