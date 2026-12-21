// Copyright (c) 2026 OAIX Collab contributors
// SPDX-License-Identifier: MIT
import React, {useState} from 'react';

export interface CopyButtonProps {
  /** The text to put on the clipboard. */
  text: string;
  /** What the button says before it is pressed. */
  label?: string;
}

/** A button that copies text and says whether it worked. */
export function CopyButton({text, label = 'Copy'}: CopyButtonProps) {
  const [status, setStatus] = useState('');
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('Copied');
    } catch {
      setStatus('Could not copy. Select the text and copy it by hand');
    }
  }
  return (
    <span className="oaix-copy">
      <button type="button" onClick={copy}>
        {label}
      </button>
      <span role="status" aria-live="polite">
        {status}
      </span>
    </span>
  );
}
