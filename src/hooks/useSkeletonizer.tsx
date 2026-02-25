import React, { ReactNode, useMemo, Children, isValidElement, cloneElement, ReactElement } from 'react';
import {
    isTextNode,
    isImageElement,
    isInteractiveElement,
    isHeadingElement,
    isTextContentElement,
    shouldIgnore,
    getInlineSize,
    estimateTextLines,
    getHeadingScale,
} from '../utils/elementParser';
import { SkeletonBlock } from '../components/SkeletonBlock';
import { SkeletonText } from '../components/SkeletonText';

export interface UseSkeletonizerOptions {
    /** Enable shimmer animation. */
    shimmer?: boolean;
    /** Border radius for skeleton elements in px. */
    borderRadius?: number;
    /** Base skeleton color override. */
    baseColor?: string;
    /** Shimmer highlight color override. */
    shimmerColor?: string;
}

/**
 * Imperative hook API for skeletonizing specific React subtrees.
 *
 * @example
 * ```tsx
 * const { skeletonize } = useSkeletonizer(isLoading, { shimmer: true });
 * return <div>{skeletonize(<UserCard />)}</div>;
 * ```
 */
export function useSkeletonizer(
    loading: boolean,
    options: UseSkeletonizerOptions = {},
) {
    const { shimmer = true, borderRadius = 4, baseColor, shimmerColor } = options;

    const skeletonize = useMemo(() => {
        if (!loading) {
            return (node: ReactNode): ReactNode => node;
        }

        const transform = (children: ReactNode): ReactNode => {
            return Children.map(children, (child) => {
                if (isTextNode(child)) {
                    const text = String(child);
                    if (text.trim() === '') return child;
                    return (
                        <SkeletonText
                            lines={estimateTextLines(text)}
                            shimmer={shimmer}
                            baseColor={baseColor}
                            shimmerColor={shimmerColor}
                        />
                    );
                }

                if (!isValidElement(child)) return child;

                const el = child as ReactElement<any>;
                if (shouldIgnore(el)) return el;

                const props = el.props as Record<string, unknown>;
                const size = getInlineSize(props);

                if (isImageElement(el)) {
                    return (
                        <SkeletonBlock
                            width={size.width ?? '100%'}
                            height={size.height ?? 200}
                            borderRadius={borderRadius}
                            shimmer={shimmer}
                            className={props.className as string}
                            style={props.style as React.CSSProperties}
                            baseColor={baseColor}
                            shimmerColor={shimmerColor}
                        />
                    );
                }

                if (isInteractiveElement(el)) {
                    return (
                        <SkeletonBlock
                            width={size.width ?? '100%'}
                            height={size.height ?? '2.5rem'}
                            borderRadius={borderRadius}
                            shimmer={shimmer}
                            className={props.className as string}
                            style={props.style as React.CSSProperties}
                            baseColor={baseColor}
                            shimmerColor={shimmerColor}
                        />
                    );
                }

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
                                baseColor={baseColor}
                                shimmerColor={shimmerColor}
                            />
                        ),
                    } as any);
                }

                if (isTextContentElement(el)) {
                    return cloneElement(el, {
                        ...props,
                        children: (
                            <SkeletonText
                                lines={Math.max(1, estimateTextLines(props.children))}
                                lineHeight="0.875rem"
                                width={size.width ?? '100%'}
                                shimmer={shimmer}
                                baseColor={baseColor}
                                shimmerColor={shimmerColor}
                            />
                        ),
                    } as any);
                }

                if (props.children) {
                    return cloneElement(el, {
                        ...props,
                        children: transform(props.children as ReactNode),
                    } as any);
                }

                return (
                    <SkeletonBlock
                        width={size.width ?? '100%'}
                        height={size.height ?? '1rem'}
                        borderRadius={borderRadius}
                        shimmer={shimmer}
                        baseColor={baseColor}
                        shimmerColor={shimmerColor}
                    />
                );
            });
        };

        return (node: ReactNode): ReactNode => transform(node);
    }, [loading, shimmer, borderRadius, baseColor, shimmerColor]);

    return { skeletonize } as const;
}

export default useSkeletonizer;
