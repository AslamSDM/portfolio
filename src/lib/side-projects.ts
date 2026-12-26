import snapshot from "@/data/side-projects.json";

export interface SideProject {
  slug: string;
  name: string;
  description: string;
  status: string;
  tags: string[];
  url: string | null;
}

const SOURCE = "https://sidequest-five-rho.vercel.app/api/public";

/**
 * Projects opted in with `sidequest set public=true`, refreshed hourly.
 * A failure after deploy throws on purpose: ISR then keeps serving the last good page.
 * A failure during the build falls back to the committed snapshot.
 */
export async function getSideProjects(): Promise<SideProject[]> {
  try {
    const res = await fetch(SOURCE, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`sidequest responded ${res.status}`);
    const { projects } = (await res.json()) as { projects: SideProject[] };
    if (!Array.isArray(projects)) throw new Error("sidequest returned no project list");
    return projects;
  } catch (error) {
    if (process.env.NEXT_PHASE === "phase-production-build" || process.env.NODE_ENV === "development") {
      console.warn("Side projects: using the committed snapshot.", error);
      return snapshot;
    }
    throw error;
  }
}
