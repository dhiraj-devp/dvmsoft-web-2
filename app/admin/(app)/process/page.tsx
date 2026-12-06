import { RepeatPairs } from "@/components/admin/pairs";
import { saveProcessAction } from "@/lib/admin-actions";
import { getContent } from "@/lib/cms";

export const dynamic = "force-dynamic";

export default async function ProcessAdminPage() {
  const { process } = await getContent();

  return (
    <div>
      <h1 className="admin-h1">How we work</h1>
      <p className="admin-muted">The five steps on the homepage.</p>
      <form className="admin-card admin-form" action={saveProcessAction}>
        <RepeatPairs
          aName="processTitle"
          bName="processText"
          aLabel="Step title"
          bLabel="Step text"
          values={process.map((item) => ({ a: item.title, b: item.text }))}
        />
        <button type="submit" className="btn btn-primary">
          Save steps
        </button>
      </form>
    </div>
  );
}
