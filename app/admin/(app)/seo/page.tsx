import { Field } from "@/components/admin/fields";
import { saveSeoAction } from "@/lib/admin-actions";
import { getContent } from "@/lib/cms";

export const dynamic = "force-dynamic";

export default async function SeoPage() {
  const { seo, copyrightYear } = await getContent();

  return (
    <div>
      <h1 className="admin-h1">SEO</h1>
      <p className="admin-muted">Browser title, description, and optional share image.</p>
      <form className="admin-card admin-form" action={saveSeoAction} encType="multipart/form-data">
        <Field name="titleTemplate" label="Default page title" defaultValue={seo.titleTemplate} />
        <Field name="description" label="Default description" defaultValue={seo.description} textarea />
        <Field name="copyrightYear" label="Copyright year" defaultValue={copyrightYear} type="number" />
        <label className="admin-field">
          <span>Share image</span>
          {seo.ogImageUrl ? <img src={seo.ogImageUrl} alt="" className="admin-preview" /> : null}
          <input name="ogImage" type="file" accept="image/*" />
        </label>
        <button type="submit" className="btn btn-primary">
          Save SEO
        </button>
      </form>
    </div>
  );
}
