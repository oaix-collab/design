// Copyright (c) 2026 OAIX Collab contributors
// SPDX-License-Identifier: MIT
import React from 'react';
import tokens from '../public/tokens.json';

export interface PaletteProps {
  /** Which colour mode's values to show. */
  mode: 'light' | 'dark';
}

/** Every colour token, with its name, its role and its value. Never colour alone. */
export function Palette({mode}: PaletteProps) {
  return (
    <table className="oaix-palette">
      <caption>OAIX colour tokens, {mode} mode</caption>
      <thead>
        <tr>
          <th scope="col">Colour</th>
          <th scope="col">Token</th>
          <th scope="col">Value</th>
          <th scope="col">Role</th>
        </tr>
      </thead>
      <tbody>
        {tokens.colors.map((color) => (
          <tr key={color.name}>
            <td>
              <span className="oaix-palette__chip" style={{background: color[mode]}} aria-hidden="true" />
            </td>
            <th scope="row">
              <code>{color.name}</code>
            </th>
            <td>
              <code>{color[mode]}</code>
            </td>
            <td>{color.role}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
