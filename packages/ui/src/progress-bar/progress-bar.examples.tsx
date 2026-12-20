import { ProgressBar } from './progress-bar';

export function Example() {
  return <ProgressBar label="Import progress" value={65} />;
}

export function UnknownProgress() {
  return <ProgressBar label="Loading documents" isIndeterminate />;
}

export function CompactProgress() {
  return <ProgressBar label="Request DEM-1047 completion" value={40} showLabel={false} />;
}
