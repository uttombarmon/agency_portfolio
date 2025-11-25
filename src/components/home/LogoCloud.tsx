export function LogoCloud() {
  const companies = [
    { name: "TechCorp", color: "#4F46E5" },
    { name: "Innovate", color: "#7C3AED" },
    { name: "DataFlow", color: "#2563EB" },
    { name: "CloudSync", color: "#059669" },
    { name: "NextGen", color: "#DC2626" },
  ];

  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className="text-center text-lg font-semibold leading-8 text-gray-900">
          Trusted by the world&apos;s most innovative teams
        </h2>
        <div className="mx-auto mt-10 grid max-w-lg grid-cols-4 items-center gap-x-8 gap-y-10 sm:max-w-xl sm:grid-cols-6 sm:gap-x-10 lg:mx-0 lg:max-w-none lg:grid-cols-5">
          {companies.map((company) => (
            <div
              key={company.name}
              className="col-span-2 flex justify-center lg:col-span-1"
            >
              <div className="flex items-center gap-2">
                <div
                  className="h-8 w-8 rounded"
                  style={{ backgroundColor: company.color }}
                />
                <span className="text-xl font-bold text-gray-900">
                  {company.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
