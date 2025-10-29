const Contact = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
        <h1 className="text-3xl font-semibold text-gray-800 mb-6 text-center">
          Contact Us
        </h1>

        <form className="space-y-5">
          <div>
            <label
              htmlFor="name"
              className="block text-gray-700 font-medium mb-1"
            >
              Your Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your full name"
              className="w-full border border-gray-300 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 rounded-md px-3 py-2 outline-none transition"
            />
          </div>

          <div>
            <label
              htmlFor="contact"
              className="block text-gray-700 font-medium mb-1"
            >
              Contact Number
            </label>
            <input
              type="text"
              id="contact"
              name="contact"
              placeholder="Enter your phone number"
              className="w-full border border-gray-300 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 rounded-md px-3 py-2 outline-none transition"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-orange hover:bg-orange-600 text-white font-semibold py-2.5 rounded-md transition duration-200"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
