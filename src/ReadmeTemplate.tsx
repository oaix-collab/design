// Copyright (c) 2026 OAIX Collab contributors
// SPDX-License-Identifier: MIT
import React, {useEffect, useState} from 'react';
import {README_TEMPLATE, siteUrl} from './site';
import {CopyButton} from './CopyButton';

export interface ReadmeTemplateProps {
  /** The project's name. It replaces PROJECT-NAME in the template. */
  projectName?: string;
  /** The copyright year. It replaces YEAR in the template. */
  year?: number;
}

/** The template with the project's name and the year filled in. */
export function fillTemplate(template: string, projectName: string, year: number) {
  return template.replaceAll('PROJECT-NAME', projectName).replaceAll('YEAR', String(year));
}

/**
 * The README every OAIX Collab project starts from. Its images load from this
 * site by URL, so a project copies one file and nothing else.
 */
export function ReadmeTemplate({projectName = 'PROJECT-NAME', year = new Date().getFullYear()}: ReadmeTemplateProps) {
  const [template, setTemplate] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch(README_TEMPLATE)
      .then((response) => (response.ok ? response.text() : Promise.reject(new Error(String(response.status)))))
      .then(setTemplate, () => setFailed(true));
  }, []);

  const url = siteUrl(README_TEMPLATE);
  if (failed) {
    return (
      <p role="alert">
        The template did not load. Open <a href={url}>{url}</a>.
      </p>
    );
  }
  if (template === null) return <p>Loading the template.</p>;

  const filled = fillTemplate(template, projectName, year);
  return (
    <section className="oaix-readme">
      <p>
        <CopyButton text={filled} label="Copy README.md" /> <a href={README_TEMPLATE}>Open the file</a>
      </p>
      <p>
        From a terminal, in the project: <code>curl -fsSL {url} -o README.md</code>{' '}
        <CopyButton text={`curl -fsSL ${url} -o README.md`} label="Copy command" />
      </p>
      <pre tabIndex={0} aria-label="README template">
        <code>{filled}</code>
      </pre>
    </section>
  );
}
