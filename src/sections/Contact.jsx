const Contact = () => {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-xl mx-auto px-6 text-center">

        <h2 className="text-3xl font-bold mb-6">
          Let’s Work Together
        </h2>

        <form className="space-y-4">

          <input
            placeholder="Your Name"
            className="w-full p-3 rounded-lg bg-gray-900 border border-white/10"
          />

          <input
            placeholder="Your Email"
            className="w-full p-3 rounded-lg bg-gray-900 border border-white/10"
          />

          <textarea
            placeholder="Your Message"
            className="w-full p-3 rounded-lg bg-gray-900 border border-white/10"
          />

          <button className="w-full bg-purple-600 py-3 rounded-lg hover:bg-purple-700 transition">
            Send Message
          </button>

        </form>
      </div>
    </section>
  );
};

export default Contact;