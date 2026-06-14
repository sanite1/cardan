import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Loader2, Save } from 'lucide-react';
import { productsRepo } from '@/lib/content/store';
import type { Brand } from '@/lib/content/types';
import { Field, Select, ImageField } from '../../components/form';
import { Spinner } from '../../components/ui';
import { Button } from '@/components/ui/button';

const BRANDS: readonly Brand[] = ['Alfanar', 'Transdelta', 'Others'];

export default function ProductForm() {
  const { id } = useParams();
  const editing = Boolean(id);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(editing);
  const [saving, setSaving] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const [name, setName] = useState('');
  const [brand, setBrand] = useState<Brand>('Alfanar');
  const [image, setImage] = useState('');

  useEffect(() => {
    if (!id) return;
    productsRepo.get(id).then((doc) => {
      if (!doc) {
        setNotFound(true);
      } else {
        setName(doc.name);
        setBrand(doc.brand);
        setImage(doc.image);
      }
      setLoading(false);
    });
  }, [id]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    const payload = { name, brand, image };
    if (editing && id) await productsRepo.update(id, payload);
    else await productsRepo.create(payload);
    navigate('/admin/products');
  }

  if (loading) return <Spinner />;
  if (notFound)
    return (
      <div>
        <p className="text-steel-600">That product could not be found.</p>
        <Link to="/admin/products" className="text-electric-600 underline">
          Back to products
        </Link>
      </div>
    );

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        to="/admin/products"
        className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-steel-500 transition hover:text-navy-800"
      >
        <ArrowLeft className="size-4" /> Back to products
      </Link>

      <h1 className="text-2xl font-bold text-navy-900">
        {editing ? 'Edit product' : 'New product'}
      </h1>

      <form
        onSubmit={onSubmit}
        className="mt-6 space-y-5 border border-steel-200 bg-white p-6"
      >
        <Field
          label="Product name"
          value={name}
          onChange={setName}
          required
          placeholder="e.g. MB Distribution Board"
        />
        <Select
          label="Brand"
          value={brand}
          onChange={(v) => setBrand(v as Brand)}
          options={BRANDS}
        />
        <ImageField label="Product image" value={image} onChange={setImage} />

        <div className="flex items-center gap-3 border-t border-steel-200 pt-5">
          <Button type="submit" variant="accent" disabled={saving}>
            {saving ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Save className="size-4" />
            )}
            {saving ? 'Saving…' : 'Save product'}
          </Button>
          <Link
            to="/admin/products"
            className="text-sm font-semibold text-steel-500 transition hover:text-navy-800"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
