"use client"

import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

type Testimonial = {
  initials: string
  name: string
  company: string
  quote: string
}

const ROW_A: Testimonial[] = Array.from({ length: 10 }).map((_, i) => ({
  initials: ["AL","JB","SK","MT","RC","PG","NL","VC","ZT","HM"][i % 10],
  name: [
    "Ana Lopez",
    "James Brown",
    "Sara Kim",
    "Maya Tran",
    "Rafael Costa",
    "Priya Gupta",
    "Noah Lee",
    "Vera Chen",
    "Zane Taylor",
    "Hana Mori",
  ][i % 10],
  company: [
    "Flux",
    "Aurora",
    "North",
    "Voyage",
    "Orbit",
    "Nimbus",
    "Pulse",
    "Vector",
    "Zenith",
    "Harbor",
  ][i % 10],
  quote: [
    "StatsAI gives us answers, not dashboards.",
    "We finally see which campaigns drive pipeline.",
    "AI reports feel like a teammate.",
    "Attribution clarity improved our ROAS.",
    "Predictive scoring is spot on.",
    "Our activation rate jumped 18%.",
    "Faster insights, faster shipping.",
    "Great for PMM and Product.",
    "Unified analytics that makes sense.",
    "From guesswork to growth.",
  ][i % 10],
}))

const ROW_B: Testimonial[] = Array.from({ length: 10 }).map((_, i) => ({
  initials: ["DG","EL","FP","GS","HT","IV","JW","KX","LY","MO"][i % 10],
  name: [
    "Daniel Green",
    "Ella Liu",
    "Farah Patel",
    "Gabe Silva",
    "Helena Torres",
    "Ivan Volkov",
    "Jade Williams",
    "Kai Xu",
    "Liam Young",
    "Mila Ortiz",
  ][i % 10],
  company: [
    "Beacon",
    "Delta",
    "Summit",
    "Vertex",
    "Quanta",
    "Nexa",
    "Horizon",
    "Helix",
    "Apex",
    "Cosmos",
  ][i % 10],
  quote: [
    "From chaos to clarity.",
    "We ship decisions, not just features.",
    "Sales loves the pipeline insights.",
    "Our board updates got easier.",
    "Actionable AI, finally.",
    "Privacy-first was a must.",
    "Everyone is on the same page.",
    "Answers in minutes, not months.",
    "Great partnership with our data team.",
    "It just clicks.",
  ][i % 10],
}))

function Row({ items, direction = "left" as const }) {
  const isLeft = direction === "left"
  const className = isLeft ? "marquee-left" : "marquee-right"

  return (
    <div className="relative w-full overflow-hidden">
      <div className={cn("flex w-[200%]", className)}>
        {[...items, ...items].map((t, idx) => (
          <Card key={`${t.initials}-${idx}`} className="mr-4 min-w-[280px]">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback>{t.initials}</AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <div className="text-sm font-medium truncate">{t.name}</div>
                  <div className="text-xs text-muted-foreground truncate">{t.company}</div>
                </div>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">“{t.quote}”</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

export function TestimonialsMarquee() {
  return (
    <section className="py-12 sm:py-16 border-t">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <Row items={ROW_A} direction="left" />
        <Row items={ROW_B} direction="right" />
      </div>
    </section>
  )
} 