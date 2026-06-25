import { homeContent } from "@/content/home";

export function SiteFooter() {
  return (
    <footer id="footer" className="bg-[linear-gradient(180deg,#07182c_0%,#06101f_100%)] py-12 text-white">
      <div className="page-shell">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="max-w-readable">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-sm font-semibold text-brand-blue">
                DT
              </span>
              <span className="text-base font-semibold">{homeContent.brand}</span>
            </div>
            <p className="mt-5 text-sm leading-7 text-white/68">{homeContent.footer.description}</p>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {homeContent.footer.columns.map((column) => (
              <div key={column.title}>
                <h2 className="text-sm font-semibold text-white">{column.title}</h2>
                <ul className="mt-4 grid gap-3 text-sm text-white/62">
                  {column.links.map((link) => (
                    <li key={link}>{link}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-xs leading-6 text-white/48">
          备案、地址、联系电话、二维码等信息需在获得真实资料后补充。
        </div>
      </div>
    </footer>
  );
}
