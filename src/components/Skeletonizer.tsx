import React, {
    ReactNode,
    ReactElement,
    CSSProperties,
    Children,
    cloneElement,
    isValidElement,
    useMemo,
} from 'react';
import { SkeletonBlock } from './SkeletonBlock';
import { SkeletonText } from './SkeletonText';
import {
    isTextNode,
    isImageElement,
    isInteractiveElement,
    isHeadingElement,
    isTextContentElement,
    isCodeElement,
    shouldIgnore,
    getInlineSize,
    estimateTextLines,
    getHeadingScale,
} from '../utils/elementParser';

export interface SkeletonizerProps {
    /** When true, children are replaced with skeleton placeholders. */
    loading: boolean;
    /** The component tree to skeletonize. */
    children: ReactNode;
    /** Enable shimmer animation (default: true). */
    shimmer?: boolean;
    /** Border radius for skeleton elements in px (default: 4). */
    borderRadius?: number;
    /** Shimmer animation duration in seconds (default: 1.5). */
    duration?: number;
    /** Base skeleton color (default: #e0e0e0). */
    baseColor?: string;
    /** Shimmer highlight color (default: #f5f5f5). */
    shimmerColor?: string;
}

/**
 * Recursively traverses a React element tree and replaces visible content
 * with skeleton placeholders while preserving layout structure.
 */
function skeletonize(
    children: ReactNode,
    shimmer: boolean,
    borderRadius: number,
): ReactNode {
    return Children.map(children, (child) => {
        // ─── Text nodes → SkeletonText ──────────────────────────────────
        if (isTextNode(child)) {
            const text = String(child);
            if (text.trim() === '') return child; // whitespace only
            return (
                <SkeletonText
                    lines={estimateTextLines(text)}
                    width={text.length > 20 ? '100%' : `${text.length}ch`}
                    shimmer={shimmer}
                />
            );
        }

        // ─── Not a valid React element → pass through ───────────────────
        if (!isValidElement(child)) {
            return child;
        }

        const el = child as ReactElement<any>;

        // ─── data-skeleton-ignore → render original ─────────────────────
        if (shouldIgnore(el)) {
            return el;
        }

        const props = el.props as Record<string, unknown>;
        const size = getInlineSize(props);

        // ─── <img> → SkeletonBlock ──────────────────────────────────────
        if (isImageElement(el)) {
            return (
                <SkeletonBlock
                    width={size.width ?? '100%'}
                    height={size.height ?? 200}
                    borderRadius={borderRadius}
                    shimmer={shimmer}
                    className={props.className as string}
                    style={props.style as CSSProperties}
                />
            );
        }

        // ─── Interactive elements (button, a, input) → SkeletonBlock ────
        if (isInteractiveElement(el)) {
            return (
                <SkeletonBlock
                    width={size.width ?? '100%'}
                    height={size.height ?? '2.5rem'}
                    borderRadius={borderRadius}
                    shimmer={shimmer}
                    className={props.className as string}
                    style={props.style as CSSProperties}
                />
            );
        }

        // ─── Headings (h1-h6) → Wrap SkeletonText in original tag ───────
        if (isHeadingElement(el)) {
            const scale = getHeadingScale(el.type as string);
            return cloneElement(el, {
                ...props,
                children: (
                    <SkeletonText
                        lines={1}
                        lineHeight={`${scale}rem`}
                        width={size.width ?? '60%'}
                        shimmer={shimmer}
                    />
                ),
            } as any);
        }

        // ─── Code elements (replace entirely to avoid background colors) ──
        if (isCodeElement(el)) {
            const text = String(props.children || '');
            return (
                <SkeletonText
                    lines={1}
                    width={text.length > 20 ? '100%' : `${text.length}ch`}
                    shimmer={shimmer}
                />
            );
        }

        // ─── Text-content elements (p, span, label) → Wrap SkeletonText ─
        if (isTextContentElement(el)) {
            const textLines = estimateTextLines(props.children);
            return cloneElement(el, {
                ...props,
                children: (
                    <SkeletonText
                        lines={Math.max(1, textLines)}
                        lineHeight="0.875rem"
                        width={size.width ?? '100%'}
                        shimmer={shimmer}
                    />
                ),
            } as any);
        }

        // ─── Container elements → clone & recurse into children ─────────
        if (props.children) {
            const skeletonChildren = skeletonize(
                props.children as ReactNode,
                shimmer,
                borderRadius,
            );

            return cloneElement(el, {
                ...props,
                children: skeletonChildren,
            } as any);
        }

        // ─── Leaf elements with no children → small skeleton block ───────
        return (
            <SkeletonBlock
                width={size.width ?? '100%'}
                height={size.height ?? '1rem'}
                borderRadius={borderRadius}
                shimmer={shimmer}
            />
        );
    });
}

/**
 * `<Skeletonizer>` — wrap any component tree and it will automatically
 * generate animated skeleton placeholders when `loading` is `true`.
 *
 * @example
 * ```tsx
 * <Skeletonizer loading={isLoading}>
 *   <UserCard />
 * </Skeletonizer>
 * ```
 */
export const Skeletonizer: React.FC<SkeletonizerProps> = ({
    loading,
    children,
    shimmer = true,
    borderRadius = 4,
    duration = 1.5,
    baseColor = '#c0c0c0ff',
    shimmerColor = '#f5f5f5',
}) => {
    // Memoize the skeleton tree so it doesn't re-compute every render
    const skeleton = useMemo(
        () => (loading ? skeletonize(children, shimmer, borderRadius) : null),
        [loading, children, shimmer, borderRadius],
    );

    if (!loading) {
        return <>{children}</>;
    }

    const rootStyle: CSSProperties & Record<string, string> = {
        '--skeleton-base-color': baseColor,
        '--skeleton-shimmer-color': shimmerColor,
        '--skeleton-duration': `${duration}s`,
        '--skeleton-radius': `${borderRadius}px`,
    };

    return (
        <div className="rs-skeletonizer-root" style={rootStyle}>
            {skeleton}
        </div>
    );
};

Skeletonizer.displayName = 'Skeletonizer';

export default Skeletonizer;
