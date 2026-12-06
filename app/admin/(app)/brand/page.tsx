import { Field } from "@/components/admin/fields";
import { saveBrandAction } from "@/lib/admin-actions";
import { getContent } from "@/lib/cms";

export const dynamic = "force-dynamic";

export default async function BrandPage() {
  const { site, socials } = await getContent();

  return (
    <div>
      <h1 className="admin-h1">Brand & logo</h1>
      <p className="admin-muted">Company details, logo, favicon, and social links used across the site.</p>
      <form className="admin-card admin-form" action={saveBrandAction} encType="multipart/form-data">
        <div className="admin-grid-2">
          <Field name="name" label="Site name" defaultValue={site.name} />
          <Field name="legalName" label="Legal name" defaultValue={site.legalName} />
          <Field name="location" label="Location" defaultValue={site.location} />
          <Field name="footerTagline" label="Footer line" defaultValue={site.footerTagline} />
          <Field name="email" label="Email" defaultValue={site.email} type="email" />
          <Field name="phone" label="Phone" defaultValue={site.phone} />
        </div>
        <Field name="description" label="Short description" defaultValue={site.description} textarea />

        <div className="admin-grid-2">
          <label className="admin-field">
            <span>Logo</span>
            {site.logoUrl ? <img src={site.logoUrl} alt="" className="admin-preview" /> : null}
            <input name="logo" type="file" accept="image/*" />
            <small>PNG, SVG, or JPG. Shown in the header.</small>
          </label>
          <label className="admin-field">
            <span>Favicon</span>
            {site.faviconUrl ? <img src={site.faviconUrl} alt="" className="admin-preview admin-preview-sm" /> : null}
            <input name="favicon" type="file" accept="image/*,.ico" />
            <small>Small icon in the browser tab.</small>
          </label>
        </div>

        <h2>Social links</h2>
        <p className="admin-muted">Leave blank to hide that network.</p>
        <div className="admin-grid-2">
          {socials.map((item) => (
            <Field key={item.label} name={`social-${item.label}`} label={item.label} defaultValue={item.href} />
          ))}
        </div>

        <button type="submit" className="btn btn-primary">
          Save brand
        </button>
      </form>
    </div>
  );
}
