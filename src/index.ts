// ─── Components ─────────────────────────────────────────────────────────
export { Skeletonizer } from './components/Skeletonizer';
export type { SkeletonizerProps } from './components/Skeletonizer';

export { SkeletonBlock } from './components/SkeletonBlock';
export type { SkeletonBlockProps } from './components/SkeletonBlock';

export { SkeletonText } from './components/SkeletonText';
export type { SkeletonTextProps } from './components/SkeletonText';

// ─── Hooks ──────────────────────────────────────────────────────────────
export { useSkeletonizer } from './hooks/useSkeletonizer.js';
export type { UseSkeletonizerOptions } from './hooks/useSkeletonizer.js';

// ─── Utilities ──────────────────────────────────────────────────────────
export {
    isTextNode,
    isImageElement,
    isInteractiveElement,
    isHeadingElement,
    isTextContentElement,
    shouldIgnore,
    getInlineSize,
    estimateTextLines,
    getHeadingScale,
} from './utils/elementParser';
