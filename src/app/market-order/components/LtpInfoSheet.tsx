'use client';

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function LtpInfoSheet({ open, onClose }: Props) {
  return (
    <>
      <div
        className={`absolute inset-0 bg-black/40 z-20 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      <div
        className={`absolute bottom-0 left-0 right-0 bg-white rounded-t-[20px] z-30 transition-transform duration-300 ease-out ${
          open ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-[36px] h-[4px] bg-[#d1d1d6] rounded-full" />
        </div>

        <div className="px-5 pt-2 pb-6 flex flex-col gap-4">
          <h2 className="text-[20px] font-semibold text-[#0e0f11]">What is LTP?</h2>

          <p className="text-[15px] text-[#3c3c43] leading-relaxed">
            <span className="font-semibold text-[#0e0f11]">LTP (Last Traded Price)</span> is the price at which the most recent transaction for an options contract was executed.
          </p>

          <div className="bg-[#f7f7f7] rounded-[12px] px-4 py-4 flex flex-col gap-3">
            <div>
              <p className="text-[13px] font-semibold text-[#0e0f11] mb-[2px]">Why it matters</p>
              <p className="text-[13px] text-[#636363] leading-relaxed">LTP gives you a real-time snapshot of market sentiment and the current fair value of an option.</p>
            </div>
            <div className="h-[1px] bg-[#e9e9e9]" />
            <div>
              <p className="text-[13px] font-semibold text-[#0e0f11] mb-[2px]">LTP vs Bid / Offer</p>
              <p className="text-[13px] text-[#636363] leading-relaxed">The Bid is the highest price a buyer will pay; the Offer (Ask) is the lowest a seller will accept. LTP is the last price agreed between a buyer and seller.</p>
            </div>
            <div className="h-[1px] bg-[#e9e9e9]" />
            <div>
              <p className="text-[13px] font-semibold text-[#0e0f11] mb-[2px]">Tip</p>
              <p className="text-[13px] text-[#636363] leading-relaxed">For liquid options, LTP is usually close to the midpoint of Bid and Offer. For illiquid contracts, there may be a wide spread.</p>
            </div>
          </div>
        </div>

        <div className="flex justify-center py-3">
          <div className="w-[144px] h-[5px] bg-black rounded-full" />
        </div>
      </div>
    </>
  );
}
