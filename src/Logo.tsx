// Copyright (c) 2026 OAIX Collab contributors
// SPDX-License-Identifier: MIT
import React from 'react';
import {assetPath, assetUrl} from './site';
import {CopyButton} from './CopyButton';

export interface LogoProps {
  /** `ink` is for light backgrounds, `white` for dark ones. */
  variant: 'ink' | 'white';
  /** Width in pixels. A README uses 140. */
  width?: number;
}

const FILES = {ink: 'oaix-logo-ink.svg', white: 'oaix-logo-white.svg'} as const;

/**
 * The OAIX wordmark on the background it is made for, with the URL a README or
 * a page loads it from.
 */
export function Logo({variant, width = 140}: LogoProps) {
  const file = FILES[variant];
  const url = assetUrl(file);
  return (
    <figure className={`oaix-logo oaix-logo--${variant}`}>
      <div className="oaix-logo__stage">
        <img src={assetPath(file)} alt="OAIX logo" width={width} />
      </div>
      <figcaption>
        <strong>{variant === 'ink' ? 'Ink, for light backgrounds' : 'White, for dark backgrounds'}</strong>
        <code>{url}</code>
        <CopyButton text={url} label="Copy URL" />
      </figcaption>
    </figure>
  );
}
