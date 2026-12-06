import { Field, RepeatNav, RepeatText } from "@/components/admin/fields";
import { saveHomepageAction } from "@/lib/admin-actions";
import { getContent } from "@/lib/cms";

export const dynamic = "force-dynamic";

export default async function HomepagePage() {
  const { hero, cta, nav, industries, stack } = await getContent();

  return (
    <div>
      <h1 className="admin-h1">Homepage</h1>
      <p className="admin-muted">Hero, call to action, menu, industries, and tools list.</p>
      <form className="admin-card admin-form" action={saveHomepageAction}>
        <h2>Hero</h2>
        <Field name="eyebrow" label="Small line above the title" defaultValue={hero.eyebrow} />
        <Field name="title" label="Title" defaultValue={hero.title} />
        <Field name="lede" label="Intro" defaultValue={hero.lede} textarea />
        <div className="admin-grid-2">
          <Field name="primaryLabel" label="Primary button" defaultValue={hero.primary.label} />
          <Field name="primaryHref" label="Primary link" defaultValue={hero.primary.href} />
          <Field name="secondaryLabel" label="Second button" defaultValue={hero.secondary.label} />
          <Field name="secondaryHref" label="Second link" defaultValue={hero.secondary.href} />
        </div>

        <h2>Call to action</h2>
        <Field name="ctaEyebrow" label="Small line" defaultValue={cta.eyebrow} />
        <Field name="ctaTitle" label="Title" defaultValue={cta.title} />
        <Field name="ctaLede" label="Text" defaultValue={cta.lede} textarea />
        <div className="admin-grid-2">
          <Field name="ctaActionLabel" label="Button" defaultValue={cta.action.label} />
          <Field name="ctaActionHref" label="Button link" defaultValue={cta.action.href} />
        </div>

        <RepeatNav values={nav} />
        <RepeatText name="industry" label="Industries" values={industries} />
        <RepeatText name="stack" label="Tools we use" values={stack} />

        <button type="submit" className="btn btn-primary">
          Save homepage
        </button>
      </form>
    </div>
  );
}
