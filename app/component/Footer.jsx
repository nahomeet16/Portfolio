const Footer = () => {
  return (
    <footer id="footer" className="bg-black px-5 py-8 text-white sm:px-[8%] lg:px-[12%]">
      <div className="mx-auto max-w-5xl border-t border-white/20 pt-6">
        <h2 className="mb-4 text-lg font-semibold">Follow Us</h2>
        <ul className="flex flex-col gap-y-3 sm:flex-row sm:flex-wrap sm:gap-x-6">
          <li>
            <a
              href="mailto:nahomfirdawekedes@gmail.com"
              className="hover:text-[rgb(224,74,37)]"
            >
              Email
            </a>
          </li>
          <li>
            <a
              href="https://github.com/nahomeet16"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[rgb(224,74,37)]"
            >
              Github
            </a>
          </li>
          <li>
            <span>Instagram</span>
          </li>
        </ul>
        <p className="mt-8 border-t border-white/20 pt-5 text-sm text-gray-400">
          © 2026 Nahom Firdaweke. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
