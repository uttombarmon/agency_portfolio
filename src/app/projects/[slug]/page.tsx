import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  // In a real app, fetch data
  const title = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return {
    title: title,
    description: `Details about ${title} project.`,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  // In a real app, fetch data based on slug
  const project = {
    title: "E-commerce Redesign",
    category: "Web Development",
    client: "TechCorp Inc.",
    description:
      "A complete overhaul of a major e-commerce platform resulting in 50% increase in conversions.",
    imageUrl:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2426&q=80",
    challenge:
      "The client struggled with high bounce rates and poor mobile conversion.",
    solution:
      "We implemented a mobile-first design with simplified checkout flow and improved performance.",
    technologies: ["Next.js", "Tailwind CSS", "Shopify API"],
    images: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2426&q=80",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80",
    ],
  };

  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <Link
            href="/projects"
            className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-500 mb-8"
          >
            <ArrowLeftIcon className="h-4 w-4 mr-1" />
            Back to Projects
          </Link>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {project.title}
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            {project.description}
          </p>
        </div>

        <div className="mt-16 aspect-[16/9] w-full relative rounded-2xl overflow-hidden bg-gray-100">
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            className="object-cover"
          />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-16">
            <div>
              <h3 className="text-2xl font-bold tracking-tight text-gray-900">
                The Challenge
              </h3>
              <p className="mt-6 text-base leading-7 text-gray-600">
                {project.challenge}
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold tracking-tight text-gray-900">
                The Solution
              </h3>
              <p className="mt-6 text-base leading-7 text-gray-600">
                {project.solution}
              </p>
            </div>
          </div>
          <div className="lg:col-span-1">
            <div className="rounded-2xl bg-gray-50 p-8">
              <h3 className="text-lg font-semibold leading-6 text-gray-900">
                Project Details
              </h3>
              <dl className="mt-6 space-y-6">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Client</dt>
                  <dd className="mt-1 text-base font-medium text-gray-900">
                    {project.client}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">
                    Category
                  </dt>
                  <dd className="mt-1 text-base font-medium text-gray-900">
                    {project.category}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">
                    Technologies
                  </dt>
                  <dd className="mt-1 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center rounded-md bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-700/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
