export default function PotPage() {
  return (
    <div className="flex flex-1 flex-col items-center px-5 pt-14 pb-6 gap-6">
      {/* Jackpot display */}
      <div className="flex flex-col items-center gap-1 text-center">
        <p className="text-base text-black/40">Today's Pot</p>
        <h1 className="text-6xl font-bold tracking-tight">$456,231.29</h1>
        <p className="text-base text-black/40">Drawing in 2:49:35</p>
      </div>

      {/* Batch progress */}
      <div className="w-full rounded-2xl bg-white py-4 space-y-2.5">
        <div className="flex justify-between text-sm">
          <span className="text-black/40">Current batch</span>
          <span className="font-medium">$0.73 / $1.00</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-black/10">
          <div
            className="h-full rounded-full bg-[#5000ff] transition-all"
            style={{ width: "73%" }}
          />
        </div>
        <p className="text-xs text-black/40">
          4 contributors · closes when full
        </p>
      </div>

      {/* CTA */}
      <button className="w-full rounded-2xl bg-[#5000ff] py-4 text-lg font-semibold text-white active:opacity-90">
        Buy tickets
      </button>
    </div>
  )
}
