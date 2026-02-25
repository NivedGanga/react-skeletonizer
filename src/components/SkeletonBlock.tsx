import React, { CSSProperties } from 'react';

export interface SkeletonBlockProps {
    /** Width of the skeleton block. */
    width?: string | number;
    /** Height of the skeleton block. */
    height?: string | number;
    /** Border radius override. */
    borderRadius?: string | number;
    /** Enable shimmer animation. */
    shimmer?: boolean;
    /** Additional CSS class. */
    className?: string;
    /** Base skeleton color override. */
    baseColor?: string;
    /** Shimmer highlight color override. */
    shimmerColor?: string;
}

/**
 * A rectangular skeleton placeholder. Used for images, buttons, avatars, etc.
 */
export const SkeletonBlock: React.FC<SkeletonBlockProps> = ({
    width = '100%',
    height = '1rem',
    borderRadius,
    shimmer = true,
    className = '',
    style,
    baseColor,
    shimmerColor,
}) => {
    const classes = [
        'rs-skeleton',
        'rs-skeleton-block',
        shimmer ? 'rs-shimmer' : '',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    const customStyle = {
        width,
        height,
        ...(borderRadius !== undefined ? { borderRadius } : {}),
        ...(baseColor ? { '--skeleton-base-color': baseColor } : {}),
        ...(shimmerColor ? { '--skeleton-shimmer-color': shimmerColor } : {}),
        ...style,
    } as React.CSSProperties;

    return (
        <div
            className={classes}
            style={customStyle}
            aria-hidden="true"
        />
    );
};

SkeletonBlock.displayName = 'SkeletonBlock';

export default SkeletonBlock;
