import Image from "next/image";

export default function Projects() {
const projects = [
  {
    title: "Space Tourism",
    description: "A responsive website exploring space destinations and travel experiences, built with React/Next.js and styled for modern, immersive design.",
    image: "/space-tourism-image.png",
    link: "#",
  },
  {
    title: "Data Filter",
    description: "An interactive tool for filtering, sorting, and searching datasets in real time, showcasing efficient state management and reusable components.",
    image: "/data-filter-image.png",
    link: "#",
  },
  {
    title: "Weather App",
    description: "A clean, location-based weather app that fetches real-time data from an API using Axios, featuring responsive layouts and simple data visualization.",
    image: "/weather-app-image.png",
    link: "#",
  },
  {
    title: "Feedback App",
    description: "A CRUD-based feedback collection app with rating inputs and form validation, designed for usability, responsiveness, and accessibility.",
    image: "/feedback-project-image.png",
    link: "#",
  },
  {
    title: "Product Listing",
    description: "An e-commerce inspired product catalogue with responsive grids, filtering, and sorting features to help users browse and discover items easily.",
    image: "/product-listing-image.png",
    link: "#",
  },
  {
    title: "Scholarship Form",
    description: "A multi-step scholarship application form built with react-hook-form and Zod, featuring real-time validation, progress indicators, and mobile-first design.",
    image: "/multi-step-form-image.png",
    link: "#",
  },
  {
    title: "Blog App",
    description: "A dynamic blog platform with post listings, tag filtering, and markdown support, implemented using Next.js for optimized performance and readability.",
    image: "/blog-project-image.png",
    link: "#",
  },
];

  return (
    <section className="my-12  w-[950px] mx-auto pt-20">
      <h3 className="font-playfair font-bold pb-10 text-3xl ">
        My Projects
      </h3>
      <div className="space-y-12">
        {projects.map((project, index) => {
          return (
            <div
              key={index}
              className={`grid md:grid-cols-2 items-center md:grid-flow-dense w-[950px] place-self-center shadow-md rounded-3xl`}
            >
              <Image
                src={project.image}
                alt={project.title}
                width={1700}
                height={1700}
                className={` max-w-full h-[320px] border-white border-t-1 border-b-1 ${
                  index % 2 !== 0
                    ? "md:order-2 rounded-r-3xl "
                    : "md:order-1 rounded-l-3xl"
                }`}
              />
              {/* hover:scale-105 transition-transform duration-300  shadow-md */}
              <div
                className={`${
                  index % 2 !== 0
                    ? "md:order-1 rounded-l-3xl "
                    : "md:order-2 rounded-r-3xl "
                } flex flex-col h-[320px] bg-white max-w-full justify-center place-items-left px-10`}
              >
                <h3 className="text-xl font-playfair text-[20px] mb-2">
                  {project.title}
                </h3>
                <p className="mb-4 font-nunito">{project.description}</p>
                <a
                  href={project.link}
                  className="inline-block hover:scale-105 transition-transform duration-300 cursor-pointer text-black border-1 px-4 py-2 rounded-3xl font-roboto w-[130px]"
                >
                  View Project
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
