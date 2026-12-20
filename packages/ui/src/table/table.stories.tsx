import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlsFromContract, fn } from '../../../../apps/storybook/.storybook/story-controls';
import { Table } from './table';
import { Button } from '../button/button';
import contract from './table.contract.json';

const retryAction = fn();

const meta = {
  title: 'Data/Table',
  component: Table,
  tags: ['autodocs'],
  args: {
    label: "Requests",
    columns: [
      {
        "id": "ref",
        "label": "Reference",
        "isRowHeader": true
      },
      {
        "id": "title",
        "label": "Subject"
      },
      {
        "id": "status",
        "label": "Status"
      }
    ],
    rows: [
      {
        "id": "1",
        "cells": {
          "ref": "REQ-1",
          "title": "Access request",
          "status": "Pending"
        }
      },
      {
        "id": "2",
        "cells": {
          "ref": "REQ-2",
          "title": "Renew certificate",
          "status": "Approved"
        }
      }
    ],
    state: "ready",
    messages: {
      "loading": "Loading",
      "empty": "No requests",
      "error": "Unable to load",
      "forbidden": "Access denied"
    },
    stateAction: "Retry",
  },
  argTypes: controlsFromContract(contract),
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: args => <Table {...args} stateAction={args.stateAction ? <Button onPress={retryAction}>{args.stateAction}</Button> : undefined} />,
};


