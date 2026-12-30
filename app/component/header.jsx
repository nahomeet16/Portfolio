import Image from "next/image";
import profile from "../../asset/img.png";
import right from "../../asset/right.webp";
import download from "../../asset/download.png";

const Header = () => {
  return (
    <div
      className="mx-auto flex min-h-[calc(100svh-6rem)] w-11/12 max-w-3xl
      flex-col items-center justify-center gap-4 py-8 text-center"
    >
      <div>
        <Image
          src={profile}
          alt="Nahom Firdaweke"
          className="h-44 w-36 rounded-[32px] object-cover sm:h-60 sm:w-50"
        />
      </div>
      <h3 className="mb-2 text-lg font-ovo sm:text-2xl">
        Hi! I&apos;m Nahom Firdaweke
      </h3>
      <h1 className="text-4xl font-ovo text-[rgb(224,74,37)] sm:text-6xl lg:text-[66px]">
        Software Engineer
      </h1>
      <p className="mx-auto max-w-2xl text-sm leading-6 font-ovo sm:text-base">
        I&apos;m Nahom, CTO at NAFOEL, where I manage technology and help build
        and launch products. Outside my main job, I also work on personal
        projects because I genuinely enjoy creating new things.
      </p>
      <div className="mt-4 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
        <a
          href="#contact"
          className="flex items-center justify-center gap-2 rounded-full border border-white bg-orange-700 px-6 py-3 text-white sm:px-10"
        >
          Contact me <Image src={right} alt="" className="w-4" />
        </a>

        <a
          href="/software_engineering_student_cv.pdf"
          download
          className="flex items-center justify-center gap-2 rounded-full border border-gray-500 px-6 py-3 sm:px-10"
        >
          My resume <Image src={download} alt="" className="w-4" />
        </a>
      </div>
    </div>
  );
};

export default Header;
