import Image from "next/image";
import right from "../../asset/right.webp";

const Contact = () => {

  return (
    <div id="contact" className="w-full px-5 py-10 scroll-mt-20 sm:px-[8%] lg:px-[12%]">
      <h4 className="text-center mb-2 text-lg font-Ovo">Connect with me</h4>
      <h2 className="text-center text-4xl font-Ovo text-[rgb(224,74,37)] sm:text-5xl">
        Get in touch
      </h2>
      <p className="mx-auto mt-5 max-w-2xl text-center text-sm leading-6 font-Ovo sm:text-base">
        Have an exciting idea or need help bringing your vision to life? Let&apos;s
        create something amazing together!
      </p>

      <form className="max-w-2xl mx-auto">
        <div className="mt-8 mb-6 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 sm:mb-8">
          <input
            type="text"
            placeholder="Enter your name"
            required
            className="flex-1 p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-white"
          />
          <input
            type="email"
            placeholder="Enter your email"
            required
            className="flex-1 p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-white"
          />
        </div>
        <textarea
          rows="6"
          placeholder="Enter your message"
          required
          className="w-full p-4 outline-none border-[0.5px] border-gray-400 rounded-md bg-white mb-6"
        ></textarea>

        <button
          type="submit"
          className="py-3 px-8 w-max flex items-center justify-between gap-2 bg-black/80 text-white rounded-full mx-auto hover:bg-black duration-500"
        >
          Submit now <Image src={right} alt="" className="w-4" />
        </button>
      </form>
    </div>
  );
};

export default Contact;
