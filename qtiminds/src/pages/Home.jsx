// import { Link } from 'react-router-dom'
// import { ArrowRight, Users, Cpu, Sparkles, GraduationCap } from 'lucide-react'
// import Reveal from '../components/Reveal.jsx'
// import SectionHead from '../components/SectionHead.jsx'
// import FeatureCard from '../components/FeatureCard.jsx'
// import { DiagramBox, Stack } from '../components/Diagram.jsx'
// import ProjectShowcase from '../components/ProjectShowcase.jsx'
// import CTA from '../components/CTA.jsx'

// export default function Home() {
//   return (
//     <>
//       <section className="relative flex min-h-[600px] items-center overflow-hidden bg-[#071e32] text-white">
//         <img src="/images/hero.webp" alt="" className="absolute inset-0 h-full w-full object-cover" />
//         <div className="absolute inset-0 bg-gradient-to-r from-[#041226]/90 via-[#041226]/55 to-transparent" />
//         <div className="container-x relative py-24">
//           <div className="animate-fadeIn">
//             <span className="eyebrow eyebrow-light">Semiconductor • Embedded • Edge AI</span>
//             <h1 className="h1 max-w-[700px] !text-white">
//               Deep Engineering<br /><em className="not-italic text-teal-light">Smarter Innovation</em>
//             </h1>
//             <p className="max-w-[620px] text-[17px] text-[#d4e4ed]">
//               Specialized engineering talent, embedded software expertise and practical AI innovation for tomorrow's technology platforms.
//             </p>
//             <div className="mt-7 flex flex-wrap gap-3">
//               <Link to="/engineering" className="btn">Explore Engineering <ArrowRight size={16} /></Link>
//               <Link to="/contact" className="btn btn-outline">Talk to Our Team</Link>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="section bg-soft">
//         <div className="container-x">
//           <SectionHead eyebrow="Our Focus" title="Four capabilities. One engineering mindset." text="Deep technical understanding, flexible engagement and hands-on execution." />
//           <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//             <FeatureCard icon={Users} title="Engineering Talent" text="Find technically aligned engineers for semiconductor, embedded and validation teams." to="/talent" />
//             <FeatureCard icon={Cpu} title="Engineering Services" text="Platform software, Android/Linux, drivers, validation and automation." to="/engineering" delay={100} />
//             <FeatureCard icon={Sparkles} title="Edge AI & Innovation" text="Working prototypes in vision, gestures, driver monitoring and offline voice AI." to="/edge-ai" delay={200} />
//             <FeatureCard icon={GraduationCap} title="QTI Academy" text="Practical embedded engineering education and campus AI challenges." to="/academy" delay={300} />
//           </div>
//         </div>
//       </section>

//       <section className="section">
//         <div className="container-x grid items-center gap-12 lg:grid-cols-[.82fr_1.18fr]">
//           <Reveal from="left">
//             <span className="eyebrow">How We Help</span>
//             <h2 className="h2">From platform challenges to dependable execution.</h2>
//             <p className="lead mb-4">Engineering expertise should be easy to understand. These are the layers where QTIMINDS brings relevant skills and problem-solving.</p>
//             {['Embedded and Linux/Android platforms', 'SoC and compute validation', 'System debugging and automation', 'Specialized engineering talent'].map((t) => <div key={t} className="tick">{t}</div>)}
//             <div className="mt-6"><Link to="/engineering" className="btn btn-secondary">View Capabilities <ArrowRight size={16} /></Link></div>
//           </Reveal>
//           <Reveal from="right" delay={120}>
//             <DiagramBox title="Illustrative platform engineering stack" caption="Technology stack diagram · Not a claim of full-service delivery at every layer">
//               <Stack layers={['Applications & System Experience', 'Android / Linux Platform Software', 'BSP • HAL • Drivers • Interfaces', 'System Validation & Automation', 'Semiconductor / SoC Hardware']} />
//             </DiagramBox>
//           </Reveal>
//         </div>
//       </section>

//       <section className="section bg-soft">
//         <div className="container-x">
//           <SectionHead eyebrow="Built, not just discussed" title="Explore our Edge AI prototypes." text="Four internal demonstrations developed with accessible laptop and webcam resources." />
//           <ProjectShowcase />
//           <Reveal className="mt-8"><Link to="/edge-ai" className="btn btn-secondary">See All Four Prototypes <ArrowRight size={16} /></Link></Reveal>
//         </div>
//       </section>

//       <CTA eyebrow="Start a conversation" title="Need engineering talent or platform expertise?" text="Tell us the challenge. We'll discuss the relevant capabilities and next steps." />
//     </>
//   )
// }




import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Users,
  Cpu,
  Sparkles,
  GraduationCap,
  UserRound,
  UsersRound,
  Wrench,
} from 'lucide-react'

import Reveal from '../components/Reveal.jsx'
import SectionHead from '../components/SectionHead.jsx'
import FeatureCard from '../components/FeatureCard.jsx'
import { DiagramBox, Stack } from '../components/Diagram.jsx'
import CTA from '../components/CTA.jsx'
import ProjectShowcase from '../components/ProjectShowcase.jsx'



