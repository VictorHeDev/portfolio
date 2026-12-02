export default function FleetAutomationPage() {
    return (
        <div className="flex flex-col flex-1 items-center justify-center font-sans">
            <main className="flex flex-1 w-full max-w-3xl flex-col gap-6 py-32 px-16">
                <div>
                    <h1 className="text-3xl font-semibold tracking-tight">
                        Fleet Automation at Bloomberg
                    </h1>
                    <p className="text-lg text-zinc-500 dark:text-tokyonight-storm-comment">
                        June 2025 – Present
                    </p>
                </div>
                <div className="flex flex-col gap-4 text-base leading-7">
                    <p>
                        After 3 years of building ESG pipelines at Bloomberg, I sought
                        different challenges. I landed on Fleet Automation Services, where the
                        hard part isn&apos;t making a change work. It&apos;s making it safe to
                        roll out. I arrived knowing Python, pandas, and nightly batches;
                        nothing on the new team was any of those. I help build a Go-based
                        orchestration platform of seven services, used to upgrade several
                        hundred thousand machines, turning jobs that used to need an engineer
                        watching into campaigns that run on a schedule.
                    </p>
                </div>
                <div className="flex flex-col gap-6">
                    <div>
                        <h2 className="text-xl font-semibold">
                            Replacing manual router upgrades
                        </h2>
                        <p className="text-base leading-7">
                            I led an expansion of the fleet automation platform to 6,000
                            Juniper routers, cutting an estimated 3,000 engineer-days from each
                            quarterly cycle. Previously, upgrades required engineers to connect
                            over SSH, type commands into a shell, and remain available to
                            diagnose problems. With the networking teams, we translated that
                            operational toil into scheduling rules covering regional
                            maintenance windows, A-before-B dependencies, concurrency limits,
                            and staged rollouts.
                        </p>
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold">
                            Rolling out security safely
                        </h2>
                        <p className="text-base leading-7">
                            I designed and implemented a security campaign driven by the{" "}
                            <a
                                href="https://www.eiopa.europa.eu/digital-operational-resilience-act-dora_en"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline underline-offset-4 hover:opacity-70"
                            >
                                Digital Operational Resilience Act (DORA)
                            </a>{" "}
                            spanning 60,000 machines and 6 infrastructure teams. I extended
                            fleet orchestration with multi-stage rollouts, telemetry-based
                            prechecks before a machine could be scheduled, live notifications,
                            and dashboards.
                        </p>
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold">
                            Replacing polling with event-driven architecture
                        </h2>
                        <p className="text-base leading-7">
                            Fleet automation is a distributed-systems problem: eligibility,
                            scheduling, ticketing, and reconciliation all need an accurate
                            view of where a machine is in its lifecycle. I co-designed the Go
                            platform&apos;s move from batch status recomputation to
                            Kafka-driven events, which removed stale state and the race
                            conditions that came with polling. Not every workflow needs to be
                            real-time, so the design keeps scheduled processing where it fits
                            and uses events where prompt feedback matters to the people
                            responsible for the machines.
                        </p>
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold">
                            Owning the campaign lifecycle
                        </h2>
                        <p className="text-base leading-7">
                            I&apos;ve led 2 fleet automation campaigns from infrastructure
                            requirements through technical proposals, architecture,
                            implementation, and production support. Most of that work happens
                            in conversation: metrics and logging that make production behavior
                            legible to people who don&apos;t live in the system, and close
                            partnership with the teams running the infrastructure so the
                            automation matches what they actually do.
                        </p>
                        <p className="mt-4 text-base leading-7">
                            Two campaigns in, the thing I&apos;d tell the version of me who
                            joined is that the design is the easy half. The rest is who has to
                            agree, and what production looks like when it doesn&apos;t.
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
}
