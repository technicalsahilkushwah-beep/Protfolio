function SkillCard({ icon, name }) {
  return (
    <div className="skill-card group rounded-2xl border border-white/10 bg-slate-900/60 p-5 text-center transition duration-300 hover:border-blue-400/60 hover:bg-slate-900">
      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/15 text-sm font-bold tracking-wider text-blue-300 ring-1 ring-blue-400/40 transition group-hover:scale-110">
        {icon}
      </div>
      <p className="text-sm font-medium text-slate-200">{name}</p>
    </div>
  );
}

export default SkillCard;
