// import { Cpu, Smartphone, CircuitBoard, ShieldCheck, RefreshCw, Globe } from 'lucide-react'
// import PageHero from '../components/PageHero.jsx'
// import Reveal from '../components/Reveal.jsx'
// import FeatureCard from '../components/FeatureCard.jsx'
// import EcosystemSection from '../components/EcosystemSection.jsx'
// import { DiagramBox, Stack, Flow } from '../components/Diagram.jsx'

// export default function Engineering() {
//   return (
//     <>
//       <PageHero eyebrow="Engineering Services" title={<>Complex platforms.<br />Focused engineering.</>} text="Embedded software, Android/Linux, SoC validation and test automation where technical depth matters." cta={{ to: '/contact', label: 'Discuss Your Engineering Need' }} />

//       <section className="section">
//         <div className="container-x grid items-center gap-12 lg:grid-cols-[1.16fr_.84fr]">
//           <Reveal from="left">
//             <DiagramBox title="Engineering across the software stack" caption="Layered architecture · conceptual coverage">
//               <Stack layers={['Application & UX Layer', 'Android / Embedded Linux', 'Drivers • BSP • HAL • Boot', 'PCIe • USB • Storage • Multimedia', 'SoC / Board Platform']} />
//             </DiagramBox>
//           </Reveal>
//           <Reveal from="right" delay={120}>
//             <span className="eyebrow">Core Domains</span>
//             <h2 className="h2">Where we focus.</h2>
//             {['Embedded C/C++ and device software', 'Android platform and kernel integration', 'SoC / compute platform engineering', 'Functional, stability and power validation', 'Test automation and engineering dashboards', 'Focused full-stack development'].map((t) => <div key={t} className="tick">{t}</div>)}
//           </Reveal>
//         </div>
//       </section>

//       <section className="section bg-soft">
//         <div className="container-x">
//           <Reveal><span className="eyebrow">Service Capabilities</span><h2 className="h2">Choose the engineering expertise you need.</h2></Reveal>
//           <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
//             <FeatureCard icon={Cpu} title="Embedded Software" text="C/C++, Linux, firmware, BSP, drivers and hardware interfaces." pills={['C/C++', 'Drivers', 'BSP']} />
//             <FeatureCard icon={Smartphone} title="Android & Linux" text="Kernel integration, HAL adaptation, platform debugging and compatibility validation." pills={['AOSP', 'HAL', 'Kernel']} delay={100} />
//             <FeatureCard icon={CircuitBoard} title="SoC & Compute" text="Platform software, interfaces, bring-up support and diagnostics." pills={['SoC', 'PCIe', 'Storage']} delay={200} />
//             <FeatureCard icon={ShieldCheck} title="Platform Validation" text="Functional, regression, multimedia, power, performance and stability tests." pills={['System', 'Stability']} />
//             <FeatureCard icon={RefreshCw} title="Test Automation" text="Python frameworks, test orchestration, diagnostics and reporting." pills={['Python', 'CI', 'Logs']} delay={100} />
//             <FeatureCard icon={Globe} title="Digital Platforms" text="React, Node.js, API-driven applications, dashboards and workflows." pills={['React', 'Node.js']} delay={200} />
//           </div>
//         </div>
//       </section>

      

//       <EcosystemSection />

//       <section className="section">
//         <div className="container-x">
//           <Reveal>
//             <DiagramBox title="Illustrative validation lifecycle" caption="Workflow visualization · suitable for validation and automation sections">
//               <Flow stackOnMobile steps={['Requirements', 'Test Design', 'Execution', 'Debug & Triage', 'Regression']} />
//             </DiagramBox>
//           </Reveal>
//         </div>
//       </section>
//     </>
//   )
// }


import {
  Cpu,
  Smartphone,
  CircuitBoard,
  ShieldCheck,
  RefreshCw,
  Globe,
  Users,
  Layers,
  BriefcaseBusiness,
} from 'lucide-react'

import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import FeatureCard from '../components/FeatureCard.jsx'
import EcosystemSection from '../components/EcosystemSection.jsx'
import { DiagramBox, Stack, Flow } from '../components/Diagram.jsx'

