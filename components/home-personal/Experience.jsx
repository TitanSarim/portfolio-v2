import React from "react";

const experience = [
  {
    role: "Senior Software Engineer",
    company: "Jazi — E-commerce Platform",
    period: "11/2025 – Present",
    location: "Riyadh, KSA",
    points: [
      "Lead the architecture of core e-commerce systems, owning the Order Management System (OMS) and Warehouse Management System (WMS).",
      "Design event-driven microservices with Kafka and AWS for order processing, inventory sync, fulfillment and real-time tracking.",
      "Build LangGraph customer-support agents with intent routing, contextual responses and human escalation.",
      "Connect RAG and LLM tool calling to OMS/WMS APIs for order-status and inventory inquiries; work on Qwen3-8B integration and inference optimization.",
      "Built an internal marketing and campaign platform so business teams can run campaigns without engineering help; mentor engineers.",
      "Develop and evaluate PyTorch deep learning models, from data preprocessing and training to inference pipelines.",
      "Support containerized service deployments on Red Hat OpenShift through CI/CD, with monitoring and troubleshooting.",
    ],
    tags: ["Node.js", "NestJS", "Python", "LangGraph", "Kafka", "AWS SQS", "PostgreSQL", "DynamoDB", "Kubernetes"],
  },
  {
    role: "Software Engineer",
    company: "Byte Legion",
    period: "9/2023 – 11/2024 · Rejoined 5/2025 – 11/2025",
    location: "Hybrid, USA",
    points: [
      "Developed Odoo Pilot, an AI workspace whose agents scope, configure and build Odoo projects with human approval before any change.",
      "Directed full-stack development of web and mobile applications with real-time communication features.",
      "Designed secure APIs and microservices, with event-driven workflows using Kafka, OAuth 2.0, webhooks and scheduled jobs.",
      "Automated containerized deployments with CI/CD pipelines, Docker, Kubernetes, Jenkins and Terraform.",
      "Mentored cross-functional teams and troubleshot production APIs and distributed services.",
      "Integrated backend applications with Oracle RAC databases, optimizing SQL queries and supporting failover.",
      "Supported Informatica ETL workflows for data mapping, validation and reconciliation.",
    ],
    tags: ["Node.js", "NestJS", "Django", "React", "React Native", "Kafka", "AWS", "Terraform"],
  },
  {
    role: "Integration Engineer",
    company: "DU Telecom",
    period: "12/2024 – 4/2025",
    location: "Dubai, UAE",
    points: [
      "Led development of a high-performing front-end interface that increased user engagement.",
      "Enhanced backend APIs and migrated legacy systems to the cloud, improving scalability and reducing costs.",
      "Streamlined content management with a headless CMS and mentored junior developers.",
    ],
    tags: ["Next.js", "Node.js", "Strapi", "PostgreSQL", "BigQuery", "AWS"],
  },
  {
    role: "Software Engineer",
    company: "CodeSix",
    period: "06/2021 – 08/2023",
    location: "Lahore, Pakistan",
    points: [
      "Built a real-time streaming application with Kafka, Node.js and TypeScript, secured with OAuth 2.0.",
      "Led full-stack development of a real estate platform with NestJS, Prisma, AWS S3 and Lambda, including real-time chat support.",
      "Designed a scalable microservices architecture with RabbitMQ, Redis and Node.js, deployed with Docker and CI/CD.",
    ],
    tags: ["Node.js", "NestJS", "TypeScript", "Kafka", "RabbitMQ", "Redis", "AWS", "Docker"],
  },
  {
    role: "Junior Software Engineer",
    company: "Systems Limited",
    period: "01/2020 – 05/2021",
    location: "Lahore, Pakistan",
    points: [
      "Built a secure e-wallet with Node.js, Strapi and relational databases, including transaction history and CRM features.",
      "Developed 3D interactive visualizations with Three.js and React, with payment gateway integration.",
      "Developed REST APIs with structured database design and Redis caching for Strapi and Next.js applications.",
    ],
    tags: ["Node.js", "Strapi", "React", "Three.js", "Next.js", "Redis"],
  },
];

const education = [
  { title: "Master's in Artificial Intelligence", note: "St. Mary's University · 09/2026 – 12/2028 (In progress)" },
  { title: "Bachelor's in Software Engineering (BSSE)", note: "Virtual University of Pakistan" },
];

const certifications = [
  "AWS Cloud Solutions Architect Specialization",
  "Google Data Analytics Professional Certificate",
  "MongoDB — From Relational Model (SQL) to Document Model",
  "Cisco — Cybersecurity Essentials",
];

function Experience() {
  return (
    <section id="experience" className="section-padding bord-bottom-grd">
      <div className="container">
        <div className="sec-head mb-80">
          <span className="sub-title main-color mb-5">My Journey</span>
          <h3 className="fw-600 fz-50 text-u">
            Work <span className="fw-200">Experience.</span>
          </h3>
        </div>

        {experience.map((job) => (
          <div
            key={job.company + job.period}
            className="row bord-thin-top pt-40 pb-40"
          >
            <div className="col-lg-4 md-mb30">
              <span className="sub-title main-color">{job.period}</span>
              <h5 className="mt-10">{job.role}</h5>
              <h6 className="p-color mt-5">{job.company}</h6>
              <span className="p-color fz-14">{job.location}</span>
            </div>
            <div className="col-lg-8">
              {job.points.length > 0 && (
                <ul className="rest" style={{ listStyle: "disc", paddingLeft: "20px" }}>
                  {job.points.map((point) => (
                    <li key={point} className="mb-10 p-color">
                      {point}
                    </li>
                  ))}
                </ul>
              )}
              {job.tags.length > 0 && (
                <div className="mt-20">
                  {job.tags.map((tag) => (
                    <span key={tag} className="tag mr-10 mb-10" style={{ display: "inline-block" }}>
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        <div className="row mt-80">
          <div className="col-lg-6 md-mb50">
            <span className="sub-title main-color mb-5">Education</span>
            <h3 className="fw-600 mb-30">
              Academic <span className="fw-200">Background.</span>
            </h3>
            {education.map((item) => (
              <div key={item.title} className="item sub-bg mb-20" style={{ padding: "25px 30px", borderRadius: "15px" }}>
                <h6>{item.title}</h6>
                <span className="p-color fz-14">{item.note}</span>
              </div>
            ))}
          </div>
          <div className="col-lg-6">
            <span className="sub-title main-color mb-5">Certifications</span>
            <h3 className="fw-600 mb-30">
              Professional <span className="fw-200">Credentials.</span>
            </h3>
            {certifications.map((cert) => (
              <div key={cert} className="item sub-bg mb-20" style={{ padding: "25px 30px", borderRadius: "15px" }}>
                <h6>{cert}</h6>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
