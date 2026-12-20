import type { ArgTypes } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';

// Kept in the human-facing workshop so stories reuse its existing Storybook dependency.
export { useArgs, fn };

interface ContractProperty {
  type: string;
  values?: string[];
  required?: boolean;
  description: string;
  default?: unknown;
  signature?: string;
}

/** Use the same prop types, allowed variants and descriptions as the public contract. */
export function controlsFromContract(contract: { props: Record<string, ContractProperty> }): ArgTypes {
  return Object.fromEntries(Object.entries(contract.props).map(([name, prop]) => {
    const table = {
      type: { summary: prop.signature ?? prop.values?.join(' | ') ?? prop.type },
      ...(prop.default !== undefined ? { defaultValue: { summary: String(prop.default) } } : {}),
    };
    const common = { description: prop.description, table };
    if (prop.type === 'function') return [name, { ...common, control: false }];
    if (prop.type === 'enum') return [name, { ...common, control: { type: 'inline-radio' }, options: prop.values }];
    if (prop.type === 'boolean') return [name, { ...common, control: { type: 'boolean' } }];
    if (prop.type === 'number' || prop.type === 'number | null') return [name, { ...common, control: { type: 'number' } }];
    if (prop.type === 'string' || prop.type === 'string | null' || prop.type === 'ReactNode') return [name, { ...common, control: { type: 'text' } }];
    return [name, { ...common, control: { type: 'object' } }];
  }));
}
