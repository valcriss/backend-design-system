import type { Decorator, Preview } from '@storybook/react-vite';
import '@valcriss/backoffice-ds-tokens/css';
import './preview.css';

// Toolbar switches write the same attributes the real apps use: [data-theme] and [data-density].
const withThemeAndDensity: Decorator = (Story, context) => {
  const root = document.documentElement;
  const { theme, density } = context.globals as { theme: string; density: string };
  if (theme === 'dark') root.setAttribute('data-theme', 'dark');
  else root.removeAttribute('data-theme');
  root.setAttribute('data-density', density);
  return <Story />;
};

const preview: Preview = {
  decorators: [withThemeAndDensity],
  globalTypes: {
    theme: {
      description: 'Color theme',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        dynamicTitle: true,
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
      },
    },
    density: {
      description: 'Control density',
      toolbar: {
        title: 'Density',
        icon: 'component',
        dynamicTitle: true,
        items: [
          { value: 'compact', title: 'Compact' },
          { value: 'default', title: 'Default' },
          { value: 'comfortable', title: 'Comfortable' },
        ],
      },
    },
  },
  initialGlobals: { theme: 'light', density: 'default' },
  parameters: {
    layout: 'padded',
    controls: { expanded: true, sort: 'requiredFirst' },
    // The page background comes from tokens, not from Storybook's backgrounds addon.
    backgrounds: { disabled: true },
    a11y: { test: 'todo' },
  },
};

export default preview;
