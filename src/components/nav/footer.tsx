export function Footer() {
  return (
    <footer className="border-t border-border mt-24">
      <div className="max-w-[1080px] mx-auto px-5 md:px-10 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-[12px] text-text-fade">
        <span>Morgan Swan · Barcelona</span>
        <div className="flex items-center gap-1 flex-wrap">
          <a href="mailto:morganswan@outlook.com" className="hover:text-accent transition-colors min-h-[44px] flex items-center px-2">email</a>
          <a href="https://www.linkedin.com/in/bookofmorgan/" className="hover:text-accent transition-colors min-h-[44px] flex items-center px-2" target="_blank" rel="noreferrer">linkedin</a>
          <a href="https://github.com/bookofmorgan" className="hover:text-accent transition-colors min-h-[44px] flex items-center px-2" target="_blank" rel="noreferrer">github</a>
        </div>
      </div>
    </footer>
  );
}
