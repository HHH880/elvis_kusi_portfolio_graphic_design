import { useState, FormEvent } from 'react';
import { Mail, Phone, MapPin, Clock, Copy, Check, MessageSquare } from 'lucide-react';

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Brand Identity',
    message: '',
  });

  const handleCopy = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setFormSubmitted(true);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[var(--cream2)] border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 md:px-16">
        <div className="flex items-center gap-4 text-[10px] tracking-[0.45em] uppercase text-[var(--gold)] mb-3">
          <span className="text-[var(--muted2)] font-mono">06</span>
          <span className="w-8 h-[1px] bg-[var(--gold)]"></span>
          Contact
        </div>

        <h2 className="font-serif text-4xl sm:text-6xl font-normal leading-none text-[var(--ink)] mb-16">
          Let's <br />
          <em className="italic text-[var(--gold)]">Work</em> Together
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Contact Information */}
          <div className="lg:col-span-5 space-y-8">
            <p className="font-serif italic text-lg sm:text-xl text-[var(--ink2)] leading-relaxed pl-6 border-l-2 border-[var(--gold)]">
              "Great design begins with a great conversation. Tell me about your vision — I'm all ears."
            </p>

            <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
              {/* Email */}
              <div className="py-4 flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-[var(--border)] flex items-center justify-center text-[var(--muted)] group-hover:border-[var(--gold)] group-hover:text-[var(--gold)] transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[9px] uppercase tracking-[0.3em] text-[var(--muted2)]">Email</div>
                    <a
                      href="mailto:ke014192@gmail.com"
                      className="text-xs sm:text-sm text-[var(--ink)] font-medium hover:text-[var(--gold)] transition-colors"
                    >
                      ke014192@gmail.com
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy('ke014192@gmail.com', 'email')}
                  className="p-2 text-[var(--muted2)] hover:text-[var(--ink)] transition-colors"
                  title="Copy email"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Phone / WhatsApp */}
              <div className="py-4 flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-[var(--border)] flex items-center justify-center text-[var(--muted)] group-hover:border-[var(--gold)] group-hover:text-[var(--gold)] transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[9px] uppercase tracking-[0.3em] text-[var(--muted2)]">Phone / WhatsApp</div>
                    <a
                      href="https://wa.me/233530549757"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm text-[var(--ink)] font-medium hover:text-[var(--gold)] transition-colors"
                    >
                      +233 53 054 9757
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy('+233530549757', 'phone')}
                  className="p-2 text-[var(--muted2)] hover:text-[var(--ink)] transition-colors"
                  title="Copy phone"
                >
                  {copiedPhone ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Location */}
              <div className="py-4 flex items-center gap-4 group">
                <div className="w-10 h-10 border border-[var(--border)] flex items-center justify-center text-[var(--muted)]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[9px] uppercase tracking-[0.3em] text-[var(--muted2)]">Location</div>
                  <div className="text-xs sm:text-sm text-[var(--ink)] font-medium">Kumasi, Ghana · Remote Worldwide</div>
                </div>
              </div>

              {/* Response Time */}
              <div className="py-4 flex items-center gap-4 group">
                <div className="w-10 h-10 border border-[var(--border)] flex items-center justify-center text-[var(--muted)]">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[9px] uppercase tracking-[0.3em] text-[var(--muted2)]">Response Time</div>
                  <div className="text-xs sm:text-sm text-[var(--ink)] font-medium">Within 24 hours</div>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Action Button */}
            <a
              href="https://wa.me/233530549757"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-emerald-700 text-white px-6 py-3 text-[10px] tracking-[0.3em] uppercase hover:bg-emerald-800 transition-colors w-full sm:w-auto justify-center"
            >
              <MessageSquare className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Interactive Form */}
          <div className="lg:col-span-7 bg-[var(--cream)] border border-[var(--border)] p-8 sm:p-10 shadow-sm">
            {formSubmitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-12 h-12 border border-[var(--gold)] text-[var(--gold)] rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl text-[var(--ink)]">Thank You!</h3>
                <p className="text-xs text-[var(--muted)] max-w-sm mx-auto leading-relaxed">
                  Your message has been received. Elvis will review your inquiry and get back to you shortly.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="mt-4 text-[9px] uppercase tracking-[0.3em] border-b border-[var(--gold)] text-[var(--gold)] pb-1"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[9px] uppercase tracking-[0.3em] text-[var(--muted2)] mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Abena Owusu"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[var(--cream2)] border border-[var(--border)] px-4 py-3 text-xs text-[var(--ink)] outline-none focus:border-[var(--gold)] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] uppercase tracking-[0.3em] text-[var(--muted2)] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. abena@brand.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[var(--cream2)] border border-[var(--border)] px-4 py-3 text-xs text-[var(--ink)] outline-none focus:border-[var(--gold)] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] uppercase tracking-[0.3em] text-[var(--muted2)] mb-2">
                    Service Needed
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full bg-[var(--cream2)] border border-[var(--border)] px-4 py-3 text-xs text-[var(--ink)] outline-none focus:border-[var(--gold)] transition-colors"
                  >
                    <option value="Brand Identity">Brand & Visual Identity</option>
                    <option value="Print / Editorial">Print & Editorial Design</option>
                    <option value="UI/UX Design">UI / UX Design</option>
                    <option value="Packaging Design">Packaging Design</option>
                    <option value="Other">Other Custom Project</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[9px] uppercase tracking-[0.3em] text-[var(--muted2)] mb-2">
                    Project Brief / Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell me about your goals, timeline, and deliverables..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[var(--cream2)] border border-[var(--border)] px-4 py-3 text-xs text-[var(--ink)] outline-none focus:border-[var(--gold)] transition-colors resize-y"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[var(--ink)] text-[var(--cream)] font-serif italic text-base py-4 hover:bg-[var(--gold)] hover:text-[var(--ink)] transition-colors duration-300 disabled:opacity-50"
                >
                  {submitting ? 'Sending Message...' : 'Send Inquiry →'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
