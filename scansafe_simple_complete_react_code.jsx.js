export default function ScanSafe() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Navbar */}
      <header className="flex items-center justify-between px-6 py-4 shadow-md">
        <h1 className="text-3xl font-bold text-slate-900">
          Scan<span className="text-green-500">Safe</span>
        </h1>

        <button className="bg-green-500 text-white px-5 py-2 rounded-xl font-semibold">
          Get Started
        </button>
      </header>

      {/* Hero Section */}
      <section className="bg-slate-950 text-white px-6 py-24">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-bold leading-tight">
              Emergency Help Through Smart QR Technology
            </h2>

            <p className="mt-6 text-lg text-gray-300">
              Attach a ScanSafe QR sticker to your vehicle. In emergencies,
              anyone can scan and instantly contact your family.
            </p>

            <div className="mt-8 flex gap-4">
              <button className="bg-green-500 px-7 py-3 rounded-2xl font-semibold text-lg">
                Activate for ₹49
              </button>

              <button className="border border-white px-7 py-3 rounded-2xl">
                Learn More
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="bg-white text-black rounded-[2rem] p-6 shadow-2xl w-80">
              <div className="h-56 rounded-2xl bg-gray-200 flex items-center justify-center text-2xl font-bold text-gray-500">
                QR CODE
              </div>

              <h3 className="mt-5 text-2xl font-bold text-slate-900">
                ScanSafe Emergency QR
              </h3>

              <p className="mt-3 text-gray-600">
                One Scan Can Save a Life
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-slate-900">
            Features
          </h2>

          <div className="grid md:grid-cols-4 gap-6 mt-14">
            {[
              ["Emergency Contact", "Instantly call family members"],
              ["QR Technology", "Fast emergency access"],
              ["Save Contact", "Save number quickly"],
              ["112 Support", "Emergency quick call"],
            ].map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-3xl shadow-lg">
                <div className="text-5xl">🚗</div>

                <h3 className="mt-5 text-xl font-bold text-green-500">
                  {item[0]}
                </h3>

                <p className="mt-3 text-gray-600">
                  {item[1]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-slate-900">
            How It Works
          </h2>

          <div className="grid md:grid-cols-4 gap-8 mt-14">
            {[
              "Register Vehicle",
              "Add Contacts",
              "Generate QR",
              "Paste on Vehicle",
            ].map((step, index) => (
              <div key={index}>
                <div className="w-20 h-20 rounded-full bg-green-500 text-white text-3xl flex items-center justify-center mx-auto font-bold shadow-xl">
                  {index + 1}
                </div>

                <h3 className="mt-6 text-xl font-semibold">
                  {step}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-slate-950 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold">
            Simple Pricing
          </h2>

          <div className="bg-white text-black rounded-[2rem] p-10 mt-12 shadow-2xl max-w-md mx-auto">
            <h3 className="text-5xl font-bold text-green-500">
              ₹49
            </h3>

            <p className="mt-3 text-gray-500">
              One Time Activation
            </p>

            <div className="mt-8 space-y-4 text-left">
              <p>✅ Emergency QR</p>
              <p>✅ Family Contact</p>
              <p>✅ Save Contact</p>
              <p>✅ QR Sticker</p>
              <p>✅ Emergency Numbers</p>
            </div>

            <button className="mt-10 bg-green-500 text-white px-8 py-4 rounded-2xl font-bold text-lg w-full">
              Activate Now
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 text-center border-t">
        <h2 className="text-3xl font-bold text-slate-900">
          Scan<span className="text-green-500">Safe</span>
        </h2>

        <p className="mt-4 text-gray-600">
          One Scan Can Save a Life
        </p>

        <p className="mt-6 text-gray-400 text-sm">
          © 2026 ScanSafe. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
