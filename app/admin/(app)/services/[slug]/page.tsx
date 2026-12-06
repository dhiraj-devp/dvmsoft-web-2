import { Field, RepeatText } from "@/components/admin/fields";
import { ServiceLists } from "@/components/admin/service-lists";
import { saveServiceAction } from "@/lib/admin-actions";
import { getContent } from "@/lib/cms";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function EditServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { services } = await getContent();
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <div>
      <h1 className="admin-h1">Edit {service.title}</h1>
      <p className="admin-muted">This content appears on /services/{service.slug}.</p>
      <form className="admin-card admin-form" action={saveServiceAction}>
        <input type="hidden" name="originalSlug" value={service.slug} />
        <label className="admin-check">
          <input type="checkbox" name="published" defaultChecked={service.published} />
          Published on the website
        </label>
        <div className="admin-grid-2">
          <Field name="index" label="Number" defaultValue={service.index} />
          <Field name="slug" label="URL slug" defaultValue={service.slug} hint="web-development" />
          <Field name="title" label="Title" defaultValue={service.title} />
          <Field name="size" label="Card size" defaultValue={service.size} />
        </div>
        <Field name="headline" label="Page headline" defaultValue={service.headline} />
        <Field name="lede" label="Intro" defaultValue={service.lede} textarea />
        <Field name="summary" label="Card summary" defaultValue={service.summary} textarea />
        <Field name="detail" label="Card detail" defaultValue={service.detail} textarea />
        <Field name="audience" label="Who it is for" defaultValue={service.audience} textarea />
        <Field name="engagement" label="How long it takes" defaultValue={service.engagement} textarea />
        <Field name="stackLine" label="Tools we use" defaultValue={service.stackLine} textarea />
        <RepeatText name="youBring" label="What we need from you" values={service.youBring} />
        <RepeatText name="offering" label="What we build" values={service.offerings} />
        <RepeatText name="outcome" label="What you get" values={service.outcomes} />
        <Field name="formTitle" label="Form title" defaultValue={service.formTitle} />
        <Field name="formLede" label="Form intro" defaultValue={service.formLede} textarea />
        <ServiceLists service={service} />
        <button type="submit" className="btn btn-primary">
          Save service
        </button>
      </form>
    </div>
  );
}
