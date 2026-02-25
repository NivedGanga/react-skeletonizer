import { ReactElement, isValidElement } from 'react';

/**
 * Check if a React child is a text node (string or number).
 */
export function isTextNode(child: unknown): child is string | number {
    return typeof child === 'string' || typeof child === 'number';
}

/**
 * Check if an element is an <img> tag.
 */
export function isImageElement(el: ReactElement): boolean {
    return el.type === 'img';
}

/**
 * Check if an element is a <button>, <a>, or <input> tag.
 */
export function isInteractiveElement(el: ReactElement): boolean {
    const type = el.type;
    if (typeof type === 'string') {
        return ['button', 'a', 'input', 'select', 'textarea'].includes(type);
    }
    // Check displayName for MUI Button, etc.
    if (typeof type === 'function' || typeof type === 'object') {
        const displayName =
            (type as any).displayName || (type as any).name || '';
        if (
            typeof displayName === 'string' &&
            /button/i.test(displayName)
        ) {
            return true;
        }
    }
    return false;
}

/**
 * Check if an element is a heading (h1-h6).
 */
export function isHeadingElement(el: ReactElement): boolean {
    const type = el.type;
    return (
        typeof type === 'string' && /^h[1-6]$/.test(type)
    );
}

/**
 * Check if an element is a text-content element (p, span, label).
 */
export function isTextContentElement(el: ReactElement): boolean {
    const type = el.type;
    return (
        typeof type === 'string' && ['p', 'span', 'label'].includes(type)
    );
}

/**
 * Check if an element is a <code> tag.
 */
export function isCodeElement(el: ReactElement): boolean {
    return el.type === 'code';
}

/**
 * Check if an element should be ignored (has data-skeleton-ignore attribute).
 */
export function shouldIgnore(el: ReactElement): boolean {
    const props = el.props as Record<string, unknown>;
    return (
        props['data-skeleton-ignore'] !== undefined &&
        props['data-skeleton-ignore'] !== false
    );
}

/**
 * Extract width and height from an element's props (style or direct attributes).
 */
export function getInlineSize(
    props: Record<string, unknown>
): { width?: string | number; height?: string | number } {
    const result: { width?: string | number; height?: string | number } = {};

    // From style prop
    const style = props.style as
        | Record<string, unknown>
        | undefined;
    if (style) {
        if (style.width !== undefined) result.width = style.width as string | number;
        if (style.height !== undefined) result.height = style.height as string | number;
    }

    // From direct props (e.g. <img width={100} />)
    if (props.width !== undefined) result.width = props.width as string | number;
    if (props.height !== undefined) result.height = props.height as string | number;

    return result;
}

/**
 * Determine the number of text lines from element content. Returns a rough
 * guess based on children text length.
 */
export function estimateTextLines(children: unknown): number {
    if (typeof children === 'string') {
        // Rough heuristic: ~50 chars per line
        return Math.max(1, Math.ceil(children.length / 50));
    }
    return 1;
}

/**
 * Get the heading level scale factor for font-size based skeleton height.
 */
export function getHeadingScale(type: string): number {
    const scales: Record<string, number> = {
        h1: 2.0,
        h2: 1.75,
        h3: 1.5,
        h4: 1.25,
        h5: 1.1,
        h6: 1.0,
    };
    return scales[type] ?? 1.0;
}

/**
 * Check if a React element is a valid element to process.
 */
export function isProcessableElement(child: unknown): child is ReactElement {
    return isValidElement(child);
}
