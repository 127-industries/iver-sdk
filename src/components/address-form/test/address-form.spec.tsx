import { newSpecPage } from '@stencil/core/testing';
import { AddressForm } from '../address-form';

describe('address-form', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [AddressForm],
      html: `<address-form></address-form>`,
    });
    expect(page.root).toEqualHtml(`
      <address-form>
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
      </address-form>
    `);
  });
});
