import type { ReactNode } from 'react';
import { Button as AriaButton, Tooltip as AriaTooltip, TooltipTrigger } from 'react-aria-components';
import { Icon } from '../internal/icon';
import styles from './tooltip.module.css';

export interface TooltipProps {
  label: string;
  content: string;
  children?: ReactNode;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  onPress?: () => void;
}

export function Tooltip({ label, content, children, placement = 'top', onPress }: TooltipProps) {
  return <TooltipTrigger delay={300}><AriaButton className={styles['trigger']} aria-label={label} onPress={onPress}>{children ?? <Icon name="circle-info" />}</AriaButton><AriaTooltip placement={placement} className={styles['tooltip']}>{content}</AriaTooltip></TooltipTrigger>;
}
