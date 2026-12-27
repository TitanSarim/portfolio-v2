"use client";
import React, { useEffect } from "react";

function Portfolio() {
  function Playing() {
    // Stacked cards are taller than a phone screen, so pinning would hide their
    // lower part (including the video controls). Let them scroll normally.
    if (window.matchMedia("(max-width: 991px)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const cards = document.querySelectorAll(".cards .card-item");
    let stickDistance = 0;

    const firstCardST = ScrollTrigger.create({
      trigger: cards[0],
      start: "center center",
    });

    const lastCardST = ScrollTrigger.create({
      trigger: cards[cards.length - 1],
      start: "bottom bottom",
    });

    cards.forEach((card, index) => {
      const scale = 1 - (cards.length - index) * 0.025;
      const scaleDown = gsap.to(card, {
        scale: scale,
        transformOrigin: "50% " + (lastCardST.start + stickDistance),
      });

      ScrollTrigger.create({
        trigger: card,
        start: "center center",
        end: () => lastCardST.start + stickDistance,
        pin: true,
        pinSpacing: false,
        ease: "none",
        animation: scaleDown,
        toggleActions: "restart none none reverse",
      });
    });
  }
  useEffect(() => {
    Playing();

    // Clean up function
    return () => {
      // Dispose GSAP ScrollTrigger instances
      ScrollTrigger.getAll().forEach((instance) => instance.kill());
    };
  }, []);
  return (
    <section id="projects" className="work-card section-padding pb-0">
      <div className="container">
        <div className="sec-head mb-80">
          <div className="d-flex align-items-center">
            <div>
              <span className="sub-title main-color mb-5">My Portfolio</span>
              <h3 className="fw-600 fz-50 text-u d-rotate wow">
                <span className="rotate-text">
                  Selected <span className="fw-200">Works.</span>
                </span>
              </h3>
            </div>
            <div className="ml-auto vi-more">
              <a
                href="https://www.linkedin.com/in/sarimxahid/details/projects/"
                target="_blank"
                rel="noopener noreferrer"
                className="butn butn-sm butn-bord radius-30"
              >
                <span>View All</span>
              </a>
              <span className="icon ti-arrow-top-right"></span>
            </div>
          </div>
        </div>
        <div className="cards">
          <div className="card-item sub-bg">
            <div className="row">
              <div className="col-lg-5">
                <div className="cont">
                  <div>
                    <div className="mb-15">
                      <span className="tag">AI Agents</span>
                      <span className="tag">Odoo ERP</span>
                      <span className="tag">Human Approval</span>
                    </div>
                    <h4>Odoo Pilot — AI Workspace for Odoo Teams</h4>
                  </div>
                  <div>
                    <p>
                      Developed at Byte Legion. AI agents turn client
                      requirements into scoped estimates, configure Odoo, build
                      custom modules and turn Figma designs into Odoo websites.
                      Nothing runs until an authorised person approves it, and
                      every run keeps an execution history.
                    </p>
                    <a
                      href="https://odoopilot.ai/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline mt-15"
                    >
                      <span className="text main-color sub-title">
                        Visit odoopilot.ai <i className="ti-arrow-top-right"></i>
                      </span>
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-lg-7">
                <div className="img gallery-carousel">
                  <div className="gallery-track">
                    <img
                      src="/assets/imgs/works/odoopilot/odoopilot-1.png"
                      alt="Odoo Pilot: Today dashboard"
                    />
                    <img
                      src="/assets/imgs/works/odoopilot/odoopilot-5.png"
                      alt="Odoo Pilot: Requirement discovery and estimate"
                    />
                    <img
                      src="/assets/imgs/works/odoopilot/odoopilot-4.png"
                      alt="Odoo Pilot: Opportunities pipeline"
                    />
                    <img
                      src="/assets/imgs/works/odoopilot/odoopilot-2.png"
                      alt="Odoo Pilot: Pilot assistant panel"
                    />
                    {/* Duplicate for seamless loop */}
                    <img
                      src="/assets/imgs/works/odoopilot/odoopilot-1.png"
                      alt="Odoo Pilot: Today dashboard"
                    />
                    <img
                      src="/assets/imgs/works/odoopilot/odoopilot-5.png"
                      alt="Odoo Pilot: Requirement discovery and estimate"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="card-item sub-bg">
            <div className="row">
              <div className="col-lg-5">
                <div className="cont">
                  <div>
                    <div className="mb-15">
                      <span className="tag">Qwen3 8B</span>
                      <span className="tag">Voice AI</span>
                      <span className="tag">English / Arabic</span>
                    </div>
                    <h4>AI Customer Support Agent</h4>
                  </div>
                  <div>
                    <p>
                      Voice and text support agent on a self-hosted,
                      GPU-accelerated model, with no cloud AI calls. It looks up orders, cites
                      store policy in its answers, resists prompt tricks and
                      opens a ticket for a human once the customer confirms.
                      Median text reply: 2.3s. Demo uses sample store data.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-7">
                <div className="img text-center">
                  <video
                    controls
                    playsInline
                    preload="none"
                    poster="/assets/imgs/works/ai-support-agent/poster.jpg"
                    aria-label="AI customer support agent demo"
                    style={{
                      width: "min(100%, 440px, 56vh)",
                      height: "auto",
                      aspectRatio: "4 / 5",
                      borderRadius: "10px",
                    }}
                  >
                    <source
                      src="/assets/imgs/works/ai-support-agent/demo.mp4"
                      type="video/mp4"
                    />
                  </video>
                </div>
              </div>
            </div>
          </div>
          <div className="card-item sub-bg">
            <div className="row">
              <div className="col-lg-5">
                <div className="cont">
                  <div>
                    <div className="mb-15">
                      <a href="/portfolio-grid" className="tag">
                        React Native
                      </a>
                      <a href="/portfolio-grid" className="tag">
                        Mapbox
                      </a>
                      <a href="/portfolio-grid" className="tag">
                        AWS
                      </a>
                    </div>
                    <h4>Barbunny — Restaurant Discovery App</h4>
                  </div>
                  <div>
                    <p>
                      Mobile app for restaurant visibility: maps, reservations,
                      staff & dishes, realtime offers via WebSockets and push
                      notifications.
                    </p>
                    {/* <a href="/project-details" className="underline mt-15">
                      <span className="text main-color sub-title">
                        View Details <i className="ti-arrow-top-right"></i>
                      </span>
                    </a> */}
                  </div>
                </div>
              </div>
              <div className="col-lg-7">
                <div className="img gallery-carousel">
                  <div className="gallery-track">
                    <img
                      src="/assets/imgs/works/barbunny/barbunny-1.png"
                      alt="Barbunny App Screenshot 1"
                    />
                    <img
                      src="/assets/imgs/works/barbunny/barbunny-2.png"
                      alt="Barbunny App Screenshot 2"
                    />
                    <img
                      src="/assets/imgs/works/barbunny/barbunny-3.png"
                      alt="Barbunny App Screenshot 3"
                    />
                    <img
                      src="/assets/imgs/works/barbunny/barbunny-4.png"
                      alt="Barbunny App Screenshot 4"
                    />
                    {/* Duplicate for seamless loop */}
                    <img
                      src="/assets/imgs/works/barbunny/barbunny-1.png"
                      alt="Barbunny App Screenshot 1"
                    />
                    <img
                      src="/assets/imgs/works/barbunny/barbunny-2.png"
                      alt="Barbunny App Screenshot 2"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="card-item sub-bg">
            <div className="row">
              <div className="col-lg-5">
                <div className="cont">
                  <div>
                    <div className="mb-15">
                      <a href="/portfolio-grid" className="tag">
                        Vue
                      </a>
                      <a href="/portfolio-grid" className="tag">
                        Kafka
                      </a>
                      <a href="/portfolio-grid" className="tag">
                        Redis
                      </a>
                    </div>
                    <h4>AI Shop Solution — Sales CRM (Auto)</h4>
                  </div>
                  <div>
                    <p>
                      CRM for car dealerships with agentic AI features built on
                      GPT‑5 and customized GLM models for chat, sales insights
                      and content generation, plus Form.io workflows, realtime
                      updates and microservices.
                    </p>
                    {/* <a href="/project-details" className="underline mt-15">
                      <span className="text main-color sub-title">
                        View Details <i className="ti-arrow-top-right"></i>
                      </span>
                    </a> */}
                  </div>
                </div>
              </div>
              <div className="col-lg-7">
                <div className="img gallery-carousel">
                  <div className="gallery-track">
                    <img
                      src="/assets/imgs/works/aishop/ai-shop-solution.png"
                      alt="AI Shop Solution Screenshot 1"
                    />
                    <img
                      src="/assets/imgs/works/aishop/ai-shop-solution-2.png"
                      alt="AI Shop Solution Screenshot 2"
                    />
                    <img
                      src="/assets/imgs/works/aishop/ai-shop-solution-3.png"
                      alt="AI Shop Solution Screenshot 3"
                    />
                    <img
                      src="/assets/imgs/works/aishop/ai-shop-solution-4.png"
                      alt="AI Shop Solution Screenshot 4"
                    />
                    {/* Duplicate for seamless loop */}
                    <img
                      src="/assets/imgs/works/aishop/ai-shop-solution.png"
                      alt="AI Shop Solution Screenshot 1"
                    />
                    <img
                      src="/assets/imgs/works/aishop/ai-shop-solution-2.png"
                      alt="AI Shop Solution Screenshot 2"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="card-item sub-bg">
            <div className="row">
              <div className="col-lg-5">
                <div className="cont">
                  <div>
                    <div className="mb-15">
                      <a href="/portfolio-grid" className="tag">
                        Next.js
                      </a>
                      <a href="/portfolio-grid" className="tag">
                        Kafka
                      </a>
                      <a href="/portfolio-grid" className="tag">
                        Redis
                      </a>
                    </div>
                    <h4>Jetolink — Scholarships & Jobs Portal</h4>
                  </div>
                  <div>
                    <p>
                      Multi‑role platform with payments, credits, and realtime
                      chat; microservices architecture for scalable deployments.
                    </p>
                    {/* <a href="/project-details" className="underline mt-15">
                      <span className="text main-color sub-title">
                        View Details <i className="ti-arrow-top-right"></i>
                      </span>
                    </a> */}
                  </div>
                </div>
              </div>
              <div className="col-lg-7">
                <div className="img gallery-carousel">
                  <div className="gallery-track">
                    <img
                      src="/assets/imgs/works/jetolink/Jetolink.png"
                      alt="Jetolink Portal"
                    />
                    {/* Duplicate for seamless loop */}
                    <img
                      src="/assets/imgs/works/jetolink/Jetolink.png"
                      alt="Jetolink Portal"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="card-item sub-bg">
            <div className="row">
              <div className="col-lg-5">
                <div className="cont">
                  <div>
                    <div className="mb-15">
                      <a href="/portfolio-grid" className="tag">
                        Next.js
                      </a>
                      <a href="/portfolio-grid" className="tag">
                        TypeScript
                      </a>
                      <a href="/portfolio-grid" className="tag">
                        PostgreSQL
                      </a>
                    </div>
                    <h4>Travelcation — UAE Travel Platform</h4>
                  </div>
                  <div>
                    <p>
                      Vendor onboarding, attractions booking, payments,
                      insurance docs; microservices backend with Node.js and
                      integrations.
                    </p>
                    {/* <a href="/project-details" className="underline mt-15">
                      <span className="text main-color sub-title">
                        View Details <i className="ti-arrow-top-right"></i>
                      </span>
                    </a> */}
                  </div>
                </div>
              </div>
              <div className="col-lg-7">
                <div className="img gallery-carousel">
                  <div className="gallery-track">
                    <img
                      src="/assets/imgs/works/travelcation/1.png"
                      alt="Travelcation Platform Screenshot 1"
                    />
                    <img
                      src="/assets/imgs/works/travelcation/2.png"
                      alt="Travelcation Platform Screenshot 2"
                    />
                    {/* Duplicate for seamless loop */}
                    <img
                      src="/assets/imgs/works/travelcation/1.png"
                      alt="Travelcation Platform Screenshot 1"
                    />
                    <img
                      src="/assets/imgs/works/travelcation/2.png"
                      alt="Travelcation Platform Screenshot 2"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="card-item sub-bg">
            <div className="row">
              <div className="col-lg-5">
                <div className="cont">
                  <div>
                    <div className="mb-15">
                      <a href="/portfolio-grid" className="tag">
                        WhatsApp Bot
                      </a>
                      <a href="/portfolio-grid" className="tag">
                        Twilio
                      </a>
                      <a href="/portfolio-grid" className="tag">
                        Kafka
                      </a>
                    </div>
                    <h4>Kupi — Transport Ticketing (Africa)</h4>
                  </div>
                  <div>
                    <p>
                      WhatsApp chatbot to search routes and buy tickets; SaaS
                      admin panel for operators built with Next.js and
                      PostgreSQL.
                    </p>
                    {/* <a href="/project-details" className="underline mt-15">
                      <span className="text main-color sub-title">
                        View Details <i className="ti-arrow-top-right"></i>
                      </span>
                    </a> */}
                  </div>
                </div>
              </div>
              <div className="col-lg-7">
                <div className="img gallery-carousel">
                  <div className="gallery-track">
                    <img
                      src="/assets/imgs/works/kupi/1.png"
                      alt="Kupi Ticketing Screenshot 1"
                    />
                    <img
                      src="/assets/imgs/works/kupi/2.png"
                      alt="Kupi Ticketing Screenshot 2"
                    />
                    <img
                      src="/assets/imgs/works/kupi/3.png"
                      alt="Kupi Ticketing Screenshot 3"
                    />
                    <img
                      src="/assets/imgs/works/kupi/4.png"
                      alt="Kupi Ticketing Screenshot 4"
                    />
                    {/* Duplicate for seamless loop */}
                    <img
                      src="/assets/imgs/works/kupi/1.png"
                      alt="Kupi Ticketing Screenshot 1"
                    />
                    <img
                      src="/assets/imgs/works/kupi/2.png"
                      alt="Kupi Ticketing Screenshot 2"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="sec-bottom mt-100">
        <div className="main-bg d-flex align-items-center">
          <h6 className="fz-14 fw-400">
            More than <span className="fw-600"> 200+ clients</span>
            trusted me worldwide
          </h6>
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
