import React, { CSSProperties } from 'react';

export interface SkeletonTextProps {
    /** Number of text lines to render. */
    lines?: number;
    /** Height of each text line. */
    lineHeight?: string | number;
    /** Width of the text block. */
    width?: string | number;
    /** Enable shimmer animation. */
    shimmer?: boolean;
    /** Additional CSS class. */
    className?: string;
    /** Additional inline styles. */
    style?: CSSProperties;
    /** Base skeleton color override. */
    baseColor?: string;
    /** Shimmer highlight color override. */
    shimmerColor?: string;
}

/**
 * Multi-line text skeleton placeholder. The last line renders at 75% width
 * for a natural look.
 */
export const SkeletonText: React.FC<SkeletonTextProps> = ({
    lines = 1,
    lineHeight = '0.875rem',
    width = '100%',
    shimmer = true,
    className = '',
    style,
    baseColor,
    shimmerColor,
}) => {
    const lineCount = Math.max(1, lines);

    const customStyle = {
        width,
        ...(baseColor ? { '--skeleton-base-color': baseColor } : {}),
        ...(shimmerColor ? { '--skeleton-shimmer-color': shimmerColor } : {}),
        ...style,
    } as React.CSSProperties;

    return (
        <span
            className={`rs-skeleton-text-wrapper ${className}`}
            style={customStyle}
            aria-hidden="true"
        >
            {Array.from({ length: lineCount }, (_, i) => (
                <span
                    key={i}
                    className={`rs-skeleton-text-line ${shimmer ? 'rs-shimmer' : ''}`}
                    style={{
                        height: lineHeight,
                        width: i === lineCount - 1 && lineCount > 1 ? '75%' : '100%',
                    }}
                />
            ))}
        </span>
    );
};

SkeletonText.displayName = 'SkeletonText';

export default SkeletonText;
