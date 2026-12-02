import Link from "next/link";

export default function ProjectsPage() {
    return (
        <div className="flex flex-col flex-1 items-center justify-center font-sans">
            <main className="flex flex-1 w-full max-w-3xl flex-col gap-6 py-32 px-16">
                <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>
                <div className="flex flex-col gap-4">
                    <Link
                        href="/projects/homelab"
                        className="rounded-md border border-current p-4 hover:opacity-70"
                    >
                        <h2 className="text-lg font-medium">
                            Ubuntu Homelab
                        </h2>
                        <p className="text-sm text-zinc-500 dark:text-tokyonight-storm-comment">
                            Tinkering with self-hosted Docker services to marginally improve
                            my life and to spark curiosity in tech outside of my regular 9-5.
                            It&apos;s also my NAS, a testbed for local LLMs, and where I learn
                            networking the hard way.
                        </p>
                    </Link>
                    <Link
                        href="/projects/fleet-automation"
                        className="rounded-md border border-current p-4 hover:opacity-70"
                    >
                        <h2 className="text-lg font-medium">
                            Fleet Automation at Bloomberg
                        </h2>
                        <p className="text-sm text-zinc-500 dark:text-tokyonight-storm-comment">
                            Six thousand routers, 3,000 engineer-days of manual SSH
                            upgrades per quarter. Now it&apos;s a campaign that runs on a
                            schedule.
                        </p>
                    </Link>
                    <Link
                        href="/projects/esg-scaling"
                        className="rounded-md border border-current p-4 hover:opacity-70"
                    >
                        <h2 className="text-lg font-medium">
                            Scaling ESG Scoring at Bloomberg
                        </h2>
                        <p className="text-sm text-zinc-500 dark:text-tokyonight-storm-comment">
                            Monthly scripts for 3,000 companies became a nightly pipeline
                            for 15,000. Then I rebuilt the country-level climate risk
                            system on top of it.
                        </p>
                    </Link>
                    <Link
                        href="/projects/bootcamp"
                        className="rounded-md border border-current p-4 hover:opacity-70"
                    >
                        <h2 className="text-lg font-medium">
                            Learning to Ship
                        </h2>
                        <p className="text-sm text-zinc-500 dark:text-tokyonight-storm-comment">
                            Three months, zero engineering background, three shipped
                            full-stack apps. Where it started.
                        </p>
                    </Link>
                </div>
            </main>
        </div>
    );
}
