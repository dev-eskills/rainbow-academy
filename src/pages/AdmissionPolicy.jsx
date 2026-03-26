function AdmissionPolicy() {
  return (
    <div className="bg-slate-50">
      <section className="px-4 py-10 sm:py-12">
        <div className="mx-auto max-w-4xl space-y-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Admission Policy
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Transparent, child-centric admissions process.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700 sm:text-base">
              <li>Admissions are subject to seat availability and age eligibility as per school norms.</li>
              <li>Parents may be invited for a short interaction and campus orientation.</li>
              <li>
                Required documents typically include birth certificate, Aadhar, address proof, and previous report card.
              </li>
              <li>Fee payment schedules and transport options are shared during counselling.</li>
            </ul>
            <p className="mt-3 text-xs text-slate-500">
              For detailed requirements per grade, please submit an enquiry on the Contact page.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AdmissionPolicy

