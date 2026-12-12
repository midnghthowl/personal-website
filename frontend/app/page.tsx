export default function Home(){
  const bidang = [
    "MACHINE LEARNING",
    "DEEP LEARNING",
    "NLP",
    "COMPUTER VISION",
    "AUTOMATION",
    "BUSINESS INTELLIGENCE"
  ]
  return(
    <main className="min-h-screen bg-white">
      <div className="flex items-center justify-between">
        <div className="items-center flex gap-10 font-semibold text-black">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#work">Work</a>
        </div>
        <a href="mailto:daffsyarief@gmail.com" className="bg-black px-8 py-3 font-semibold text-white transition hover:bg-neutral-700">Contact</a>
      </div>

      <section id="about" className="mx-3 mt-6 flex min-h-[585px] flex-col justify-between rounded-2xl border border-neutral-500 px-6 py-12 md:mx-6 md:px-16 md:py-20">
        <div>
          <h2 className="text-4xl font-bold md:text-6xl">Muhammad Daffa<br />Adhisatria Syarif</h2>
        </div>
      </section>

      <section className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-10 gap-y-6 px-10 py-10">
        {bidang.map((item, index) => (
          <span
            key={index} 
            className="whitespace-nowrap text-lg font-bold tracking-tight text-neutral-400 md:text-2xl">
            {item}
          </span>
        ))}
      </section>
    </main>
  )
}