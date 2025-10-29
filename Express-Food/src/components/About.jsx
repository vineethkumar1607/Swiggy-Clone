import React from "react";

const About = () => {
  return (
    <div className="bg-white min-h-screen flex flex-col items-center justify-center px-6 py-12 md:px-16">
      {/* Section 1 - Hero / Intro */}
      <section className="max-w-5xl text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-semibold text-gray-800 mb-4">
          About <span className="text-orange-500">Swiggy</span>
        </h1>
        <p className="text-gray-600 text-lg leading-relaxed max-w-3xl mx-auto">
          Swiggy is India's leading online food ordering and delivery platform,
          connecting millions of customers with their favorite restaurants across
          the country. From a single thought of making food ordering easy, we’ve
          grown into a household name synonymous with convenience and reliability.
        </p>
      </section>

      {/* Section 2 - Mission */}
      <section className="max-w-6xl flex flex-col md:flex-row items-center gap-10 mb-20">
        <div className="md:w-1/2">
          <img
            src="https://blog.swiggy.com/wp-content/uploads/2022/12/Anuj-1024x614.png"
            alt="Swiggy mission"
            className="rounded-xl shadow-md"
          />
        </div>
        <div className="md:w-1/2">
          <h2 className="text-3xl font-semibold text-gray-800 mb-4">
            Our Mission
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Our mission is simple — to deliver happiness. Whether you’re craving
            a midnight snack, planning a weekend meal, or just too busy to cook,
            Swiggy ensures that your favorite food reaches you hot and fresh in
            the shortest possible time.
          </p>
        </div>
      </section>

      {/* Section 3 - Vision */}
      <section className="max-w-6xl flex flex-col md:flex-row-reverse items-center gap-10 mb-20">
        <div className="md:w-1/2">
          <img
            src="https://blog.swiggy.com/wp-content/uploads/2022/12/Values-Bucket-Act-1024x535.png"
            alt="Swiggy vision"
            className="rounded-xl shadow-md"
          />
        </div>
        <div className="md:w-1/2">
          <h2 className="text-3xl font-semibold text-gray-800 mb-4">
            Our Vision
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            We envision a world where every craving is just a tap away. Swiggy
            aims to revolutionize the way India eats by combining technology,
            logistics, and customer experience to deliver convenience at scale.
          </p>
        </div>
      </section>

      {/* Section 4 - Numbers / Achievements */}
      <section className="max-w-5xl text-center mb-12">
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">
          Swiggy in Numbers
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-gray-700">
          <div>
            <h3 className="text-4xl font-bold text-orange-500">500+</h3>
            <p className="text-sm">Cities Served</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-orange-500">2 Lakh+</h3>
            <p className="text-sm">Restaurant Partners</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-orange-500">200M+</h3>
            <p className="text-sm">Orders Delivered</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-orange-500">10+</h3>
            <p className="text-sm">Years of Service</p>
          </div>
        </div>
      </section>

      {/* Section 5 - Footer message */}
      <section className="max-w-3xl text-center">
        <p className="text-gray-600 text-lg leading-relaxed">
          Swiggy continues to innovate, expanding beyond food delivery into new
          experiences like Instamart and Genie — redefining convenience for every
          Indian household.
        </p>
      </section>
    </div>
  );
};

export default About;
