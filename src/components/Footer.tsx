export default function Footer() {
  return (
    <footer className="bg-[#050505] py-24 border-t border-white/10 text-center relative z-20 px-6">
      <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">Ready to add value to your team.</h2>
      <div className="flex flex-col md:flex-row items-center justify-center gap-6">
        <a href="mailto:prashantsharmalmp786@gmail.com" className="px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:scale-105 transition-transform duration-300">
          Email Me
        </a>
        <a href="https://www.linkedin.com/in/prashant-sharma-6761a0345" target="_blank" rel="noreferrer" className="px-8 py-4 border border-white/20 text-white rounded-full font-bold text-lg hover:bg-white/10 transition-colors duration-300">
          LinkedIn Profile
        </a>
      </div>
    </footer>
  );
}
