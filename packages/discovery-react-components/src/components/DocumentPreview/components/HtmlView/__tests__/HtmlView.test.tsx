import { render, screen } from '@testing-library/react';
import { QueryResult } from 'ibm-watson/discovery/v2';
import HtmlView from '../HtmlView';

const GIF = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

const MALICIOUS_HTML = `
<html><body>
  <div data-testid="overlay" style="position:fixed;top:0;left:0;width:100vw;height:100vh">overlay</div>
  <div data-testid="beacon" style="background:url(https://attacker.example.com/b)">beacon</div>
  <img data-testid="inline-img" src="${GIF}" usemap="#m" />
  <img data-testid="external-img" src="https://attacker.example.com/x.gif" srcset="https://attacker.example.com/y.gif 2x" />
  <map name="m"><area shape="rect" coords="0,0,1,1" href="https://attacker.example.com" /></map>
  <p id="clobber" data-testid="with-id" name="clobber">content</p>
</body></html>`;

describe('HtmlView', () => {
  it('sanitizes malicious document HTML (VULN-12995)', async () => {
    const { container } = render(
      <HtmlView document={{ document_id: '1', html: MALICIOUS_HTML } as unknown as QueryResult} />
    );
    expect(await screen.findByTestId('overlay')).toBeVisible();

    // removes inline styles
    expect(container.querySelector('[style]')).toBeNull();

    // removes image maps and area elements
    expect(container.querySelector('map, area, [usemap]')).toBeNull();

    // keeps inline data images and removes external image sources
    expect(screen.getByTestId('inline-img')).toHaveAttribute('src', GIF);
    const external = screen.getByTestId('external-img');
    expect(external).not.toHaveAttribute('src');
    expect(external).not.toHaveAttribute('srcset');

    // removes id and name attributes
    const withId = screen.getByTestId('with-id');
    expect(withId).not.toHaveAttribute('id');
    expect(withId).not.toHaveAttribute('name');
  });
});
