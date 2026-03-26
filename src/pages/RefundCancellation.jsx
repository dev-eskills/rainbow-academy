function RefundCancellation() {
  return (
    <div className="bg-slate-50">
      <section className="px-4 py-10 sm:py-12">
        <div className="mx-auto max-w-4xl space-y-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Refund &amp; Cancellation
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              General guidelines for fees, cancellations, and refunds.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700 sm:text-base">
              <li>
                Registration and admission fees may be non-refundable unless stated otherwise in the fee schedule.
              </li>
              <li>Refunds, if applicable, are processed after verification and may take several working days.</li>
              <li>Transport/service fees may follow separate terms depending on usage period.</li>
            </ul>
            <p className="mt-3 text-xs text-slate-500">
              For the official fee and refund rules, please contact the school office.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default RefundCancellation

