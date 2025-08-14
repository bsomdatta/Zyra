import React from "react";

const About = () => {
  return (
    <section className="py-20 px-6 bg-white text-center">
      <h1 className="text-4xl font-bold text-pink-700 mb-6">About Zyra</h1>
      <p className="text-lg max-w-3xl mx-auto text-gray-700 leading-relaxed">
        Zyra is a modern safety companion built by women, for women who deserve
        to feel secure anytime, anywhere. Whether you're traveling alone,
        commuting late, or in an uncomfortable situation, Zyra is there with
        features like emergency alerts, location sharing, and community support.
      </p>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <div className="bg-pink-50 p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-pink-600 mb-2">
            Our Mission
          </h3>
          <p className="text-gray-600">
            Empower women with tools that help them feel confident and protected
            in all environments.
          </p>
        </div>
        <div className="bg-pink-50 p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-pink-600 mb-2">
            Why Zyra?
          </h3>
          <p className="text-gray-600">
            Built with passion and purpose, Zyra focuses on simplicity, speed,
            and smart safety responses.
          </p>
        </div>
        <div className="bg-pink-50 p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-pink-600 mb-2">
            What’s Next?
          </h3>
          <p className="text-gray-600">
            We’re working on AI-based alerts, voice-activated support, and
            integration with local authorities.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
