import { CheckIcon } from "@heroicons/react/20/solid";

const tiers = [
  {
    name: "Web Development",
    id: "tier-web-dev",
    href: "#",
    priceMonthly: "$49",
    description:
      "Custom websites built with modern technologies like Next.js and React.",
    features: [
      "Custom Design",
      "Responsive Layout",
      "SEO Optimization",
      "CMS Integration",
    ],
    featured: true,
  },
  {
    name: "UI/UX Design",
    id: "tier-design",
    href: "#",
    priceMonthly: "$29",
    description:
      "User-centric design solutions that enhance engagement and conversion.",
    features: ["User Research", "Wireframing", "Prototyping", "Visual Design"],
    featured: false,
  },
  {
    name: "Digital Marketing",
    id: "tier-marketing",
    href: "#",
    priceMonthly: "$19",
    description:
      "Strategic marketing campaigns to grow your brand and reach your audience.",
    features: [
      "Social Media Management",
      "Content Strategy",
      "Email Marketing",
      "Analytics & Reporting",
    ],
    featured: false,
  },
];

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

export default function ServicesPage() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-base font-semibold leading-7 text-indigo-600">
            Services
          </h2>
          <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Comprehensive Digital Solutions
          </p>
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-8 text-gray-600">
          We offer a wide range of services to help you succeed in the digital
          world. From design to development and marketing, we have you covered.
        </p>
        <div className="isolate mx-auto mt-16 grid max-w-md grid-cols-1 gap-y-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {tiers.map((tier, tierIdx) => (
            <div
              key={tier.id}
              className={classNames(
                tier.featured
                  ? "ring-2 ring-indigo-600"
                  : "ring-1 ring-gray-200",
                "rounded-3xl p-8 xl:p-10"
              )}
            >
              <div className="flex items-center justify-between gap-x-4">
                <h3
                  id={tier.id}
                  className={classNames(
                    tier.featured ? "text-indigo-600" : "text-gray-900",
                    "text-lg font-semibold leading-8"
                  )}
                >
                  {tier.name}
                </h3>
              </div>
              <p className="mt-4 text-sm leading-6 text-gray-600">
                {tier.description}
              </p>
              <ul
                role="list"
                className="mt-8 space-y-3 text-sm leading-6 text-gray-600"
              >
                {tier.features.map((feature) => (
                  <li key={feature} className="flex gap-x-3">
                    <CheckIcon
                      className="h-6 w-5 flex-none text-indigo-600"
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
