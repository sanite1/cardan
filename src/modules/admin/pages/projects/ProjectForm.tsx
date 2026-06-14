import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Loader2, Save } from 'lucide-react';
import { projectsRepo } from '@/lib/content/store';
import { Field, ImagesField } from '../../components/form';
import { Spinner } from '../../components/ui';
import { Button } from '@/components/ui/button';

export default function ProjectForm() {
  const { id } = useParams();
  const editing = Boolean(id);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(editing);
  const [saving, setSaving] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const [title, setTitle] = useState('');
  const [client, setClient] = useState('');
  const [images, setImages] = useState<string[]>([]);

  useEffect(() => {
    if (!id) return;
    projectsRepo.get(id).then((doc) => {
      if (!doc) {
        setNotFound(true);
      } else {
        setTitle(doc.title);
        setClient(doc.client);
        setImages(doc.images);
      }
      setLoading(false);
    });
  }, [id]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    const payload = { title, client, images: images.filter(Boolean) };
    if (editing && id) await projectsRepo.update(id, payload);
    else await projectsRepo.create(payload);
    navigate('/admin/projects');
  }

  if (loading) return <Spinner />;
  if (notFound)
    return (
      <div>
        <p className="text-steel-600">That project could not be found.</p>
        <Link to="/admin/projects" className="text-electric-600 underline">
          Back to projects
        </Link>
      </div>
    );

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        to="/admin/projects"
        className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-steel-500 transition hover:text-navy-800"
      >
        <ArrowLeft className="size-4" /> Back to projects
      </Link>

      <h1 className="text-2xl font-bold text-navy-900">
        {editing ? 'Edit project' : 'New project'}
      </h1>

      <form
        onSubmit={onSubmit}
        className="mt-6 space-y-5 border border-steel-200 bg-white p-6"
      >
        <Field
          label="Project title"
          value={title}
          onChange={setTitle}
          required
          placeholder="e.g. UPS System Installation"
        />
        <Field
          label="Client"
          value={client}
          onChange={setClient}
          required
          placeholder="e.g. Nigerian Bottling Company, Abuja"
        />
        <ImagesField
          label="Project images"
          values={images}
          onChange={setImages}
        />

        <div className="flex items-center gap-3 border-t border-steel-200 pt-5">
          <Button type="submit" variant="accent" disabled={saving}>
            {saving ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Save className="size-4" />
            )}
            {saving ? 'Saving…' : 'Save project'}
          </Button>
          <Link
            to="/admin/projects"
            className="text-sm font-semibold text-steel-500 transition hover:text-navy-800"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
