export default function Footer() {
  return (
    <footer className="section py-12 text-sm text-white/60">
      <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
        <p>? {new Date().getFullYear()} Axiom AI. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-white">Privacy</a>
          <a href="#" className="hover:text-white">Security</a>
          <a href="#" className="hover:text-white">Terms</a>
        </div>
      </div>
    </footer>
  );
}
