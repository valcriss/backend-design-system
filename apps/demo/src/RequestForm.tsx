import { useState } from 'react';
import { Autocomplete, Button, Checkbox, FileInput, InfoPanel, NumberInput, Radio, Slider, Tags, TextInput, Tooltip } from '@valcriss/backoffice-ds-ui';
import type { TagItem } from '@valcriss/backoffice-ds-ui';
import { initialRequests } from './data';
import type { Request } from './data';
import { t } from './i18n';

type NewRequest = Omit<Request, 'id' | 'date' | 'status'>;
const teams = [...new Set(initialRequests.map(request => request.team))];

export function RequestForm({ initialRequest, onSave, onCancel }: { initialRequest?: Request | undefined; onSave: (request: NewRequest) => void; onCancel: () => void }) {
  const [subject, setSubject] = useState(initialRequest?.subject ?? '');
  const [team, setTeam] = useState(initialRequest?.team ?? '');
  const [description, setDescription] = useState(initialRequest?.description ?? '');
  const [priority, setPriority] = useState(initialRequest?.priority ?? 'normal');
  const [effort, setEffort] = useState<number | null>(initialRequest?.effort ?? 1);
  const [progress, setProgress] = useState(initialRequest?.progress ?? 0);
  const [files, setFiles] = useState<File[]>([]);
  const [attachments, setAttachments] = useState<string[]>(initialRequest?.attachments ?? []);
  const [notify, setNotify] = useState(initialRequest?.notify ?? true);
  const [tags, setTags] = useState<TagItem[]>(initialRequest ? (initialRequest.tags ?? []).map(label => ({ id: label, label })) : [{ id: 'internal', label: t.internal, variant: 'primary' }, { id: 'follow-up', label: t.followUp, variant: 'warning' }]);
  const [submitted, setSubmitted] = useState(false);
  const effortValid = effort !== null && effort >= 1 && effort <= 30;

  return <form className="form" noValidate onSubmit={event => {
        event.preventDefault();
        setSubmitted(true);
        if (!subject.trim() || !team.trim() || !effortValid) return;
        onSave({ subject: subject.trim(), team: team.trim(), description: description.trim(), priority, effort, progress, attachments: [...attachments, ...files.map(file => file.name)], notify, tags: tags.map(tag => tag.label) });
      }}>
        <InfoPanel variant="primary">{t.formHelp}</InfoPanel>
        <div className="form-grid">
          <TextInput label={t.subject} value={subject} onChange={setSubject} placeholder={t.subjectHint} isRequired error={submitted && !subject.trim() ? t.required : undefined} />
          <Autocomplete label={t.team} value={team} onChange={setTeam} suggestions={teams} toggleLabel={t.showOptions} emptyMessage={t.noMatch} placeholder={t.teamHint} isRequired error={submitted && !team.trim() ? t.required : undefined} />
          <TextInput label={t.description} value={description} onChange={setDescription} />
          <NumberInput label={t.effort} value={effort} onChange={setEffort} min={1} max={30} isRequired error={submitted && !effortValid ? t.invalidEffort : undefined} />
          <Radio label={t.priority} variant={priority === 'urgent' ? 'danger' : 'primary'} value={priority} onChange={setPriority} options={[{ value: 'normal', label: t.normal }, { value: 'urgent', label: t.urgent }]} />
          <div className="field-with-help"><Slider label={t.progress} value={progress} onChange={setProgress} min={0} max={100} step={5} /><Tooltip label={t.progressHelpLabel} content={t.progressHelp} /></div>
          <div className="form"><FileInput label={t.attachments} onChange={setFiles} multiple description={t.filesHelp} />
            {attachments.length > 0 && <div className="form">{attachments.map((file, index) => <div className="toolbar" key={index}><span>{file}</span><Button variant="ghost" aria-label={t.removeTag(file)} onPress={() => setAttachments(current => current.filter((_, position) => position !== index))}>{t.remove}</Button></div>)}</div>}
          </div>
          <div className="form"><Checkbox label={t.notify} isSelected={notify} onChange={setNotify} /><span className="muted">{t.tags}</span><Tags label={t.tags} items={tags} onRemove={id => setTags(current => current.filter(tag => tag.id !== id))} removeLabel={t.removeTag} /></div>
        </div>
        <div className="dialog-actions"><Button onPress={onCancel}>{t.cancel}</Button><Button variant="primary" type="submit">{initialRequest ? t.saveChanges : t.save}</Button></div>
      </form>;
}
