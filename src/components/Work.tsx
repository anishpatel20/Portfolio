import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

interface ProjectItem {
  title: string;
  category: string;
  period: string;
  tools: string;
  summary: string;
  link: string;
  image: string;
}

const projects: ProjectItem[] = [
  {
    title: "FarmTo Marketplace",
    category: "Full-Stack MERN Marketplace",
    period: "Jan 2026 – Present",
    tools: "Node.js, Express.js, MongoDB, React.js, Tailwind CSS, JWT, Cloudinary, Jest",
    summary:
      "20+ RESTful APIs across 5+ Mongoose schemas (User, Product, Order, Cart, Wishlist) with farmer/buyer RBAC, email-verified password reset, search & filtering, wishlist, cart, order management, and Vercel/Render deployment.",
    link: "https://farmto-osef-beta.vercel.app/",
    image: "/images/farmto.jpg",
  },
  {
    title: "DevMentor AI",
    category: "AI Knowledge & Debugging Assistant",
    period: "Aug 2026 – Present",
    tools: "Node.js, Express.js, MongoDB, React.js, Tailwind CSS, Gemini API, RAG, JWT, Cloudinary",
    summary:
      "Full-stack AI developer assistant with Code Review & KillCritic modes for correctness, security, and maintainability, plus document extraction and RAG-based Project Knowledge for grounded responses.",
    link: "https://devmentor-ai-six.vercel.app/",
    image: "/images/devmentor.png",
  },
  {
    title: "Wanderlust",
    category: "Accommodation Booking Platform",
    period: "Dec 2025 – Feb 2026",
    tools: "Node.js, Express.js, MongoDB, EJS, Bootstrap, Passport.js, REST APIs",
    summary:
      "Airbnb-inspired accommodation booking platform with Passport.js authentication and authorization, CRUD operations for listings and reviews, RESTful APIs, and responsive UI.",
    link: "https://wanderlust-kx3d.onrender.com/listings",
    image: "/images/wanderlust.jpg",
  },
];

const Work = () => {
  useGSAP(() => {
    if (window.innerWidth <= 1024) return;

    let translateX = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      if (!box.length) return;
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      const padding = parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = Math.max(
        0,
        rect.width * box.length - (rectLeft + parentWidth) + padding
      );
    }

    setTranslateX();
    if (translateX <= 0) return;

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`,
        scrub: true,
        pin: true,
        pinSpacing: true,
        invalidateOnRefresh: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={project.title}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>
                      {project.category} • {project.period}
                    </p>
                  </div>
                </div>
                <h4>Tools &amp; features</h4>
                <p>
                  {project.tools} — {project.summary}
                </p>
              </div>
              <WorkImage
                image={project.image}
                alt={project.title}
                link={project.link}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
