export const BrandLogo = ({ size = 'md', variant = 'dark' }) => {
  const large = size === 'lg';
  return (
    <div className="inline-flex select-none items-center gap-2.5">
      <img
        src="/favicon.svg"
        width={large ? 44 : 36}
        height={large ? 44 : 36}
        alt=""
        className="rounded-[30%] shadow-md shadow-indigo-950/15 ring-1 ring-white/30"
      />
      <span className={`font-display font-extrabold tracking-[-0.025em] ${large ? 'text-[23px]' : 'text-xl'} ${variant === 'light' ? 'text-white' : 'text-slate-950'}`}>
        TaskVector
      </span>
    </div>
  );
};
