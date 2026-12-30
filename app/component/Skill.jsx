const Skill = () => {
  return (
    <div id="skill" className="w-full px-5 py-10 scroll-mt-20 sm:px-[8%] lg:px-[12%]">
      <h2 className="text-center text-4xl font-Ovo text-[rgb(224,74,37)] sm:text-5xl">
        Technical skills
      </h2>

      <div className="my-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div
          className="border border-gray-400 rounded-lg px-5 py-8 sm:px-8 sm:py-12 hover:shadow-black
         cursor-pointer hover:bg-lightHover hover:-transtion-y-1 duration-500"
        >
          <h3 className="text-lg my-4 text-gray-700">Web Development</h3>
          <p className="text-sm text-gray-600 leading-5">
            I’m a full-stack developer specializing in Django, Python, Next.js,
            REST frameworks, and API development. I build scalable backends and
            modern, user-friendly frontends, combining clean code with
            creativity to deliver practical web applications.
          </p>
          <a href="" className="flex items-center gap-2 text-sm mt-5">
            Read more
          </a>
        </div>

        <div
          className="border border-gray-400 rounded-lg px-5 py-8 sm:px-8 sm:py-12 hover:shadow-black
         cursor-pointer hover:bg-lightHover hover:-transtion-y-1 duration-500"
        >
          <h3 className="text-lg my-4 text-gray-700">Mobile Development</h3>
          <p className="text-sm text-gray-600 leading-5">
            I’m a mobile app developer specializing in Flutter, React Native,
            Dart, and JavaScript. I build fast, responsive cross-platform apps,
            integrate them with Django/Python REST APIs, and deliver seamless
            experiences for both iOS and Android.
          </p>
          <a href="" className="flex items-center gap-2 text-sm mt-5">
            Read more
          </a>
        </div>

        <div
          className="border border-gray-400 rounded-lg px-5 py-8 sm:px-8 sm:py-12 hover:shadow-black
         cursor-pointer hover:bg-lightHover hover:-transtion-y-1 duration-500"
        >
          <h3 className="text-lg my-4 text-gray-700">Security Enthusiast</h3>
          <p className="text-sm text-gray-600 leading-5">
            I’m passionate about cybersecurity, Linux, penetration testing, and
            social engineering. I enjoy exploring security tools and techniques,
            thinking like an attacker, and developing skills to identify
            vulnerabilities and build stronger defenses.
          </p>
          <a href="" className="flex items-center gap-2 text-sm mt-5">
            Read more
          </a>
        </div>
      </div>
    </div>
  );
};

export default Skill;
