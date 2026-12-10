/**
 * Shared DOMPurify rules for rendering untrusted document HTML (VULN-12995).
 */
import DOMPurify from 'dompurify';
export declare const SAFE_IMG_SRC: RegExp;
export declare const GENERATED_ID: RegExp;
export declare const FORBID_TAGS: string[];
export declare const FORBID_ATTR: string[];
/**
 * DOMPurify `afterSanitizeAttributes` hook: drops external image sources,
 * non-generated `id`s and all `name`s.
 */
export declare function restrictAttributes(node: Element): void;
/**
 * Creates a dedicated DOMPurify instance with `restrictAttributes` registered as an
 * `afterSanitizeAttributes` hook, plus any caller-supplied extra hook.
 *
 * Using a dedicated instance (rather than the global one) means hooks registered here
 * do not interfere with hooks registered elsewhere, and there is no need to call
 * `removeHook` on cleanup — the instance is self-contained.
 *
 * @param extraHook  Optional additional `afterSanitizeAttributes` callback, called
 *                   after `restrictAttributes` on every node.
 */
export declare function createPurifier(extraHook?: (node: Element) => void): ReturnType<typeof DOMPurify>;
