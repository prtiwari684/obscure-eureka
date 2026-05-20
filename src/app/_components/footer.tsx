import Container from "@/app/_components/container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200 bg-neutral-50 dark:border-slate-700 dark:bg-slate-900">
      <Container>
        <div className="py-16 md:py-20">
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
                Indian Finance, Explained Simply.
              </h3>
              <p className="mt-4 max-w-xl text-sm md:text-base leading-7 text-neutral-600 dark:text-slate-400">
                Simple breakdowns of stock market news, mutual funds, personal finance,
                and important market updates for Indian retail investors.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-neutral-900 dark:text-white">
                Explore
              </h4>
              <ul className="mt-4 space-y-3 text-sm text-neutral-600 dark:text-slate-400">
                <li>
                  <a href="/" className="hover:text-black dark:hover:text-white transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="/about" className="hover:text-black dark:hover:text-white transition-colors">
                    About
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-neutral-200 pt-6 dark:border-slate-700">
            <p className="text-xs md:text-sm leading-6 text-neutral-500 dark:text-slate-400">
              This website is for educational and informational purposes only. It does not
              constitute investment, financial, or trading advice. Please do your own
              research and consult a qualified financial advisor before making investment decisions.
            </p>

            <div className="mt-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <p className="text-xs text-neutral-500 dark:text-slate-500">
                © {year} The Banyan Person. Built for Indian retail investors.
              </p>
              <p className="text-xs text-neutral-500 dark:text-slate-500">
                Markets involve risk. Past performance does not guarantee future results.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;