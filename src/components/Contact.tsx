import { useState, ChangeEvent, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle } from "lucide-react";
import { PORTFOLIO_DATA } from "../data";

export function Contact() {
  const { email, phone, github, linkedin, address } = PORTFOLIO_DATA.personal.contact;

  // Form states
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate sending message (User can wire this to Formspree, EmailJS, or their own API)
    /*
      Example integration with Formspree:
      fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      })
    */
    
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitStatus("success");
    setFormData({ name: "", email: "", subject: "", message: "" });

    // Reset status after a few seconds
    setTimeout(() => setSubmitStatus("idle"), 5000);
  };

  return (
    <section id="contact" className="relative py-24 px-4 max-w-6xl mx-auto overflow-hidden">
      {/* Decorative background visual blob */}
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-neon-blue/5 blur-[120px] -z-10" />

      {/* Section Title */}
      <div className="flex flex-col items-center mb-16 text-center">
        <h2 className="font-display font-extrabold text-3xl md:text-5xl tracking-tight text-white">
          Contact <span className="text-neon-yellow">Me</span>
        </h2>
        <div className="h-1 w-20 bg-gradient-to-r from-neon-yellow to-neon-blue mt-4 rounded-full" />
        <p className="text-gray-500 font-mono text-xs uppercase tracking-widest mt-3">Get In Touch</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Info Cards Column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 flex flex-col justify-between gap-6"
        >
          <div>
            <h3 className="font-display font-bold text-2xl text-white mb-4">Let's build something awesome!</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Whether you are looking for a skilled developer intern, have an open-source project to collaborate on, or just want to discuss software engineering, feel free to drop a message. I'm always eager to connect.
            </p>
          </div>

          {/* Contact Details chips */}
          <div className="space-y-4">
            <div className="glass-card rounded-2xl p-4 flex items-center gap-4 border border-white/5 hover:border-neon-blue/20 transition-all duration-300">
              <div className="p-3.5 rounded-xl bg-neon-blue/10 text-neon-blue">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-mono text-[10px] text-gray-500 uppercase">Email Me</span>
                <a href={`mailto:${email}`} className="text-sm font-semibold text-white hover:text-neon-blue transition-colors duration-300">
                  {email}
                </a>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-4 flex items-center gap-4 border border-white/5 hover:border-neon-yellow/20 transition-all duration-300">
              <div className="p-3.5 rounded-xl bg-neon-yellow/10 text-neon-yellow">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-mono text-[10px] text-gray-500 uppercase">Call Me</span>
                <a href={`tel:${phone.replace(/\s+/g, '')}`} className="text-sm font-semibold text-white hover:text-neon-yellow transition-colors duration-300">
                  {phone}
                </a>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-4 flex items-center gap-4 border border-white/5 hover:border-neon-blue/20 transition-all duration-300">
              <div className="p-3.5 rounded-xl bg-neon-blue/10 text-neon-blue">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-mono text-[10px] text-gray-500 uppercase">Location</span>
                <span className="text-sm font-semibold text-white">
                  {address}
                </span>
              </div>
            </div>
          </div>

          {/* Social Rounded Icon Links */}
          <div className="flex gap-4 mt-6">
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full glass-card border border-white/15 flex items-center justify-center text-gray-400 hover:text-neon-blue hover:border-neon-blue/40 hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all duration-300"
              title="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>

            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full glass-card border border-white/15 flex items-center justify-center text-gray-400 hover:text-neon-yellow hover:border-neon-yellow/40 hover:shadow-[0_0_15px_rgba(255,230,0,0.3)] transition-all duration-300"
              title="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </motion.div>

        {/* Contact Form Column */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7"
        >
          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/5 shadow-2xl relative">
            <h3 className="font-display font-semibold text-xl text-white mb-6">Send A Message</h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="relative group">
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder=" "
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-neon-blue/60 transition-all duration-300 peer placeholder-transparent focus:bg-white/10"
                  />
                  <label
                    htmlFor="name"
                    className="absolute left-4 top-3 text-xs text-gray-500 font-mono transition-all duration-300 pointer-events-none peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-neon-blue bg-dark-base px-1.5 rounded"
                  >
                    Your Name
                  </label>
                </div>

                {/* Email */}
                <div className="relative group">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder=" "
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-neon-blue/60 transition-all duration-300 peer placeholder-transparent focus:bg-white/10"
                  />
                  <label
                    htmlFor="email"
                    className="absolute left-4 top-3 text-xs text-gray-500 font-mono transition-all duration-300 pointer-events-none peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-neon-blue bg-dark-base px-1.5 rounded"
                  >
                    Your Email
                  </label>
                </div>
              </div>

              {/* Subject */}
              <div className="relative group">
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder=" "
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-neon-blue/60 transition-all duration-300 peer placeholder-transparent focus:bg-white/10"
                />
                <label
                  htmlFor="subject"
                  className="absolute left-4 top-3 text-xs text-gray-500 font-mono transition-all duration-300 pointer-events-none peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-neon-blue bg-dark-base px-1.5 rounded"
                >
                  Subject
                </label>
              </div>

              {/* Message */}
              <div className="relative group">
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder=" "
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-neon-blue/60 transition-all duration-300 peer placeholder-transparent focus:bg-white/10 resize-none"
                />
                <label
                  htmlFor="message"
                  className="absolute left-4 top-3 text-xs text-gray-500 font-mono transition-all duration-300 pointer-events-none peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-neon-blue bg-dark-base px-1.5 rounded"
                >
                  Your Message
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl font-bold font-display uppercase tracking-widest bg-gradient-to-r from-neon-blue to-neon-blue/80 text-dark-base hover:shadow-[0_0_25px_rgba(0,240,255,0.4)] disabled:opacity-50 disabled:pointer-events-none transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <span className="w-5 h-5 border-2 border-dark-base border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Form submission feedbacks */}
            <AnimatePresence>
              {submitStatus === "success" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute inset-0 bg-dark-base/95 rounded-3xl p-6 flex flex-col items-center justify-center text-center z-20 border border-neon-blue/20"
                >
                  <CheckCircle className="w-16 h-16 text-neon-blue mb-4 animate-bounce" />
                  <h4 className="font-display font-extrabold text-xl text-white">Message Sent!</h4>
                  <p className="text-gray-400 text-sm mt-2 max-w-sm">
                    Thank you, Jainil has received your message and will get back to you shortly.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
