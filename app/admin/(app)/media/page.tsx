import { uploadMediaAction } from "@/lib/admin-actions";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function MediaPage() {
  const assets = await prisma.mediaAsset.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <h1 className="admin-h1">Media</h1>
      <p className="admin-muted">Uploads for logo, favicon, and other images. Files live in /public/uploads.</p>
      <form className="admin-card admin-form" action={uploadMediaAction} encType="multipart/form-data">
        <label className="admin-field">
          <span>Upload</span>
          <input name="file" type="file" accept="image/*" required />
        </label>
        <button type="submit" className="btn btn-primary">
          Upload
        </button>
      </form>
      <div className="admin-media">
        {assets.map((asset) => (
          <figure key={asset.id} className="admin-card">
            <img src={asset.url} alt={asset.filename} />
            <figcaption>
              <code>{asset.url}</code>
              <p className="admin-muted">{asset.filename}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
