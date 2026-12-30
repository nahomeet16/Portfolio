import React from "react";

const Work = () => {
  return (
    <section
      id="work"
      className="mx-auto w-[calc(100%-2.5rem)] bg-black px-5 py-10 text-white sm:w-[90%] sm:px-8 md:w-[70%] md:px-20 md:py-12"
    >
      <div className="max-w-5xl mx-auto">
        <h1 className="mb-8 text-center text-3xl font-bold md:text-4xl">
          Work Experience
        </h1>

        <h4 className="mb-3 text-xl font-semibold md:text-2xl">
          NAFOEL Digital Solution
        </h4>

        <h5 className="mb-5 text-lg font-medium text-orange-500 md:text-xl">
          Chief Technology Officer / Tech Lead
        </h5>

        <ul className="list-disc list-outside space-y-3 pl-6 text-sm leading-relaxed text-gray-100 md:text-base">
          <li>
            Served as the tech lead for NAFOEL Homes, a fully functional
            platform for hotel and room bookings, as well as real estate
            listings. Designed, built, and deployed the system end to end.
          </li>

          <li>
            Delivered a seamless booking experience with secure payments and
            real-time availability, resulting in higher user adoption.
          </li>

          <li>
            Oversaw a small engineering team, establishing coding standards,
            review practices, and deployment pipelines.
          </li>

          <li>
            Balanced leadership responsibilities with hands-on coding across
            backend services, APIs, and mobile app features.
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Work;
