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
 * VULN-12995 regression guard: document HTML containing a `style` attribute overlay,
 * external requests, an inline event handler and an image map — all of which are
 * blocked by the sanitizer introduced in this fix.
 *
 * **Expected behaviour (sanitizer active):** only plain paragraphs of text are
 * visible. Specifically:
 *  - [1] no red banner overlaying the top of the viewer
 *  - [2] and [3] no outbound requests to `attacker.invalid` in the Network tab
 *  - [4] no purple bar at the bottom; no `data-vuln-12995` attribute on `<body>`
 *  - [5] no image map / click-through link to `attacker.invalid/phish`
 *  - [6] no `id="clobber"` or `name="clobber"` in the DOM
 */
export const SanitizedHtml = {
  render: () => (
    <div style={{ overflow: 'hidden' }}>
      <style>{STYLE}</style>
      <div className="story">
        <CIDocument document={xssDemo as unknown as QueryResult} />
      </div>
    </div>
  ),

  name: 'sanitized html (VULN-12995 regression guard)'
};
