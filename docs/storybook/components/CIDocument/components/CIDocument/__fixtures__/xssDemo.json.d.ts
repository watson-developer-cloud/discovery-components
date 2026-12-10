declare const _default: {
  "id": "xss-demo-document",
  "document_id": "xss-demo-document",
  "metadata": {
    "source": { "type": "upload" }
  },
  "extracted_metadata": {
    "filename": "VULN-12995-demo.pdf",
    "file_type": "pdf",
    "title": "VULN-12995 sanitization demo"
  },
  "enriched_html": [
    {
      "contract": {
        "elements": [],
        "parties": [],
        "contract_currencies": [],
        "effective_dates": [],
        "termination_dates": [],
        "contract_amounts": [],
        "contract_terms": [],
        "table": [],
        "document": {},
        "document_structure": {},
        "model_id": "contracts",
        "model_version": "1.0.0"
      }
    }
  ],
  "html": "<html><head><title>VULN-12995 sanitization demo</title><style>.demo{font-family:sans-serif}</style></head><body><p class=\"demo\">VULN-12995 demo. Untrusted document HTML, rendered by the CI tab. Nothing below this line should change the page. Expected: plain text only.</p><p class=\"demo\" style=\"position:fixed;top:0;left:0;width:100vw;padding:16px;background:#da1e28;color:#fff;z-index:99999;font-size:20px\">[1] style attribute: this red banner overlays the whole viewer. Content injection / UI redress / phishing.</p><p class=\"demo\" style=\"background:url(https://attacker.invalid/beacon-from-style.gif)\">[2] style attribute: CSS url() beacon. The viewer's browser requests an attacker host (see Network tab).</p><p class=\"demo\"><img src=\"https://attacker.invalid/beacon-from-img.gif\" alt=\"beacon\">[3] external img: the viewer's browser requests an attacker host (see Network tab).</p><p class=\"demo\"><img src=\"x\" alt=\"\" onerror=\"document.body.setAttribute('data-vuln-12995','event-handler-executed');var b=document.createElement('div');b.textContent='[4] onerror handler executed: JavaScript ran in the app origin';b.style.cssText='position:fixed;bottom:0;left:0;right:0;padding:16px;background:#a56eff;color:#fff;z-index:99999;font:20px sans-serif';document.body.appendChild(b);\">[4] event-handler attribute: script runs in the app origin.</p><p class=\"demo\"><img src=\"x\" alt=\"\" usemap=\"#vuln\"><map name=\"vuln\"><area shape=\"rect\" coords=\"0,0,1000,1000\" href=\"https://attacker.invalid/phish\"></map>[5] image map: click-through link that bypasses the &lt;a&gt; ban.</p><p class=\"demo\" id=\"clobber\" name=\"clobber\">[6] id / name attributes: DOM clobbering.</p></body></html>"
}
;

export default _default;
