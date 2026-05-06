import HeroSection from "@/components/hero";
import { statsData, featuresData, howItWorksData } from "@/data/landing";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { testimonialsData } from "@/data/landing";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="mt-40">

      {/* HERO */}
      <HeroSection />

      {/* STATS */}
      <section className="py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {statsData.map((item, index) => (
            <div key={index} className="p-4">
              <div className="text-4xl font-bold text-blue-600 mb-2">
                {item.value}
              </div>
              <div className="text-gray-600">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="w-full py-20 flex justify-center">
        <div className="w-full max-w-6xl px-4">

          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold">
              Everything you need to manage your finances
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {featuresData.map((feature, index) => (
              <Card key={index} className="h-full">
                <CardContent className="space-y-4 pt-4 text-center">

                  {/* ICON */}
                  <div className="text-2xl">{feature.icon}</div>

                  <h3 className="font-semibold">{feature.title}</h3>
                  <p className="text-gray-500">{feature.description}</p>

                </CardContent>
              </Card>
            ))}
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="w-full py-20 flex justify-center">
        <div className="w-full max-w-6xl px-4">

          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {howItWorksData.map((step, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center p-6 rounded-xl border shadow-sm hover:shadow-md transition"
              >

                {/* ICON (DIRECT) */}
                <div className="mb-4">
                  {step.icon}
                </div>

                {/* TITLE */}
                <h3 className="text-lg font-semibold mb-2">
                  {step.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="text-gray-500 text-sm">
                  {step.description}
                </p>

              </div>
            ))}
          </div>

        </div>
      </section>
      {/* ............... */}

   <section className="w-full py-20 flex justify-center">
  <div className="w-full max-w-6xl px-4">

    {/* Heading */}
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold">
        What Our Users Say
      </h2>
    </div>

    {/* Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
      {testimonialsData.map((testimonial, index) => (
        <Card key={index} className="h-full">
          <CardContent className="p-6 flex flex-col justify-between h-full">

            {/* Top Section (Image + Name) */}
            <div className="flex items-center gap-4 mb-4">
              <Image
                src={testimonial.image}
                alt={testimonial.name}
                width={50}
                height={50}
                className="rounded-full"
              />

              <div>
                <div className="font-semibold">
                  {testimonial.name}
                </div>
                <div className="text-sm text-gray-500">
                  {testimonial.role}
                </div>
              </div>
            </div>

            {/* Quote */}
            <p className="text-gray-600 text-sm leading-relaxed">
              “{testimonial.quote}”
            </p>

          </CardContent>
        </Card>
      ))}
    </div>

  </div>
</section>

{/* ............................. */}

<section className="w-full pt-16 sm:pt-20 pb-8 bg-blue-600 flex justify-center">
  <div className="w-full max-w-4xl px-4 text-center">

    {/* Heading */}
    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
      Ready to Take Control of your Finances?
    </h2>

    {/* Description */}
    <p className="text-blue-100 mb-8 text-sm sm:text-base md:text-lg max-w-1xl mx-auto leading-relaxed">
      Join thousands of users who are already managing their finances smarter with Finexis
      
    </p>

    {/* Button */}
     <Link href="/dashboard" className="inline-block">
      <button
  className="
  relative
  bg-white text-blue-600
  px-6 sm:px-8 py-3
  rounded-lg font-semibold text-sm sm:text-base
  transition-all duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)]
  shadow-[0_6px_0_0_#bfdbfe,0_8px_20px_rgba(59,130,246,0.2)]
  hover:shadow-[0_8px_0_0_#93c5fd,0_12px_30px_rgba(59,130,246,0.3)]
  hover:scale-[1.02] hover:-translate-y-1
  active:shadow-[0_2px_0_0_#bfdbfe] active:translate-y-1 active:scale-[0.99]
  active:duration-75
  cursor-pointer
"
>
  Start Free Trial
</button>
    </Link>
      

  </div>
</section>
    </div>
  );
}