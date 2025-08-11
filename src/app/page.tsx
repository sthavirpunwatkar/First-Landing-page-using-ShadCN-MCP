import Link from "next/link";
import Script from "next/script";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HeroHeadline } from "@/components/hero-headline";
import { TestimonialsMarquee } from "@/components/testimonials-marquee";

export default function Home() {
  return (
    <main className="relative min-h-[100svh] w-full overflow-hidden">
      {/* Load Unicorn Studio scripts (global) */}
      <Script
        id="unicornstudio-loader"
        src="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.29/dist/unicornStudio.umd.js"
        strategy="afterInteractive"
      />
      <Script
        id="unicornstudio-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
(function initUnicornStudio(){
  var attempts = 0;
  function tryInit(){
    var us = window.UnicornStudio;
    if (us) {
      if (!us.isInitialized) {
        us.init();
        us.isInitialized = true;
      }
      return;
    }
    if (attempts++ < 50) setTimeout(tryInit, 100);
  }
  tryInit();
})();
          `,
        }}
      />

      {/* Hero: Unicorn project full-bleed; text overlays left, bottom-aligned */}
      <section className="relative h-[100svh] w-full">
        {/* Unicorn project (fills hero) */}
        <div
          id="us-bg"
          data-us-project="idMkbem3M3aurOlkWjEd"
          className="absolute inset-0 h-full w-full"
          style={{ width: "100%", height: "100%" }}
        />

        {/* Overlay content */}
        <div className="relative z-10 h-full">
          <div className="mx-auto h-full w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex">
            <div className="mt-auto mb-16 sm:mb-20 md:mb-24 lg:mb-28">
              <HeroHeadline
                text="INTELLIGENT ANALYTICS, FINALLY."
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight"
              />
              <p className="mt-4 max-w-xl text-base sm:text-lg text-muted-foreground">
                AI-driven website analytics and sales insights for modern teams. Understand behavior, predict revenue, and act—faster.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="#try"
                  className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-1 focus-visible:outline-ring focus-visible:ring-0"
                >
                  Try it out
                </Link>
                <Link
                  href="#docs"
                  className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-5 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-1 focus-visible:outline-ring focus-visible:ring-0"
                >
                  Learn more
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TestimonialsMarquee />

      {/* Features */}
      <section id="features" className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 sm:mb-10">
            <Badge className="mb-3" variant="secondary">Why StatsAI</Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">Everything you need to grow</h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">Unified analytics and AI-assisted insights help you understand users, ship better, and close more deals.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              { title: "Session Intelligence", desc: "Replay journeys with AI callouts on friction points and conversion drivers." },
              { title: "Attribution that Works", desc: "See true multi-touch influence from first visit to paid conversion." },
              { title: "Predictive Scoring", desc: "Auto-rank leads and accounts with revenue likelihood models." },
              { title: "AI Reports", desc: "Ask plain-English questions and get charts, tables, and next steps." },
              { title: "Pipeline Insights", desc: "Spot risks early and route actions to sales and success tools." },
              { title: "Privacy First", desc: "Cookieless, GDPR/CCPA friendly analytics with regional hosting options." },
            ].map((f) => (
              <Card key={f.title}>
                <CardHeader>
                  <CardTitle>{f.title}</CardTitle>
                  <CardDescription>{f.desc}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-muted-foreground">Designed for marketing, product, and sales teams.</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-16 sm:py-20 border-t">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 sm:mb-10">
            <Badge className="mb-3" variant="secondary">Simple pricing</Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">Scale with confidence</h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">Transparent plans for every stage. No surprises.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {[
              { name: "Starter", price: "$0", desc: "For personal projects and evaluation.", cta: "Get started" },
              { name: "Growth", price: "$49", desc: "For growing teams that need more.", cta: "Choose Growth" },
              { name: "Scale", price: "Custom", desc: "For high-volume and enterprise needs.", cta: "Contact sales" },
            ].map((p, i) => (
              <Card key={p.name} className={i === 1 ? "border-primary/40" : undefined}>
                <CardHeader>
                  <CardTitle className="flex items-baseline justify-between">
                    <span>{p.name}</span>
                    <span className="text-2xl font-bold">{p.price}</span>
                  </CardTitle>
                  <CardDescription>{p.desc}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link
                    href="#"
                    className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
                  >
                    {p.cta}
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="customers" className="py-16 sm:py-20 border-t">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 sm:mb-10">
            <Badge className="mb-3" variant="secondary">Loved by teams</Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">Results that speak</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {[
              { initials: "AL", quote: "StatsAI gives us answers, not dashboards. Our activation rate jumped 18%.", name: "Ana Lopez", role: "Head of Growth, Flux" },
              { initials: "JB", quote: "We finally see which campaigns actually drive pipeline.", name: "James Brown", role: "Marketing Lead, Aurora" },
              { initials: "SK", quote: "The AI reports feel like a teammate. We ship faster.", name: "Sara Kim", role: "Product Manager, North" },
            ].map((t) => (
              <Card key={t.initials}>
                <CardHeader>
                  <CardTitle className="text-base font-medium">“{t.quote}”</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback>{t.initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-sm font-medium">{t.name}</div>
                      <div className="text-xs text-muted-foreground">{t.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="docs" className="py-16 sm:py-20 border-t">
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">FAQs</h2>
            <p className="mt-2 text-muted-foreground">Everything you need to know about StatsAI.</p>
          </div>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="q1">
              <AccordionTrigger>Is StatsAI GDPR compliant?</AccordionTrigger>
              <AccordionContent>Yes. We support regional hosting and cookieless tracking modes.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="q2">
              <AccordionTrigger>Do you support source-of-truth integrations?</AccordionTrigger>
              <AccordionContent>We integrate with common CRMs, data warehouses, and ad platforms.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="q3">
              <AccordionTrigger>Can I try it for free?</AccordionTrigger>
              <AccordionContent>Absolutely. Our Starter plan is free with generous limits.</AccordionContent>
            </AccordionItem>
          </Accordion>
    </div>
      </section>
    </main>
  );
}
