"use client";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-3xl shadow-2xl p-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-16 -mb-16"></div>
          
          <div className="relative z-10">
            <div className="text-center mb-6">
              <div className="text-5xl mb-4">📚</div>
              <h1 className="text-2xl font-bold mb-2">My Education Journey</h1>
              <div className="w-16 h-1 bg-white/50 mx-auto rounded-full"></div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 transform hover:scale-105 transition-transform">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">✅</div>
                  <div>
                    <div className="font-semibold text-lg">Primary School</div>
                    <div className="text-sm text-white/80">Std 1-8 ✓ Completed</div>
                  </div>
                </div>
              </div>

              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 transform hover:scale-105 transition-transform">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">✅</div>
                  <div>
                    <div className="font-semibold text-lg">Secondary School</div>
                    <div className="text-sm text-white/80">Form 1-4 ✓ Completed</div>
                  </div>
                </div>
              </div>

              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 transform hover:scale-105 transition-transform">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">✅</div>
                  <div>
                    <div className="font-semibold text-lg">University</div>
                    <div className="text-sm text-white/80">Year 1-4 ✓ Completed</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-amber-500/30 backdrop-blur-sm border-2 border-amber-300/50 rounded-2xl p-5 mb-6">
              <div className="text-center">
                <div className="text-4xl mb-2">😅</div>
                <div className="font-bold text-xl mb-2">PLOT TWIST!</div>
                <div className="text-base leading-relaxed">
                  Turns out I didn&apos;t finish it all... 
                  <br />
                  <span className="text-sm italic">
                    But I&apos;m reading these instead:
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-white/30 backdrop-blur-sm rounded-xl p-3 flex items-center gap-3">
                <div className="text-2xl">📖</div>
                <div className="text-sm font-medium">
                  &quot;How to Make Money in Stocks in Kenya&quot;
                </div>
              </div>
              <div className="bg-white/30 backdrop-blur-sm rounded-xl p-3 flex items-center gap-3">
                <div className="text-2xl">💼</div>
                <div className="text-sm font-medium">
                  &quot;Building a Profitable Business&quot;
                </div>
              </div>
            </div>

            <div className="mt-6 text-center">
              <div className="text-xs text-white/70 italic">
                Who needs a degree when you have hustle? 💪🇰🇪
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center text-sm text-gray-600">
          <p>Screenshot this for your WhatsApp status! 📱</p>
        </div>
      </div>
    </div>
  );
}