export default function Engineering() {
  return (
    <>
      <PageHero
        eyebrow="Engineering Services"
        title={
          <>
            Complex platforms.
            <br />
            Focused engineering.
          </>
        }
        text="Embedded software, Android/Linux platform engineering, system validation and test automation for complex technology ecosystems."
        cta={{
          to: '/contact',
          label: 'Discuss Your Engineering Need',
        }}
      />

      {/* Engineering Stack & Core Domains */}
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1.16fr_.84fr]">
          <Reveal from="left">
            <DiagramBox
              title="Engineering across the software stack"
              caption="Layered architecture · conceptual coverage"
            >
              <Stack
                layers={[
                  'Application & UX Layer',
                  'Android / Embedded Linux',
                  'Drivers • BSP • HAL • Boot',
                  'PCIe • USB • Storage • Multimedia',
                  'SoC / Board Platform',
                ]}
              />
            </DiagramBox>
          </Reveal>

          <Reveal from="right" delay={120}>
            <span className="eyebrow">Core Domains</span>
            <h2 className="h2">Where we focus.</h2>

            <div className="mt-5">
              {[
                'Embedded C/C++ and device software',
                'Android platform and kernel integration',
                'SoC and compute platform engineering',
                'Functional, stability and power validation',
                'Test automation and engineering dashboards',
                'Focused full-stack development',
              ].map((t) => (
                <div key={t} className="tick">
                  {t}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Service Capabilities */}
      <section className="section bg-soft">
        <div className="container-x">
          <Reveal>
            <span className="eyebrow">Service Capabilities</span>
            <h2 className="h2">
              Engineering expertise for real-world challenges.
            </h2>
            <p className="mt-4 max-w-3xl text-muted">
              From device-level software to system validation and digital
              applications, our engineering capabilities support teams
              building, integrating and testing complex platforms.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              icon={Cpu}
              title="Embedded Software"
              text="Embedded C/C++, firmware, Linux-based software, BSP integration, device drivers and hardware interfaces."
              pills={['C/C++', 'Drivers', 'BSP']}
            />

            <FeatureCard
              icon={Smartphone}
              title="Android & Linux"
              text="Android platform development, kernel integration, HAL adaptation, system debugging and compatibility validation."
              pills={['AOSP', 'HAL', 'Kernel']}
              delay={100}
            />

            <FeatureCard
              icon={CircuitBoard}
              title="SoC & Compute"
              text="Platform software, board-level integration support, hardware interfaces, diagnostics and system bring-up support."
              pills={['SoC', 'PCIe', 'Storage']}
              delay={200}
            />

            <FeatureCard
              icon={ShieldCheck}
              title="Platform Validation"
              text="Functional, regression, multimedia, power, performance and system stability testing across platform environments."
              pills={['System', 'Stability']}
            />

            <FeatureCard
              icon={RefreshCw}
              title="Test Automation"
              text="Automation frameworks, test orchestration, regression execution, log analysis, diagnostics and reporting."
              pills={['Python', 'CI', 'Logs']}
              delay={100}
            />

            <FeatureCard
              icon={Globe}
              title="Digital Platforms"
              text="Full-stack web applications, API-driven systems, dashboards, workflow tools and scalable digital solutions."
              pills={['React', 'Node.js']}
              delay={200}
            />
          </div>
        </div>
      </section>

      {/* Why QTIMINDS */}
      <section className="section">
        <div className="container-x">
          <Reveal>
            <span className="eyebrow">Why QTIMINDS</span>
            <h2 className="h2">
              Industry experience.
              <br />
              Engineering mindset.
            </h2>

            <p className="mt-5 max-w-3xl text-muted">
              Founded by IIT alumni and experienced technology professionals,
              QTIMINDS brings engineering knowledge and industry experience
              from leading technology companies to software and platform
              engineering challenges.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <Reveal>
              <div className="h-full rounded-2xl border border-line p-6">
                <Cpu className="mb-4 h-8 w-8 text-primary" />
                <h3 className="h3">Technical Depth</h3>
                <p className="mt-3 text-muted">
                  Focused engineering across embedded software, platform
                  integration, validation and digital technologies.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="h-full rounded-2xl border border-line p-6">
                <Layers className="mb-4 h-8 w-8 text-primary" />
                <h3 className="h3">Industry Perspective</h3>
                <p className="mt-3 text-muted">
                  Engineering experience shaped by real-world technology
                  environments, system complexity and development practices.
                </p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="h-full rounded-2xl border border-line p-6">
                <Users className="mb-4 h-8 w-8 text-primary" />
                <h3 className="h3">Collaborative Execution</h3>
                <p className="mt-3 text-muted">
                  Engineers who work alongside customer teams, adapt to
                  technical workflows and contribute to defined engineering
                  goals.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Engineering Engagement Models */}
      <section className="section">
        <div className="container-x">
          <Reveal>
            <span className="eyebrow">How We Work</span>
            <h2 className="h2">
              Flexible engineering engagement models.
            </h2>
            <p className="mt-4 max-w-3xl text-muted">
              We work with organizations through flexible engagement
              approaches based on their technical requirements, team
              structure and project goals.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <Reveal>
              <div className="h-full rounded-2xl border border-line p-6">
                <Users className="mb-4 h-8 w-8 text-primary" />
                <h3 className="h3">Engineering Staff Augmentation</h3>
                <p className="mt-3 text-muted">
                  Engineers who integrate into existing customer teams
                  to support development, validation, debugging and
                  engineering execution.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="h-full rounded-2xl border border-line p-6">
                <Layers className="mb-4 h-8 w-8 text-primary" />
                <h3 className="h3">Dedicated Engineering Teams</h3>
                <p className="mt-3 text-muted">
                  Dedicated engineering resources aligned with customer
                  requirements, technical workflows and project priorities.
                </p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="h-full rounded-2xl border border-line p-6">
                <BriefcaseBusiness className="mb-4 h-8 w-8 text-primary" />
                <h3 className="h3">Project-Based Engineering</h3>
                <p className="mt-3 text-muted">
                  Defined engineering assignments covering development,
                  integration, validation, automation and prototyping.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Engineering Ecosystem */}
      <EcosystemSection />

      {/* Validation Lifecycle */}
      <section className="section">
        <div className="container-x">
          <Reveal>
            <DiagramBox
              title="Engineering validation lifecycle"
              caption="An iterative approach to validation, debugging and quality improvement"
            >
              <Flow
                stackOnMobile
                steps={[
                  'Requirements',
                  'Test Design',
                  'Execution',
                  'Debug & Triage',
                  'Regression',
                ]}
              />
            </DiagramBox>
          </Reveal>
        </div>
      </section>
    </>
  )
}