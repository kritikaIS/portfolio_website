import React from "react";
import { useInView } from "react-intersection-observer";

const Highlights = () => {
  // Define refs and inView states for each animated section
  const { ref: sectionRef, inView: sectionInView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const { ref: titleRef, inView: titleInView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
    delay: 100,
  });

  const { ref: collapse1Ref, inView: collapse1InView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
    delay: 200,
  });

  const { ref: collapse2Ref, inView: collapse2InView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
    delay: 300,
  });

  const { ref: collapse3Ref, inView: collapse3InView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
    delay: 400,
  });

  const { ref: collapse4Ref, inView: collapse4InView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
    delay: 400,
  });

  const { ref: collapse5Ref, inView: collapse5InView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
    delay: 500,
  });

  const { ref: collapse6Ref, inView: collapse6InView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
    delay: 600,
  });

  return (
    <div
      id="highlights"
      className={`pt-48 px-[5%] ${
        sectionInView ? "animate__animated animate__fadeIn" : "opacity-0"
      }`}
      ref={sectionRef}
    >
      <div
        ref={titleRef}
        className={`${
          titleInView
            ? "animate__animated animate__zoomIn animate__delay-0s"
            : "opacity-0"
        }`}
      >
        <h1
          style={{ fontFamily: "Krona One" }}
          className="text-4xl text-center gradient-text md:text-5xl"
        >
          HIGHLIGHTS
        </h1>
      </div>
      <div className="flex flex-col gap-4 pt-28 px-[10%]">
        <div className={`collapse collapse-arrow rounded-xl ${collapse1InView ? "animate__animated animate__fadeInUp animate__delay-0s" : "opacity-0"}`} ref={collapse1Ref}>
          <input type="checkbox" name="my-accordion-2" />
          <div className="collapse-title font-black text-xl">🏆 Deloitte Hacksplosion 2026 — Penultimate Round</div>
          <div className="collapse-content text-sm flex flex-col gap-4">
            <p>
              Reached the penultimate round of Deloitte India's flagship national hackathon out of 60+ shortlisted teams across 32 colleges including IIT Madras, NIT Delhi, BITS Pilani, and BIT Mesra. Built an end-to-end AI-powered financial audit automation platform with a multi-agent anomaly detection pipeline, no-code scalable tool framework, and Human-in-the-Loop validation module. Designed the C.R.A.F.T Framework — a DRY-by-design modular architecture. Leveraged Deloitte's GenW.AI platform for natural language querying over financial data.
            </p>
          </div>
        </div>
        <div className={`collapse collapse-arrow rounded-xl ${collapse2InView ? "animate__animated animate__fadeInUp animate__delay-0s" : "opacity-0"}`} ref={collapse2Ref}>
          <input type="checkbox" name="my-accordion-2" />
          <div className="collapse-title font-black text-xl">🧠 Yantra 2026 — Central Hack Penultimate Round</div>
          <div className="collapse-content text-sm">
            Advanced to the penultimate round of Yantra 2026 Central Hack at VIT Vellore. Proposed an Explainable Decision Intelligence Framework combining EfficientNet-B0 with a meta-level probabilistic fusion learner (Random Forest + XGBoost ensemble) for PCB defect classification. Hybrid model achieved 97.9% test accuracy and macro F1-score of 0.963 on the DeepPCB benchmark, outperforming standalone baselines.
          </div>
        </div>
        <div className={`collapse collapse-arrow rounded-xl ${collapse3InView ? "animate__animated animate__fadeInUp animate__delay-0s" : "opacity-0"}`} ref={collapse3Ref}>
          <input type="checkbox" name="my-accordion-2" />
          <div className="collapse-title font-black text-xl">☁️ Oracle Cloud Infrastructure Certifications</div>
          <div className="collapse-content text-sm flex flex-col gap-4">
            <p>
              Earned three Oracle Cloud Infrastructure 2025 certifications — demonstrating expertise across cloud AI services, foundational AI concepts, and modern DevOps practices.
            </p>
            <div className="flex gap-2 flex-wrap">
              <a target="_blank" href="https://drive.google.com/file/d/16HlfBXoYbUM_3maC9rO-ABEG5TD_WsUk/view?usp=sharing" className="btn btn-primary rounded-lg">Generative AI Professional</a>
              <a target="_blank" href="https://drive.google.com/file/d/1wLr2ly6KAGuUGe9k8QMhhdPoAv8zUcr3/view?usp=sharing" className="btn btn-primary rounded-lg">AI Foundations Associate</a>
              <a target="_blank" href="https://drive.google.com/file/d/1NmR-u4bXTDDAkZE2oRMMXK6a2ny2tXL8/view?usp=sharing" className="btn btn-primary rounded-lg">DevOps Professional</a>
            </div>
          </div>
        </div>
        <div className={`collapse collapse-arrow rounded-xl ${collapse4InView ? "animate__animated animate__fadeInUp animate__delay-0s" : "opacity-0"}`} ref={collapse4Ref}>
          <input type="checkbox" name="my-accordion-2" />
          <div className="collapse-title font-black text-xl">🛒 Walmart Global Tech — Advanced Software Engineering</div>
          <div className="collapse-content text-sm">
            Completed Walmart Global Tech's Advanced Software Engineering Job Simulation via Forage (May 2026), covering Advanced Data Structures, Software Architecture, Relational Database Design, and Data Munging — applying industry-level engineering practices to real-world problem scenarios.
          </div>
        </div>
        <div className={`collapse collapse-arrow rounded-xl ${collapse5InView ? "animate__animated animate__fadeInUp animate__delay-0s" : "opacity-0"}`} ref={collapse5Ref}>
          <input type="checkbox" name="my-accordion-2" />
          <div className="collapse-title font-black text-xl">🌐 Core Committee Member — ISTE-VIT</div>
          <div className="collapse-content text-sm">
            Serving as Core Committee Member for Web Development & Management at ISTE-VIT since June 2024. Led development for Horizon 2024-25, ISTE-VIT's national-level technical fest attracting 1000+ student visitors. Managed high-traffic deployments ensuring 100% uptime during major events and collaborated with cross-functional teams using Git workflows.
          </div>
        </div>
        <div className={`collapse collapse-arrow rounded-xl ${collapse6InView ? "animate__animated animate__fadeInUp animate__delay-0s" : "opacity-0"}`} ref={collapse6Ref}>
          <input type="checkbox" name="my-accordion-2" />
          <div className="collapse-title font-black text-xl">📜 MERN Full Stack Certification — Ethnus Codemithra</div>
          <div className="collapse-content text-sm flex flex-col gap-4">
            <p>
              Completed the MERN Full Stack Certification Program by Ethnus Codemithra, covering end-to-end web development with MongoDB, Express.js, React.js, and Node.js — reinforcing practical skills in building and deploying full-stack applications.
            </p>
            <a target="_blank" href="https://drive.google.com/file/d/10bLefoUNjymLPyOzABPr4iW3dfh3dsdo/view?usp=sharing" className="btn btn-primary rounded-lg w-30">Link</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Highlights;
