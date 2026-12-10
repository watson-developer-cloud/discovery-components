declare const _default: {
    title: string;
    decorators: any[];
};
export default _default;
export declare const Default: {
    render: () => JSX.Element;
    name: string;
};
export declare const ParseError: {
    render: () => JSX.Element;
    name: string;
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
export declare const SanitizedHtml: {
    render: () => JSX.Element;
    name: string;
};
