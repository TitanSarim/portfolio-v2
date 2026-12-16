import Link from "next/link";
import React from "react";

function Services() {
  return (
    <section id="services" className="services-clas">
      <div className="container section-padding bord-bottom-grd pt-0">
        <div className="sec-head mb-80">
          <div className="d-flex align-items-center">
            <div>
              <span className="sub-title main-color mb-5">My Specialize</span>
              <h3 className="fw-600 fz-50 text-u d-rotate wow">
                <span className="rotate-text">
                  Featured <span className="fw-200">Services.</span>
                </span>
              </h3>
            </div>
            {/* <div className="ml-auto vi-more">
              <a
                href="/page-services"
                className="butn butn-sm butn-bord radius-30"
              >
                <span>View All</span>
              </a>
              <span className="icon ti-arrow-top-right"></span>
            </div> */}
          </div>
        </div>
        <div className="row">
          <div className="col-lg-4">
            <div className="item sub-bg md-mb30">
              <div className="icon-img-60 opacity-5 mb-40">
                <img src="/assets/imgs/serv-icons/4.png" alt="" />
              </div>
              <h5>Backend &amp; APIs</h5>
              <div className="text mt-40">
                <div className="mb-10">
                  <span className="tag">Node/Nest</span>
                  <span className="tag">Django</span>
                  <span className="tag">PostgreSQL</span>
                </div>
                <p>
                  Secure, scalable REST APIs and microservices for
                  high-volume transactional systems like OMS and WMS.
                </p>
              </div>
              {/* <Link href="" className="mt-40">
                <span className="ti-arrow-top-right"></span>
              </Link> */}
            </div>
          </div>
          <div className="col-lg-4">
            <div className="item sub-bg md-mb30">
              <div className="icon-img-60 opacity-5 mb-40">
                <img src="/assets/imgs/serv-icons/3.png" alt="" />
              </div>
              <h5>Integrations &amp; Event-Driven Systems</h5>
              <div className="text mt-40">
                <div className="mb-10">
                  <span className="tag">Kafka</span>
                  <span className="tag">AWS SQS</span>
                  <span className="tag">Webhooks</span>
                </div>
                <p>
                  Reliable data sync across orders, inventory, fulfillment and
                  third-party systems with OAuth2 and async messaging.
                </p>
              </div>
              {/* <Link href="" className="mt-40">
                <span className="ti-arrow-top-right"></span>
              </Link> */}
            </div>
          </div>
          <div className="col-lg-4">
            <div className="item sub-bg">
              <div className="icon-img-60 opacity-5 mb-40">
                <img src="/assets/imgs/serv-icons/5.png" alt="" />
              </div>
              <h5>AI &amp; LLM Applications</h5>
              <div className="text mt-40">
                <div className="mb-10">
                  <span className="tag">LangGraph</span>
                  <span className="tag">RAG</span>
                  <span className="tag">Tool Calling</span>
                </div>
                <p>
                  LLM pipelines and support agents connected to business APIs,
                  deployed on AWS with Docker, Kubernetes and CI/CD.
                </p>
              </div>
              {/* <Link href="#" className="mt-40">
                <span className="ti-arrow-top-right"></span>
              </Link> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
