"use client"

import { useState } from "react"
import { Header } from "@/components/fenix/header"
import { Hero } from "@/components/fenix/hero"
import { UrgencyStrip } from "@/components/fenix/urgency-strip"
import { Offerings } from "@/components/fenix/offerings"
import { Story } from "@/components/fenix/story"
import { Testimonials } from "@/components/fenix/testimonials"
import { Pricing } from "@/components/fenix/pricing"
import { Team } from "@/components/fenix/team"
import { DonationForm } from "@/components/fenix/donation-form"
import { FAQ } from "@/components/fenix/faq"
import { ContactChoice } from "@/components/fenix/contact-choice"
import { FinalCTA } from "@/components/fenix/final-cta"
import { Footer } from "@/components/fenix/footer"
import { FloatingCTA } from "@/components/fenix/floating-cta"
import { Divider } from "@/components/fenix/divider"

export default function ProjetoFenix() {
  const [selectedPlan, setSelectedPlan] = useState<number | undefined>(undefined)

  return (
    <>
      <Header />
      <main>
        <Hero />
        <UrgencyStrip />
        <Divider />
        <Offerings />
        <Divider />
        <Story />
        <Divider />
        <Testimonials />
        <Divider />
        <Pricing onSelectPlan={setSelectedPlan} />
        <Team />
        <Divider />
        <DonationForm selectedPlan={selectedPlan} />
        <Divider />
        <FAQ />
        <Divider />
        <ContactChoice />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  )
}
