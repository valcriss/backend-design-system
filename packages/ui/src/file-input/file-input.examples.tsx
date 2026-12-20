
import { FileInput } from './file-input';

export function Example() {
  return <FileInput label="Attachments" accept=".pdf,.png" multiple onChange={() => {}} />;
}
