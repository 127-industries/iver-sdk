import { newSpecPage } from '@stencil/core/testing';
import { SelfieCapture } from '../selfie-capture';

describe('selfie-capture', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [SelfieCapture],
      html: `<selfie-capture></selfie-capture>`,
    });
    expect(page.root).toEqualHtml(`
      <selfie-capture>
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
      </selfie-capture>
    `);
  });
});
