const AboutPage = () => {
  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8">About us</h1>
        <div className="bg-white rounded-lg shadow-md p-8">
          <p className="text-lg text-gray-700 mb-4">
            Welcome to my-shop, your premier destination for contemporary fashion and timeless style.
            Founded in 2026, we're passionate about bringing you the latest trends and classic pieces
            that help you express your unique personality.
          </p>
          <p className="text-lg text-gray-700 mb-4">
            Our carefully curated collection features high-quality clothing for every occasion,
            from casual everyday wear to special event attire. We believe that fashion should be
            accessible, sustainable, and empowering.
          </p>
          <p className="text-lg text-gray-700">
            At my-shop, customer satisfaction is our top priority. We're committed to providing
            exceptional service, fast shipping, and a seamless shopping experience from browsing
            to delivery.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
