import { headers } from "next/headers";

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ userId: string }>;
}) {
  const { userId } = await params;
  const headerStore = await headers();
  const host = headerStore.get("host") ?? "localhost:3000";
  const protocol = headerStore.get("x-forwarded-proto") ?? "http";
  const url = `${protocol}://${host}/api/v1/profile/${encodeURIComponent(userId)}`;

  const response = await fetch(url, { cache: "no-store" });

  if (!response.ok) {
    return (
      <main>
        <section className="card">
          <h1 style={{ marginTop: 0 }}>Profile Not Found</h1>
          <p>
            No profile data exists for <code>{userId}</code>.
          </p>
        </section>
      </main>
    );
  }

  const profile = (await response.json()) as Record<string, unknown>;

  return (
    <main>
      <section className="card">
        <h1 style={{ marginTop: 0 }}>Profile: {String(profile.user)}</h1>
        <p style={{ color: "#4b5563" }}>
          Last updated: {String(profile.last_updated)}
        </p>
      </section>

      <section className="card" style={{ marginTop: "1rem" }}>
        <h2 style={{ marginTop: 0 }}>AI Brief</h2>
        <p>{String(profile.ai_brief)}</p>
      </section>

      <section className="card" style={{ marginTop: "1rem" }}>
        <h2 style={{ marginTop: 0 }}>Raw Profile JSON</h2>
        <pre style={{ overflowX: "auto", margin: 0 }}>
          {JSON.stringify(profile, null, 2)}
        </pre>
      </section>
    </main>
  );
}
