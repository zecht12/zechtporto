/** A monitor drawn with plain elements: thin bezel, neck and foot. */
export function Monitor({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full">
      <div className="rounded-[clamp(8px,1.2vw,16px)] bg-[#08090d] p-[1.3%] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)] ring-1 ring-white/20">
        <div className="@container relative aspect-video overflow-hidden rounded-[4px] bg-black">{children}</div>
      </div>
      <div aria-hidden className="mx-auto aspect-[2.2/1] w-[13%] bg-linear-to-b from-[#1b1d24] to-[#3b3f4a] [clip-path:polygon(12%_0,88%_0,100%_100%,0_100%)]" />
      <div aria-hidden className="mx-auto aspect-[24/1] w-[32%] rounded-t-full rounded-b-md bg-[#2b2e37] shadow-[0_12px_24px_-6px_rgb(0_0_0/0.6)]" />
    </div>
  );
}
