import { screen, act, render } from '@testing-library/react';
import 'utils/test/createRange.mock';
import Section from '../Section';
import sectionData from '../__fixtures__/sectionData';
import xssDemo from '../../CIDocument/__fixtures__/xssDemo.json';
import { processDoc } from 'utils/document';
import { defineDOMRect, removeDOMRect } from 'setupTestsUtil';

describe('<Section />', () => {
  beforeEach(() => {
    defineDOMRect();
  });
  afterEach(() => {
    removeDOMRect();
  });
  it('renders section HTML', async () => {
    const data = {
      html: '<p class="foobar">Here I am!</p>',
      location: {
        begin: 123,
        end: 456
      }
    };

    act(() => {
      render(<Section section={data} />);
    });

    await screen.findByText('Here I am!');
  });

  it('sanitizes untrusted document HTML (VULN-12995)', async () => {
    const doc = await processDoc(xssDemo as any, { sections: true });
    const { container } = render(
      <>
        {doc.sections!.map((section, i) => (
          <Section key={i} section={section} />
        ))}
      </>
    );

    // keeps text content and offsets used for highlighting
    expect(await screen.findByText(/VULN-12995 demo/)).toBeVisible();
    expect(container.querySelector('[data-child-begin][data-child-end]')).not.toBeNull();

    // removes inline styles
    expect(container.querySelector('.content [style]')).toBeNull();

    // removes event handlers
    expect(container.querySelector('.content [onerror]')).toBeNull();

    // removes external image sources
    expect(container.querySelector('.content img[src]')).toBeNull();

    // removes image maps and area elements
    expect(container.querySelector('.content map, .content area, .content [usemap]')).toBeNull();

    // removes id and name attributes
    expect(container.querySelector('.content [id], .content [name]')).toBeNull();
  });

  it('renders enrichment fields', async () => {
    const { findAllByTestId } = render(<Section section={sectionData[0]} />);

    const fields = await findAllByTestId('field-rect');
    expect(fields.length).toEqual(6);
  });
});
