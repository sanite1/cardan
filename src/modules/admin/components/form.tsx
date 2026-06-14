import { useId, type ReactNode } from 'react';
import { ImagePlus, X, Plus } from 'lucide-react';
import { uploadImage } from '@/lib/content/store';

const baseInput =
  'w-full border border-steel-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 outline-none transition focus:border-electric-500 focus:ring-2 focus:ring-electric-500/25 disabled:bg-steel-50';

function Label({
  htmlFor,
  children,
}: {
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 block text-sm font-semibold text-navy-800"
    >
      {children}
    </label>
  );
}

export function Field({
  label,
  value,
  onChange,
  type = 'text',
  required,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  const id = useId();
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <input
        id={id}
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={baseInput}
      />
    </div>
  );
}

export function TextArea({
  label,
  value,
  onChange,
  rows = 4,
  required,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
  required?: boolean;
  placeholder?: string;
}) {
  const id = useId();
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <textarea
        id={id}
        value={value}
        rows={rows}
        required={required}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={baseInput}
      />
    </div>
  );
}

export function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly string[];
}) {
  const id = useId();
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={baseInput}
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

export function Checkbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  const id = useId();
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-navy-800"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="size-4 accent-electric-500"
      />
      {label}
    </label>
  );
}

/** Single image: upload a file (to Cloudinary in API mode, else inlined) or
 *  paste a path/URL. */
export function ImageField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const id = useId();
  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) onChange(await uploadImage(file));
  }
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <div className="flex items-start gap-4">
        <div className="flex size-24 shrink-0 items-center justify-center overflow-hidden border border-steel-300 bg-steel-50 text-steel-400">
          {value ? (
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            <ImagePlus className="size-7" />
          )}
        </div>
        <div className="flex-1 space-y-2">
          <input
            id={id}
            type="file"
            accept="image/*"
            onChange={onFile}
            className="block w-full text-sm text-steel-600 file:mr-3 file:border file:border-steel-300 file:bg-white file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-navy-800 hover:file:bg-steel-100"
          />
          <input
            type="text"
            value={value.startsWith('data:') ? '' : value}
            placeholder="or paste an image path / URL"
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
          />
        </div>
      </div>
    </div>
  );
}

/** Manage an ordered list of images (for project galleries). */
export function ImagesField({
  label,
  values,
  onChange,
}: {
  label: string;
  values: string[];
  onChange: (v: string[]) => void;
}) {
  async function addFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    const urls = await Promise.all(files.map(uploadImage));
    onChange([...values, ...urls]);
    e.target.value = '';
  }
  function addBlank() {
    onChange([...values, '']);
  }
  function setAt(i: number, v: string) {
    const next = [...values];
    next[i] = v;
    onChange(next);
  }
  function removeAt(i: number) {
    onChange(values.filter((_, idx) => idx !== i));
  }
  return (
    <div>
      <Label htmlFor="">{label}</Label>
      <div className="space-y-2.5">
        {values.map((img, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden border border-steel-300 bg-steel-50 text-steel-400">
              {img ? (
                <img src={img} alt="" className="h-full w-full object-cover" />
              ) : (
                <ImagePlus className="size-4" />
              )}
            </div>
            <input
              type="text"
              value={img.startsWith('data:') ? '(uploaded image)' : img}
              disabled={img.startsWith('data:')}
              placeholder="image path / URL"
              onChange={(e) => setAt(i, e.target.value)}
              className={baseInput}
            />
            <button
              type="button"
              onClick={() => removeAt(i)}
              className="flex size-9 shrink-0 items-center justify-center border border-steel-300 text-steel-500 transition hover:border-red-300 hover:text-red-500"
              aria-label="Remove image"
            >
              <X className="size-4" />
            </button>
          </div>
        ))}
        <div className="flex flex-wrap gap-2 pt-1">
          <label className="inline-flex cursor-pointer items-center gap-1.5 border border-steel-300 px-3 py-1.5 text-sm font-semibold text-navy-800 transition hover:bg-steel-100">
            <ImagePlus className="size-4" /> Upload images
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={addFiles}
              className="hidden"
            />
          </label>
          <button
            type="button"
            onClick={addBlank}
            className="inline-flex items-center gap-1.5 border border-steel-300 px-3 py-1.5 text-sm font-semibold text-navy-800 transition hover:bg-steel-100"
          >
            <Plus className="size-4" /> Add by URL
          </button>
        </div>
      </div>
    </div>
  );
}
