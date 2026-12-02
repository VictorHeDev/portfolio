import Image from "next/image";

export default function Home() {
    return (
        <div className="flex flex-col flex-1 items-center justify-center font-sans">
            <main className="flex flex-1 w-full max-w-3xl flex-col gap-6 pt-12 pb-32 px-6 sm:px-16">
                <div className="flex w-full flex-col items-center gap-8 rounded-2xl border border-current/10 bg-zinc-50 p-6 sm:flex-row dark:bg-tokyonight-storm-bg-highlight">
                    <Image
                        src="/icon.png"
                        alt="Illustrated avatar of Victor He"
                        width={1254}
                        height={1254}
                        className="w-[clamp(8.5rem,22vw,11rem)] shrink-0"
                    />
                    <div className="border-t border-current/20 pt-6 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
                        <h1 className="text-3xl font-semibold tracking-tight">Victor He</h1>
                        <p className="text-lg text-zinc-500 dark:text-tokyonight-storm-comment">
                            Senior Software Engineer
                        </p>
                        <div className="mt-3 flex gap-4 text-sm">
                            <a
                                href="https://github.com/VictorHeDev"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline underline-offset-4 hover:opacity-70"
                            >
                                GitHub
                            </a>
                            <a
                                href="https://www.linkedin.com/in/victor-he/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline underline-offset-4 hover:opacity-70"
                            >
                                LinkedIn
                            </a>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col gap-4 text-base leading-7">
                    <p>
                        On an early winter morning in Buffalo, NY, my partner and I got a call about
                        an accident on the highway. A car had hit black ice, tumbled off the road,
                        and there were reports of several people inside. By the time we arrived, the
                        police and fire crews had already shut down that stretch, so we had somewhere
                        safe to work. With the firemen&apos;s help we lifted a young man out of an
                        upside-down car. He was barely lucid and he said he couldn&apos;t feel his
                        feet. We packaged him up and I drove to the hospital with lights and sirens
                        blaring.
                    </p>
                    <p>
                        I didn&apos;t expect to see him again. A year later his family invited us to
                        the hospital to meet him. The emergency spinal surgery had worked. He&apos;d
                        been homeschooled for most of his senior year and was still on track to
                        graduate high school. Working as an EMT, you almost never find out how a
                        patient turned out. This was a rare opportunity for me to actually see the
                        impact I had on someone&apos;s life.
                    </p>
                    <p>
                        I worked through all of COVID, racking up the patient care hours I needed for
                        medical school. To be fair, it paid off. I was accepted to a few programs. I
                        turned them down. Somewhere in there I got bitten by the software bug,
                        starting with Epic&apos;s patient care record system. The UI looked like it
                        was stuck in the 90s, but the thing worked: the same patient records followed
                        me from the clinic to the ambulance to the hospital room. If I was treating
                        someone who couldn&apos;t tell me anything about themselves, I could pull up
                        their history and rule out half of what would have otherwise been a guess.
                        That&apos;s when it clicked that a system can reach more people than I ever
                        could, one call at a time.
                    </p>
                    <p>
                        I&apos;m a Senior Software Engineer at Bloomberg now, building fleet
                        automation that rolls changes out across more than several hundred thousand
                        machines. What surprises people is how manual that work still is underneath.
                        My team&apos;s job is to alleviate the toil and give it a paper trail, a
                        schedule, and a way to stop before it takes down a network someone depends
                        on. I still like taking someone&apos;s bad day and making it a little better.
                        The someone is just different now.
                    </p>
                </div>
                <div>
                    <a
                        href="/resume.pdf"
                        download="Victor-He-Resume.pdf"
                        className="inline-block rounded-md border border-current px-4 py-2 text-sm font-medium hover:opacity-70"
                    >
                        Download Resume
                    </a>
                </div>
            </main>
        </div>
    );
}
