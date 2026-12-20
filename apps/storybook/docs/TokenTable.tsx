import tokensFile from '@valcriss/backoffice-ds-tokens/tokens.json';

interface TokenEntry {
  path: string;
  cssVar: string;
  type: string | null;
  tier: string;
  consumable: boolean;
  value: Record<string, string | number>;
}

const tokens = (tokensFile as unknown as { tokens: TokenEntry[] }).tokens;

const cell = { padding: '6px 10px', borderBottom: '1px solid var(--ds-color-border-default)', textAlign: 'left' } as const;

/** Lists consumable tokens of a path prefix. Colors show a live swatch that follows the active theme. */
export function TokenTable({ prefix }: { prefix: string }) {
  const rows = tokens.filter((t) => t.consumable && t.path.startsWith(prefix));
  return (
    <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: 13 }}>
      <thead>
        <tr>
          <th style={cell}>Token</th>
          <th style={cell}>CSS variable</th>
          <th style={cell}>Value</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((t) => (
          <tr key={t.path}>
            <td style={cell}>{t.path}</td>
            <td style={cell}>
              <code>var({t.cssVar})</code>
            </td>
            <td style={cell}>
              {t.type === 'color' ? (
                <span
                  style={{
                    display: 'inline-block',
                    width: 28,
                    height: 16,
                    marginRight: 8,
                    verticalAlign: 'middle',
                    border: '1px solid var(--ds-color-border-strong)',
                    borderRadius: 3,
                    background: `var(${t.cssVar})`,
                  }}
                />
              ) : null}
              {t.value.default}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
