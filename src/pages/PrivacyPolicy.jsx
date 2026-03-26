function PrivacyPolicy() {
  return (
    <div className="bg-slate-50">
      <section className="px-4 py-10 sm:py-12">
        <div className="mx-auto max-w-4xl space-y-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Privacy Policy</h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              How we collect, use, and protect information shared on this website.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700 sm:text-base">
              <li>We collect information you submit via forms (name, phone, email, message) to respond to your enquiry.</li>
              <li>We do not sell your personal information.</li>
              <li>We may contact you via phone/WhatsApp/email regarding admissions and related queries.</li>
              <li>We retain enquiry data only as long as needed for admissions communication and recordkeeping.</li>
            </ul>
            <p className="mt-3 text-xs text-slate-500">
              For privacy requests, please contact admissions@rainbowacademy.edu.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default PrivacyPolicy

