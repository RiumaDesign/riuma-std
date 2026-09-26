import { NextResponse } from "next/server";
import { fetchGitHubRepositories } from "@/services/github";

export async function GET() {
  try {
    const repos = await fetchGitHubRepositories();
    return NextResponse.json({ repos }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch repositories" },
      { status: 500 }
    );
  }
}
