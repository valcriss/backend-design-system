// Enforces "no raw values" in component CSS: colors and sizes must come from tokens.
// Applies to packages/ui and packages/patterns (tokens themselves are exempt).

const RAW_LENGTH = '/(^|[\\s(,])-?[1-9][0-9]*(\\.[0-9]+)?(px|rem)\\b/';

export default {
  rules: {
    'color-no-hex': [true, { message: 'Use a semantic color token: var(--ds-color-...).' }],
    'function-disallowed-list': [['rgb', 'rgba', 'hsl', 'hsla', 'hwb', 'lab', 'lch', 'oklab', 'oklch']],
    'declaration-property-value-disallowed-list': [
      {
        '/^(padding|margin|gap|row-gap|column-gap|font-size|border-radius|height|min-height|width|min-width)/': [RAW_LENGTH],
        '/^(background|color|border-color|outline-color|fill|stroke)/': ['/^(red|green|blue|black|white|gray|grey|orange|yellow|purple|pink)$/i'],
      },
      { message: 'Raw value. Use a design token: var(--ds-space-*), var(--ds-density-*), var(--ds-radius-*)...' },
    ],
  },
};
