
import { Breadcrumb } from './breadcrumb';

export function Example() {
  return <Breadcrumb label="Breadcrumb" items={[{ label: 'Home', href: '/' }, { label: 'Requests', href: '/requests' }, { label: 'Details' }]} />;
}
