import React from "react";
import FullScreenSection from "./FullScreenSection";
import Card from "./Card";

const projects = [
  {
    title: "AI Content Generator",
    description:
      "Create AI powered content generator for varied options. \n Integrated with Google Gemini AI, and buidl with Tailwind CSS, Shadcn UI with Mongo DB",
    getImageSrc: () => "/images/photo1.jpg",
    url: "https://ai-gen-app-beta.vercel.app",
  },
  {
    title: "Next.Js/React Cash App",
    description:
      "App allows to manage your transactions with income and expenses. Build with NextJs/React, Typescript, Tailwind CSS, Shadcn UI, Drizzle ORM, and PostgreSQL with Neon",
    getImageSrc: () => "/images/photo2.jpg",
    url: "https://cash-app-murex.vercel.app",
  },
  {
    title: "My Store",
    description:
      "My Store is a full-featured e-commerce app, where consumers can browse and purchase products, while admin can manage the store. \
      A fully-featured with reviews, PayPal and Stripe, email receipts etc. \r\n\
      Build with NextJs/React, Typescript, Tailwind CSS, Shadcn UI, Prisma, & Postgres etc.",
    getImageSrc: () => "/images/photo4.jpg",
    url: "https://my-store-theta-orpin.vercel.app/",
  },
  {
    title: "IdeaDrop",
    description:
      "It is Idea sharing Full stack MERN app with TanStack Router, TanStack Query on the frontend etc. \r\n\
      Build with React 19, Typescript, Tailwind CSS, & backend Node, Express API Mongo with authentication \r\n\
      & authorization using JWT etc.",
    getImageSrc: () => "/images/photo5.jpg",
    url: "https://idea-drop-ui-puce.vercel.app/",
  },
  {
    title: "CoolBreeze AC",
    description:
      "AI support agent handles your questions, checks orders and delivery status, and passes refund cases to a manager agent, with a risk agent checking for fraud. Agent refers to company policies, and staff can watch every decision live. \r\n\
      Build with Python, Django , Agentic AI, LLM, RAG using ChromaDB, with Server Sent Events (SSE) \r\n",
    getImageSrc: () => "/images/photo6.png",
    url: "https://web-production-595083a1.up.railway.app/",
  },
  {
    title: "EventHub",
    description:
      "EventHub is a web-based event management and ticketing platform that connects event organizers with attendees. Organizers can create, publish, update, and manage events, while attendees can explore upcoming events, view event details, and book tickets or register for events through a user-friendly interface. \r\n\
      Build with Python and Django powering the backend. Application data is persisted in a PostgreSQL DB. \r\n",
    getImageSrc: () => "/images/photo7.png",
    url: "https://eventhub-yqid.onrender.com",
  },
  {
    title: "Photo Gallery",
    description:
      "A One-stop shop for photographers to share and monetize their photos, allowing them to have a second source of income",
    getImageSrc: () => "/images/photo3.jpg",
    url: "/construction",
  },
];

const ProjectsSection = () => {
  return (
    <>
      <span id="projects-section" />

      <FullScreenSection
        isDarkBackground
        className="bg-[#14532d] min-w-auto max-w-full flex items-center justify-center"
      >
        <div className="flex flex-col items-start mt-0 p-2 justify-around">
          <div className="font-bold sm:text-sm sm:text-center md:text-2xl pb-2">
            Featured Projects
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {projects.map((project, index) => (
              <Card
                key={index}
                title={project.title}
                description={project.description}
                imageSrc={project.getImageSrc()}
                url={project.url}
              />
            ))}
          </div>
        </div>
      </FullScreenSection>
    </>
  );
};

export default ProjectsSection;
