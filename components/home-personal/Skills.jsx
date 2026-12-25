import React from "react";
import Image from "next/image";

const skills = [
  { name: "Node.js", area: "Backend", icon: "nodedotjs/339933" },
  { name: "NestJS", area: "Backend", icon: "nestjs/E0234E" },
  { name: "Python", area: "Language", icon: "python/3776AB" },
  { name: "Django", area: "Backend", icon: "django/44B78B" },
  { name: "TypeScript", area: "Language", icon: "typescript/3178C6" },
  { name: "Go", area: "Language", icon: "go/00ADD8" },
  { name: "Kafka", area: "Messaging", icon: "apachekafka/FFFFFF" },
  { name: "RabbitMQ", area: "Messaging", icon: "rabbitmq/FF6600" },
  { name: "PostgreSQL", area: "Database", icon: "postgresql/4169E1" },
  { name: "DynamoDB", area: "Database", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dynamodb/dynamodb-original.svg" },
  { name: "Redis", area: "Database", icon: "redis/DC382D" },
  { name: "MongoDB", area: "Database", icon: "mongodb/47A248" },
  { name: "LangGraph", area: "AI / LLM", icon: "langchain/FFFFFF" },
  { name: "AWS", area: "Cloud", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain.svg" },
  { name: "Docker", area: "DevOps", icon: "docker/2496ED" },
  { name: "Kubernetes", area: "DevOps", icon: "kubernetes/326CE5" },
  { name: "Terraform", area: "DevOps", icon: "terraform/844FBA" },
  { name: "React / Next.js", area: "Frontend", icon: "react/61DAFB" },
  { name: "FastAPI", area: "Backend", icon: "fastapi/009688" },
  { name: ".NET", area: "Backend", icon: "dotnet/512BD4" },
  { name: "GraphQL", area: "API", icon: "graphql/E10098" },
  { name: "PyTorch", area: "AI / ML", icon: "pytorch/EE4C2C" },
  { name: "Helm", area: "DevOps", icon: "helm/FFFFFF" },
  { name: "Grafana", area: "Monitoring", icon: "grafana/F46800" },
];

function Skills() {
  return (
    <section className="my-skills section-padding" id="skills">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-10">
            <div className="sec-head text-center mb-80">
              <h3>
                Technologies I use to <br />
                <span className="opacity-7">build production systems.</span>
              </h3>
            </div>
          </div>
        </div>
        <div className="row md-marg">
          {skills.map((skill) => (
            <div className="col-lg-2 col-md-4 col-6" key={skill.name}>
              <div className="item mb-30">
                <div className="box-bord">
                  <div className="img">
                    <Image
                      src={skill.src || `https://cdn.simpleicons.org/${skill.icon}`}
                      alt={skill.name}
                      width={64}
                      height={64}
                    />
                  </div>
                  <span className="value" style={{ fontSize: "15px" }}>
                    {skill.area}
                  </span>
                </div>
                <h6 className="fz-18">{skill.name}</h6>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