const engagementModels = [
  {
    icon: UserRound,
    title: 'Staff Augmentation',
    text: 'Technically aligned engineers to strengthen existing engineering teams and accelerate project execution.',
  },
  {
    icon: UsersRound,
    title: 'Dedicated Engineering Teams',
    text: 'Focused engineering teams aligned with your technical requirements, workflows and project objectives.',
  },
  {
    icon: Wrench,
    title: 'Project-Based Services',
    text: 'Focused development, prototyping, validation and automation services for specific engineering challenges.',
  },
]



export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[600px] items-center overflow-hidden bg-[#071e32] text-white">
        <img
          src="/images/hero.webp"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#041226]/90 via-[#041226]/55 to-transparent" />

        <div className="container-x relative py-24">
          <div className="animate-fadeIn">
            <span className="eyebrow eyebrow-light">
              Semiconductor • Embedded • Edge AI
            </span>

            <h1 className="h1 max-w-[700px] !text-white">
              Deep Engineering
              <br />
              <em className="not-italic text-teal-light">
                Smarter Innovation
              </em>
            </h1>

            <p className="max-w-[620px] text-[17px] text-[#d4e4ed]">
              Helping technology companies accelerate product development
              through specialized engineering talent, embedded software
              expertise and practical AI innovation.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/engineering" className="btn">
                Explore Engineering <ArrowRight size={16} />
              </Link>

              <Link to="/contact" className="btn btn-outline">
                Talk to Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="section bg-soft">
        <div className="container-x">
          <SectionHead
            eyebrow="Our Focus"
            title="Four capabilities. One engineering mindset."
            text="Deep technical understanding, flexible engagement and hands-on execution."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <FeatureCard
              icon={Users}
              title="Engineering Talent"
              text="Technically aligned engineers for semiconductor, embedded software, platform development and validation programs."
              to="/talent"
            />

            <FeatureCard
              icon={Cpu}
              title="Engineering Services"
              text="Expertise in Android/Linux platforms, BSP, device drivers, SoC validation and test automation."
              to="/engineering"
              delay={100}
            />

            <FeatureCard
              icon={Sparkles}
              title="Edge AI & Innovation"
              text="Hands-on innovation in computer vision, intelligent monitoring, offline AI and smart connected devices."
              to="/edge-ai"
              delay={200}
            />

            <FeatureCard
              icon={GraduationCap}
              title="QTI Academy"
              text="Industry-aligned embedded engineering training, practical AI workshops and engineering capability development."
              to="/academy"
              delay={300}
            />
          </div>
        </div>
      </section>

      {/* How We Help */}
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[.82fr_1.18fr]">
          <Reveal from="left">
            <span className="eyebrow">How We Help</span>

            <h2 className="h2">
              From platform challenges to dependable execution.
            </h2>

            <p className="lead mb-4">
              Engineering expertise should be easy to understand.
              These are the layers where QTIMINDS brings relevant
              skills and problem-solving.
            </p>

            {[
              'Embedded and Linux/Android platforms',
              'SoC and compute validation',
              'System debugging and automation',
              'Specialized engineering talent',
            ].map((t) => (
              <div key={t} className="tick">
                {t}
              </div>
            ))}

            <div className="mt-6">
              <Link to="/engineering" className="btn btn-secondary">
                View Capabilities <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>

          <Reveal from="right" delay={120}>
            <DiagramBox
              title="Illustrative platform engineering stack"
              caption="Technology stack diagram · Not a claim of full-service delivery at every layer"
            >
              <Stack
                layers={[
                  'Applications & System Experience',
                  'Android / Linux Platform Software',
                  'BSP • HAL • Drivers • Interfaces',
                  'System Validation & Automation',
                  'Semiconductor / SoC Hardware',
                ]}
              />
            </DiagramBox>
          </Reveal>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="section bg-soft">
        <div className="container-x">
          <SectionHead
            eyebrow="How We Engage"
            title="Flexible engagement. Focused execution."
            text="Choose an engagement model that aligns with your engineering requirements, team structure and project goals."
          />

          <div className="grid gap-5 md:grid-cols-3">
            {engagementModels.map((item, index) => {
              const Icon = item.icon

              return (
                <Reveal key={item.title} delay={index * 100}>
                  <div className="h-full rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="mb-4 inline-flex rounded-xl bg-soft p-3">
                      <Icon size={26} />
                    </div>

                    <h3 className="h3 mb-3">{item.title}</h3>

                    <p className="text-sm leading-7 text-gray-600">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

     {/* Edge AI Prototypes */}
<section className="section bg-soft">
  <div className="container-x">
    <SectionHead
      eyebrow="Built, not just discussed"
      title="Explore our Edge AI prototypes."
      text="Four internal demonstrations developed with accessible laptop and webcam resources."
    />

    <ProjectShowcase />

    <Reveal className="mt-8">
      <Link to="/edge-ai" className="btn btn-secondary">
        See All Four Prototypes <ArrowRight size={16} />
      </Link>
    </Reveal>
  </div>
</section>

      {/* CTA */}
      <CTA
        eyebrow="Start a conversation"
        title="Need engineering talent or platform expertise?"
        text="Tell us the challenge. We'll discuss the relevant capabilities and next steps."
      />
    </>
  )
}
