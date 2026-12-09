import { QueryResult } from 'ibm-watson/discovery/v2';
import { withKnobs, radios } from '@storybook/addon-knobs';
import CIDocument from '../CIDocument';
import contract from '../__fixtures__/contract.json';
import invoice from '../__fixtures__/invoice-index_op.json';
import po from '../__fixtures__/po-index_op.json';
import xssDemo from '../__fixtures__/xssDemo.json';

const label = 'Document';

const options = {
  Contract: 'contracts',
  Invoice: 'invoices',
  'Purchase Order': 'purchase_orders'
};

const docs: Record<string, Partial<QueryResult>> = {
  contracts: contract,
  invoices: invoice,
  purchase_orders: po
};
const defaultValue = 'contracts';
const groupId = 'GROUP-DOCUMENTS';

const STYLE = `
#root {
  overflow: hidden;
}

.story {
  height: 100vh;
}`;

export default {
  title: 'CIDocument',
  decorators: [withKnobs]
};

export const Default = {
  render: () => {
    const modelId = radios(label, options, defaultValue, groupId);
    return (
      <div style={{ overflow: 'hidden' }}>
        <style>{STYLE}</style>
        <div className="story">{<CIDocument document={docs[modelId] as QueryResult} />}</div>
      </div>
    );
  },

  name: 'default'
};

export const ParseError = {
  render: () => {
    const badDoc = {
      document_id: 'document_id',
      result_metadata: {
        collection_id: 'collection_id'
      },
      extracted_metadata: {
        publicationdate: '2018-10-24',
        sha1: '754836ffd690207d39b9f8db08b8099e787c61fa',
        filename: 'Art Effects Koya Creative Base TSA 2008.pdf',
        file_type: 'pdf',
        title: 'Microsoft Word - Art Effects Koya Creative Base TSA 2008.doc'
      }
    };

    return (
      <div style={{ overflow: 'hidden' }}>
        <style>{STYLE}</style>
        <div className="story">{<CIDocument document={badDoc} />}</div>
      </div>
    );
  },

  name: 'parse error'
};

/**
 * VULN-12995: document HTML containing a `style` attribute overlay, external
 * requests, an inline event handler and an image map.
 *
 * Open the browser Network tab while viewing this story.
 *
 * If the issue is NOT fixed (HTML rendered by `Section` is unsanitized), the user will see:
 *  - [1] a red banner covering the top of the viewer ("style attribute: this red banner overlays...")
 *  - [2] and [3] failed (DNS error) requests to `attacker.invalid` in the Network tab:
 *        `beacon-from-style.gif` and `beacon-from-img.gif`
 *  - [4] a purple bar at the bottom of the viewer ("onerror handler executed: JavaScript ran in
 *        the app origin"), and `data-vuln-12995="event-handler-executed"` on `<body>`
 *  - [5] a broken image whose whole area is a link to `https://attacker.invalid/phish`
 *  - [6] an element with `id="clobber"` and `name="clobber"` in the DOM
 *
 * If the issue IS fixed, the user will see only plain paragraphs of text: no banner, no purple bar,
 * no requests to `attacker.invalid`, and none of the attributes/elements above in the DOM.
 */
export const UnsanitizedHtml = {
  render: () => (
    <div style={{ overflow: 'hidden' }}>
      <style>{STYLE}</style>
      <div className="story">
        <CIDocument document={xssDemo as unknown as QueryResult} />
      </div>
    </div>
  ),

  name: 'unsanitized html (VULN-12995)'
};
