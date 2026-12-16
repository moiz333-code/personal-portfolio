import type { Metadata } from "next";
import { HorizontalLine } from "@/app/components/HorizontalLine";
import { getTimeOfDayGreeting } from "app/lib/utils";
import Link from "next/link";
import React from "react";
import { ShadowBox } from "@/app/components/ShadowBox";
import { Resume } from "app/components/Resume";
import { GridWrapper } from "@/app/components/GridWrapper";
import { AboutTrackPattern } from "@/app/components/AboutTrackPattern";
import { Photo } from "@/app/components/Photo";

export const metadata: Metadata = {
  title: "About Muhammad Moiz Hassan",
  description:
    "Muhammad Moiz Hassan is Co-Founder & COO at Xaibridge in Lahore, Pakistan, leading AI, fintech, prop firm and healthcare builds.",
};

export default function AboutPage() {
  const timeOfDayGreeting = getTimeOfDayGreeting();

  return (
    <div className="relative mx-auto mt-14 max-w-[1240px] px-6">
      <div className="relative space-y-10 md:space-y-16">
        {/* Title */}
        <GridWrapper className="space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-around lg:px-24">
            <div className="order-2 mx-auto max-w-lg lg:order-1 lg:m-0 lg:max-w-3xl lg:pr-12">
              <div className="text-center text-sm font-medium text-[#1faa45] lg:text-left">
                <span>{timeOfDayGreeting}</span>
              </div>
              <h1 className="mx-auto max-w-2xl text-balance text-center text-4xl font-black uppercase leading-[1.05] tracking-tight text-text-primary md:text-5xl lg:text-left lg:text-6xl">
                Muhammad Moiz Hassan, COO at Xaibridge.
              </h1>
            </div>
            <div className="order-1 my-12 flex-shrink-0 lg:order-2 lg:my-0">
              <div className="relative mx-auto w-full max-w-[400px]">
                <div className="relative grid grid-cols-3">
                  <div className="relative z-20 -translate-y-2">
                    <Photo
                      width={140}
                      height={140}
                      src="/images/dp.jpg"
                      alt="Moiz Hassan"
                      direction="left"
                    />
                  </div>
                  <div className="relative z-30">
                    <Photo
                      width={140}
                      height={140}
                      src="/images/dp2.jpg"
                      alt="Moiz Hassan"
                      direction="right"
                    />
                  </div>
                  <div className="relative z-20 translate-y-4">
                    <Photo
                      width={140}
                      height={140}
                      src="/images/isb.webp"
                      alt="Moiz Hassan"
                      direction="left"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </GridWrapper>

        <span className="absolute left-1/2 top-40 -translate-y-1/2 translate-x-1/2">
          <HorizontalLine />
        </span>

        {/* About */}
        <div className="relative space-y-8 text-center">
          <div className="space-y-4">
            <GridWrapper>
              <div className="text-center text-sm font-medium text-[#1faa45]">
                <span>About</span>
              </div>
            </GridWrapper>
            <GridWrapper>
              <h2 className="mx-auto max-w-xl text-balance text-3xl font-medium leading-[40px] tracking-tighter text-text-primary">
                Who M Moiz Hassan is and what he builds
              </h2>
            </GridWrapper>
          </div>
          <div className="relative h-fit w-full overflow-hidden">
            <div className="absolute left-0 top-0 w-full md:left-4 lg:left-[355px] xl:left-[455px]">
              <AboutTrackPattern />
            </div>

            {/* Section 1 */}
            <div className="grid grid-cols-1 gap-8 py-12 pr-12 lg:grid-cols-2 lg:items-center lg:justify-between lg:py-32 lg:pb-20 xl:py-32">
              <div className="flex flex-col items-center text-left lg:order-2 lg:items-start">
                <div className="mb-8 lg:hidden">
                  <div className="relative mx-auto w-fit">
                    <ShadowBox width={188} height={278}></ShadowBox>
                    <img
                      className="absolute left-0 top-0 h-[270px] w-[180px] rotate-[-8deg] rounded-lg object-cover shadow"
                      src="/knights_kwest.jpg"
                      alt=""
                    />
                  </div>
                </div>
                <h2 className="mb-6 w-full text-balance text-3xl font-medium leading-[40px] tracking-tighter text-text-primary">
                  Who I am
                </h2>
                <p className="mb-6 text-base leading-8 text-text-secondary">
                I&apos;m Muhammad Moiz Hassan, usually written M Moiz Hassan or Moiz Hassan. I&apos;m Co-Founder & COO at Xaibridge, based in Lahore, Pakistan. I run operations day to day: delivery timelines, team capacity, client KPIs, and the systems that keep every project on track.
                </p>
              </div>
              <div className="hidden lg:order-1 lg:block">
                <div className="relative mx-auto w-fit">
                  <ShadowBox width={188} height={278}></ShadowBox>
                  <img
                    className="absolute left-0 top-0 h-[270px] w-[180px] rotate-[-8deg] rounded-lg object-cover shadow"
                    src="/knights_kwest.jpg"
                    alt=""
                  />
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div className="grid grid-cols-1 gap-8 py-24 lg:grid-cols-2 lg:items-center lg:justify-between lg:pl-12">
              <div className="flex flex-col items-center text-left lg:items-start">
                <div className="mb-8 lg:hidden">
                  <div className="relative mx-auto w-fit">
                    <ShadowBox width={188} height={278}></ShadowBox>
                    <img
                      className="absolute left-0 top-0 h-[270px] w-[180px] rotate-[8deg] rounded-lg object-cover shadow"
                      src="/images/dp2.jpg"
                      alt="Moiz Hassan"
                    />
                  </div>
                </div>
                <h2 className="mb-6 w-full text-balance text-3xl font-medium leading-[40px] tracking-tighter text-text-primary">
                What I build
                </h2>
                <div className="mb-6 space-y-3 text-base leading-8 text-text-secondary">
                  <p className="flex items-start gap-3">
                    <span className="text-[#1faa45]">▸</span>
                    <Link href="/services/ai-bots-and-agents" className="underline underline-offset-4">AI agents and chatbots</Link>
                  </p>
                  <p className="flex items-start gap-3">
                    <span className="text-[#1faa45]">▸</span>
                    <Link href="/services/ai-cost-reduction" className="underline underline-offset-4">AI cost reduction</Link>
                  </p>
                  <p className="flex items-start gap-3">
                    <span className="text-[#1faa45]">▸</span>
                    <Link href="/services/crm-admin-desks" className="underline underline-offset-4">Custom CRMs and admin desks</Link>
                  </p>
                  <p className="flex items-start gap-3">
                    <span className="text-[#1faa45]">▸</span>
                    <Link href="/services/prop-firm-platform" className="underline underline-offset-4">Prop firm platforms</Link>
                  </p>
                  <p className="flex items-start gap-3">
                    <span className="text-[#1faa45]">▸</span>
                    <Link href="/services/forex-broker-platform" className="underline underline-offset-4">Forex broker platforms</Link>
                  </p>
                  <p className="flex items-start gap-3">
                    <span className="text-[#1faa45]">▸</span>
                    <Link href="/services/payment-gateways" className="underline underline-offset-4">Payment gateway integrations</Link>
                  </p>
                </div>
              </div>
              <div className="hidden lg:block">
                <div className="relative mx-auto w-fit">
                  <ShadowBox width={188} height={278}></ShadowBox>
                  <img
                    className="absolute left-0 top-0 h-[270px] w-[180px] rotate-[8deg] rounded-lg object-cover shadow"
                    src="/images/dp2.jpg"
                    alt="Moiz Hassan"
                  />
                </div>
              </div>
            </div>

            {/* Section 3 */}
            <div className="grid grid-cols-1 gap-8 pr-12 lg:grid-cols-2 lg:items-center lg:justify-between xl:py-24">
              <div className="flex flex-col items-center text-left lg:order-2 lg:items-start">
                <div className="mb-8 lg:hidden">
                  <div className="relative mx-auto w-fit">
                    <ShadowBox width={188} height={278}></ShadowBox>
                    <img
                      className="absolute left-0 top-0 h-[270px] w-[180px] rotate-[-8deg] rounded-lg object-cover shadow"
                      src="/images/isb_globe.webp"
                      alt="Moiz Hassan"
                    />
                  </div>
                </div>
                <h2 className="mb-4 w-full text-balance text-3xl font-medium leading-[40px] tracking-tighter text-text-primary">
                How we work
                </h2>
                <p className="mb-4 text-base leading-7 text-text-secondary">
                  Instead of paying for big platforms that force you into their rules, we build custom in-house systems around your requirements.
                </p>
                <p className="mb-4 text-base leading-7 text-text-secondary">
                  That means fewer tools to manage, clearer numbers, and software that matches how your business actually runs. I work remote, on site, or hybrid, in any time zone.
                </p>
              </div>
              <div className="hidden lg:block">
                <div className="relative mx-auto w-fit">
                  <ShadowBox width={188} height={278}></ShadowBox>
                  <img
                    className="absolute left-0 top-0 h-[270px] w-[180px] rotate-[-8deg] rounded-lg object-cover shadow"
                    src="/images/isb_globe.webp"
                    alt="Moiz Hassan"
                  />
                </div>
              </div>
            </div>

            {/* Section 4 */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center lg:justify-between lg:py-32 lg:pl-12 xl:py-24">
              <div className="flex flex-col items-center text-left lg:items-start">
                <div className="mb-8 lg:hidden">
                  <div className="relative mx-auto w-fit">
                    <ShadowBox width={188} height={278}></ShadowBox>
                    <img
                      className="absolute left-0 top-0 h-[270px] w-[180px] rotate-[8deg] rounded-lg object-cover shadow"
                      src="/images/dp.jpg"
                      alt="Moiz Hassan"
                    />
                  </div>
                </div>
                <h2 className="mb-6 w-full text-balance text-3xl font-medium leading-[40px] tracking-tighter text-text-primary">
                My role at Xaibridge
                </h2>
                <p className="mb-4 text-base leading-7 text-text-secondary">
                  I co-founded Xaibridge and lead operations, delivery, and client teams across AI, SaaS, fintech, prop firms, and healthcare builds.
                </p>
                <p className="mb-3 text-base font-medium leading-7 text-text-primary">
                  Day to day I am responsible for:
                </p>
                <div className="mb-4 space-y-1 text-base leading-7 text-text-secondary">
                  <p className="flex items-start gap-3">
                    <span className="text-[#1faa45]">▸</span>
                    <span>Managing delivery from first call to deploy</span>
                  </p>
                  <p className="flex items-start gap-3">
                    <span className="text-[#1faa45]">▸</span>
                    <span>Creating scalable workflows and quality assurance systems</span>
                  </p>
                  <p className="flex items-start gap-3">
                    <span className="text-[#1faa45]">▸</span>
                    <span>Working closely with clients to convert business goals into digital products</span>
                  </p>
                  <p className="flex items-start gap-3">
                    <span className="text-[#1faa45]">▸</span>
                    <span>Overseeing performance metrics, deadlines, and deployment strategies</span>
                  </p>
                </div>
              </div>
              <div className="hidden lg:block">
                <div className="relative mx-auto w-fit">
                  <ShadowBox width={188} height={278}></ShadowBox>
                  <img
                    className="absolute left-0 top-0 h-[270px] w-[180px] rotate-[8deg] rounded-lg object-cover shadow"
                    src="/images/dp.jpg"
                    alt="Moiz Hassan"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* About */}
        <div className="relative space-y-8 text-center">
          <div className="space-y-4">
            <GridWrapper>
              <div className="text-center text-sm font-medium text-[#1faa45]">
                <span>Experience</span>
              </div>
            </GridWrapper>
            <GridWrapper>
              <h2 className="mx-auto max-w-lg text-balance text-3xl font-medium leading-[40px] tracking-tighter text-text-primary">
                My work history
              </h2>
            </GridWrapper>
          </div>
        </div>
        <div className="space-y-16">
          <GridWrapper>
            <Resume />
          </GridWrapper>
          {/* <div className="flex justify-center">
            <Button variant="secondary">Download Resume</Button>
          </div> */}
        </div>


        {/* Newsletter */}
        {/* <NewsletterSignUp /> */}
      </div>
    </div>
  );
}
