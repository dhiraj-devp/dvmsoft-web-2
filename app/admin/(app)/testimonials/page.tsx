import { RepeatPairs } from "@/components/admin/pairs";
import { saveTestimonialsAction } from "@/lib/admin-actions";
import { getContent } from "@/lib/cms";

export const dynamic = "force-dynamic";

export default async function TestimonialsAdminPage() {
  const { testimonials } = await getContent();

  return (
    <div>
      <h1 className="admin-h1">Testimonials</h1>
      <form className="admin-card admin-form" action={saveTestimonialsAction}>
        <RepeatPairs
          aName="quote"
          bName="role"
          aLabel="Quote"
          bLabel="Role"
          values={testimonials.map((item) => ({ a: item.quote, b: item.role }))}
        />
        <button type="submit" className="btn btn-primary">
          Save testimonials
        </button>
      </form>
    </div>
  );
}
