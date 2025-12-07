import { newSpecPage } from '@stencil/core/testing';
import { PhoneInput } from '../phone-input';

describe('phone-input', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [PhoneInput],
      html: `<phone-input></phone-input>`,
    });
    expect(page.root).toEqualHtml(`
      <phone-input>
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
      </phone-input>
    `);
  });
});
