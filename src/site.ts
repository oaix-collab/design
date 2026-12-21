// Copyright (c) 2026 OAIX Collab contributors
// SPDX-License-Identifier: MIT

/** Where the Storybook is published. Every public URL is built from this. */
export const SITE_URL = 'https://oaix-collab.github.io/design';

/**
 * The image folder. A file under a version is never changed or removed once
 * it is published: READMEs across the organization load it by URL. A new
 * design gets a new folder.
 */
export const ASSET_VERSION = 'v1';

/** The path of a versioned image inside the site, such as `v1/oaix-logo-ink.svg`. */
export const assetPath = (file: string) => `${ASSET_VERSION}/${file}`;

/** The public URL of a path inside the site. */
export const siteUrl = (path: string) => `${SITE_URL}/${path}`;

/** The public URL of a versioned image. */
export const assetUrl = (file: string) => siteUrl(assetPath(file));

/** The README template's path inside the site. It is revised in place. */
export const README_TEMPLATE = 'templates/README.md';
