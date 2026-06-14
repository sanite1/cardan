import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Loader2, Save } from 'lucide-react';
import { newsRepo } from '@/lib/content/store';
import { Field, TextArea, ImageField, Checkbox } from '../../components/form';
import { Spinner } from '../../components/ui';
import { Button } from '@/components/ui/button';

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

export default function NewsForm() {
  const { id } = useParams();
  const editing = Boolean(id);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(editing);
  const [saving, setSaving] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [body, setBody] = useState('');
  const [image, setImage] = useState('');
  const [date, setDate] = useState(today());
  const [published, setPublished] = useState(true);

  useEffect(() => {
    if (!id) return;
    newsRepo.get(id).then((doc) => {
      if (!doc) {
        setNotFound(true);
      } else {
        setTitle(doc.title);
        setExcerpt(doc.excerpt);
        setBody(doc.body);
        setImage(doc.image);
        setDate(doc.date);
        setPublished(doc.published);
      }
      setLoading(false);
    });
  }, [id]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    const payload = { title, excerpt, body, image, date, published };
    if (editing && id) await newsRepo.update(id, payload);
    else await newsRepo.create(payload);
    navigate('/admin/news');
  }

  if (loading) return <Spinner />;
  if (notFound)
    return (
      <div>
        <p className="text-steel-600">That article could not be found.</p>
        <Link to="/admin/news" className="text-electric-600 underline">
          Back to news
        </Link>
      </div>
    );

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        to="/admin/news"
        className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-steel-500 transition hover:text-navy-800"
      >
        <ArrowLeft className="size-4" /> Back to news
      </Link>

      <h1 className="text-2xl font-bold text-navy-900">
        {editing ? 'Edit article' : 'New article'}
      </h1>

      <form
        onSubmit={onSubmit}
        className="mt-6 space-y-5 border border-steel-200 bg-white p-6"
      >
        <Field
          label="Headline"
          value={title}
          onChange={setTitle}
          required
          placeholder="e.g. Cardan completes UPS installation for NBC"
        />
        <TextArea
          label="Short summary"
          value={excerpt}
          onChange={setExcerpt}
          rows={2}
          required
          placeholder="One or two sentences shown in the news list."
        />
        <TextArea
          label="Full article"
          value={body}
          onChange={setBody}
          rows={7}
          required
          placeholder="The full story…"
        />
        <ImageField label="Cover image" value={image} onChange={setImage} />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Date" value={date} onChange={setDate} type="date" />
          <div className="flex items-end pb-1">
            <Checkbox
              label="Published (visible on the site)"
              checked={published}
              onChange={setPublished}
            />
          </div>
        </div>

        <div className="flex items-center gap-3 border-t border-steel-200 pt-5">
          <Button type="submit" variant="accent" disabled={saving}>
            {saving ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Save className="size-4" />
            )}
            {saving ? 'Saving…' : 'Save article'}
          </Button>
          <Link
            to="/admin/news"
            className="text-sm font-semibold text-steel-500 transition hover:text-navy-800"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
