import { useRef } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";

function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_m7smczo",
        "template_yw5l3sl",
        form.current,
        "duLAplQuyIlVM8R0O"
      )
      .then(
        () => {
          alert("✅ Message Sent Successfully!");
          e.target.reset();
        },
        (error) => {
          alert("❌ Failed to send message");
          console.log(error);
        }
      );
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center px-6 py-20"
    >
      <div className="max-w-4xl w-full">

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold text-center mb-12"
        >
          Contact Me
        </motion.h2>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">

          {/* Email */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 text-center"
          >
            <h3 className="text-cyan-400 font-semibold text-xl">
              Email
            </h3>

            <a
              href="mailto:sathyamoorthyinfotech@gmail.com"
              className="text-gray-400 mt-2 block hover:text-cyan-400 transition"
            >
              sathyamoorthyinfotech@gmail.com
            </a>
          </motion.div>

          {/* Location */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 text-center"
          >
            <h3 className="text-cyan-400 font-semibold text-xl">
              Location
            </h3>

            <p className="text-gray-400 mt-2">
              Tamil Nadu, India
            </p>
          </motion.div>

          {/* Availability */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 text-center"
          >
            <h3 className="text-cyan-400 font-semibold text-xl">
              Availability
            </h3>

            <p className="text-gray-400 mt-2">
              Open to Opportunities
            </p>
          </motion.div>

        </div>

        {/* Contact Form */}
        <form
          ref={form}
          onSubmit={sendEmail}
          className="space-y-6"
        >

          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
            className="
              w-full
              p-4
              rounded-xl
              bg-white/5
              border
              border-white/10
              outline-none
              focus:border-cyan-500
            "
          />

          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
            className="
              w-full
              p-4
              rounded-xl
              bg-white/5
              border
              border-white/10
              outline-none
              focus:border-cyan-500
            "
          />

          <textarea
            name="message"
            rows="6"
            placeholder="Your Message"
            required
            className="
              w-full
              p-4
              rounded-xl
              bg-white/5
              border
              border-white/10
              outline-none
              focus:border-cyan-500
            "
          ></textarea>

          <div className="text-center">

            <button
              type="submit"
              className="
                bg-cyan-500
                px-10
                py-4
                rounded-xl
                font-semibold
                hover:scale-105
                hover:bg-cyan-400
                transition
              "
            >
              Send Message
            </button>

          </div>

        </form>

      </div>
    </section>
  );
}

export default Contact;