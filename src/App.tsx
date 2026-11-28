/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Twitter,
  Facebook,
  X,
} from 'lucide-react';
import {
  divisionItems,
  galleryItems,
  osisMembers,
  pkMembers,
  programItems,
  type DivisionItem,
  type GalleryItem,
  type MemberItem,
} from './data/pkosisData';

function useVisibleCardsCount() {
  const [count, setCount] = useState<number>(3);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 768) {
        setCount(1);
      } else if (window.innerWidth < 992) {
        setCount(2);
      } else {
        setCount(3);
      }
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return count;
}

interface MemberCarouselProps {
  items: MemberItem[];
  visibleCount: number;
}

function MemberCarousel({ items, visibleCount }: MemberCarouselProps) {
  const [startIndex, setStartIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setStartIndex((prev) => (prev + 1) % items.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [items.length, paused]);

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % items.length);
  };

  const displayed = Array.from({ length: Math.min(visibleCount, items.length) }, (_, idx) => {
    return items[(startIndex + idx) % items.length];
  });

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="grid gap-5"
        style={{
          gridTemplateColumns: `repeat(${displayed.length}, minmax(0, 1fr))`,
        }}
      >
        {displayed.map((member) => (
          <div key={member.name} className="member-card">
            <img src={member.image} alt={member.name} loading="lazy" />
            <h4>{member.name}</h4>
            <span className="member-role">{member.role}</span>
            <p>
              <b>{member.quote}</b>
            </p>
          </div>
        ))}
      </div>

      <button
        type="button"
        aria-label="Previous slide"
        onClick={handlePrev}
        className="carousel-arrow-btn absolute left-2 top-1/2 -translate-y-1/2 md:-left-14 z-10"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={handleNext}
        className="carousel-arrow-btn absolute right-2 top-1/2 -translate-y-1/2 md:-right-14 z-10"
      >
        <ChevronRight size={24} />
      </button>
    </div>
  );
}

interface DivisionCarouselProps {
  items: DivisionItem[];
  visibleCount: number;
}

function DivisionCarousel({ items, visibleCount }: DivisionCarouselProps) {
  const [startIndex, setStartIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setStartIndex((prev) => (prev + 1) % items.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [items.length, paused]);

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % items.length);
  };

  const displayed = Array.from({ length: Math.min(visibleCount, items.length) }, (_, idx) => {
    return items[(startIndex + idx) % items.length];
  });

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="grid gap-5"
        style={{
          gridTemplateColumns: `repeat(${displayed.length}, minmax(0, 1fr))`,
        }}
      >
        {displayed.map((division) => (
          <div key={division.title} className="member-card">
            <img src={division.image} alt={division.title} loading="lazy" />
            <h4>{division.title}</h4>
            <span className="member-role">{division.field}</span>
            <p>
              <b>Coordinator: {division.coordinator}</b>
            </p>
            <p>
              <b>Secretary Coordinator: {division.secretaryCoordinator}</b>
            </p>
          </div>
        ))}
      </div>

      <button
        type="button"
        aria-label="Previous division"
        onClick={handlePrev}
        className="carousel-arrow-btn absolute left-2 top-1/2 -translate-y-1/2 md:-left-14 z-10"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        type="button"
        aria-label="Next division"
        onClick={handleNext}
        className="carousel-arrow-btn absolute right-2 top-1/2 -translate-y-1/2 md:-right-14 z-10"
      >
        <ChevronRight size={24} />
      </button>
    </div>
  );
}

export default function App() {
  const visibleCards = useVisibleCardsCount();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [flippedCardIndex, setFlippedCardIndex] = useState<number | null>(null);
  const [galleryFilter, setGalleryFilter] = useState<'*' | 'app' | 'card'>('*');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [contactStatus, setContactStatus] = useState<'idle' | 'loading' | 'sent' | 'error'>('idle');
  const [contactError, setContactError] = useState('');

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSent, setNewsletterSent] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredGallery =
    galleryFilter === '*'
      ? galleryItems
      : galleryItems.filter((item) => item.category === galleryFilter);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, subject, message } = contactForm;

    if (name.trim().length < 4) {
      setContactStatus('error');
      setContactError('Please enter at least 4 characters for your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setContactStatus('error');
      setContactError('Please enter a valid email address.');
      return;
    }
    if (subject.trim().length < 4) {
      setContactStatus('error');
      setContactError('Please enter at least 4 characters for the subject.');
      return;
    }
    if (!message.trim()) {
      setContactStatus('error');
      setContactError('Please write something for us.');
      return;
    }

    setContactStatus('loading');
    setContactError('');
    window.setTimeout(() => {
      setContactStatus('sent');
      setContactForm({ name: '', email: '', subject: '', message: '' });
    }, 500);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSent(true);
    setNewsletterEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-[#444444]">
      {/* Top Bar */}
      <div
        id="topbar"
        className={`hidden lg:flex items-center fixed left-0 right-0 z-[998] ${
          scrolled ? 'topbar-scrolled -top-10' : 'top-0'
        }`}
      >
        <div className="max-w-[1140px] w-full mx-auto px-4 flex items-center justify-between">
          <div className="contact-info flex items-center gap-5">
            <a href="mailto:pkosissmansa25@gmail.com" className="inline-flex items-center gap-1.5">
              <Mail size={14} className="text-[#cc1616]" />
              <span>pkosissmansa25@gmail.com</span>
            </a>
            <a
              href="https://wa.me/628194269999"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5"
            >
              <MessageCircle size={14} className="text-[#cc1616]" />
              <span>628194269999</span>
            </a>
          </div>
          <div className="social-links flex items-center">
            <a href="https://x.com/" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <Twitter size={14} />
            </a>
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <Facebook size={14} />
            </a>
            <a
              href="https://www.instagram.com/pkosissman1mdo?igsh=MXRueXh2dW12eHRrdw=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <Instagram size={14} />
            </a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* Header */}
      <header
        id="header"
        className={`fixed left-0 right-0 ${scrolled ? 'header-scrolled' : ''}`}
      >
        <div className="max-w-[1140px] w-full mx-auto px-4 flex items-center justify-between">
          <a href="#hero" className="logo flex items-center">
            <img
              src="/assets/img/logo-header.png"
              alt="Logo PK-OSIS SMANSA"
              className="max-h-[68px] w-auto"
            />
          </a>

          <nav className="nav-menu hidden lg:block">
            <ul>
              <li className="active">
                <a href="#hero">Home</a>
              </li>
              <li className="drop-down">
                <a href="#abouts" className="inline-flex items-center gap-1">
                  <span>About</span>
                  <ChevronDown size={14} />
                </a>
                <ul>
                  <li>
                    <a href="#abouts">About Us</a>
                  </li>
                  <li>
                    <a href="#key-of-pkosis">Key of PK-OSIS</a>
                  </li>
                  <li>
                    <a href="#our-division">Our Division</a>
                  </li>
                </ul>
              </li>
              <li>
                <a href="#programs">Programs</a>
              </li>
              <li>
                <a href="#portfolio">Gallery</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </nav>

          <button
            type="button"
            className="lg:hidden text-white p-2"
            aria-label="Toggle navigation"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white mx-4 mt-2 rounded-lg shadow-xl p-4 text-[#191919]">
            <ul className="space-y-2 text-sm font-medium">
              <li>
                <a
                  href="#hero"
                  className="block py-2 text-[#cc1616]"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setMobileAboutOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between py-2 text-left text-[#191919]"
                >
                  <span>About</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${mobileAboutOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {mobileAboutOpen && (
                  <ul className="pl-4 space-y-1.5 pb-2">
                    <li>
                      <a
                        href="#abouts"
                        className="block py-1 text-[#444444]"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        About Us
                      </a>
                    </li>
                    <li>
                      <a
                        href="#key-of-pkosis"
                        className="block py-1 text-[#444444]"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Key of PK-OSIS
                      </a>
                    </li>
                    <li>
                      <a
                        href="#our-division"
                        className="block py-1 text-[#444444]"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Our Division
                      </a>
                    </li>
                  </ul>
                )}
              </li>
              <li>
                <a
                  href="#programs"
                  className="block py-2 text-[#191919]"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Programs
                </a>
              </li>
              <li>
                <a
                  href="#portfolio"
                  className="block py-2 text-[#191919]"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="block py-2 text-[#191919]"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="hero" className="flex items-center">
        <div className="max-w-[1140px] w-full mx-auto px-4 hero-container">
          <h1>PK-OSIS</h1>
          <h2>With Visions Creates True Impacts.</h2>
          <a href="#abouts" className="btn-get-started">
            know more
          </a>
        </div>
      </section>

      <main id="main">
        {/* About Us Section */}
        <section id="abouts" className="abouts pt-24 pb-16">
          <div className="max-w-[1140px] mx-auto px-4">
            <div className="section-title">
              <span className="section-watermark">About Us</span>
              <h2>About Us</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-4">
              <div className="lg:col-span-5">
                <img
                  src="/assets/img/about.jpg"
                  className="w-full h-auto rounded shadow-md object-cover"
                  alt="PK-OSIS SMAN 1 Manado"
                />
              </div>
              <div className="lg:col-span-7 space-y-4">
                <h3 className="text-2xl font-bold text-[#191919]">PK-OSIS</h3>
                <p className="italic leading-relaxed text-[#444444]">
                  PK, which stands for Perwakilan Kelas or Student Representative Council, is an
                  organization in school that works alongside OSIS (Organisasi Siswa Intra Sekolah
                  or Student Council). The main role of PK is to represent the voice of students,
                  evaluate, and monitor OSIS programs to make sure they are beneficial and
                  well-organized. MPK also provides suggestions, criticism, and feedback to OSIS in
                  order to make school activities better. In short, PK acts as a legislative body,
                  while OSIS functions as the executive body in the student organization system. Both
                  have the same goal, to create a better, more active, and more disciplined school
                  environment.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Key Of PK-OSIS Section (PK) */}
        <section id="key-of-pkosis" className="py-16">
          <div className="max-w-[1140px] mx-auto px-4 md:px-16">
            <div className="section-title">
              <span className="section-watermark">Key Of PK-OSIS</span>
              <h2>Student Representative (PK)</h2>
              <p>Student Representative members</p>
            </div>
            <MemberCarousel items={pkMembers} visibleCount={visibleCards} />
          </div>
        </section>

        {/* Key Of OSIS Section */}
        <section id="key-of-osis" className="py-16">
          <div className="max-w-[1140px] mx-auto px-4 md:px-16">
            <div className="section-title">
              <span className="section-watermark">Key Of PK-OSIS</span>
              <h2>Student Council (OSIS)</h2>
              <p>Student Councils members</p>
            </div>
            <MemberCarousel items={osisMembers} visibleCount={visibleCards} />
          </div>
        </section>

        {/* Key Of Division Section */}
        <section id="our-division" className="py-16">
          <div className="max-w-[1140px] mx-auto px-4 md:px-16">
            <div className="section-title">
              <span className="section-watermark">Key Of Division</span>
              <h2>Our Division Members</h2>
              <p>Meet the amazing 10 members of our division</p>
            </div>
            <DivisionCarousel items={divisionItems} visibleCount={visibleCards} />
          </div>
        </section>

        {/* Programs Section */}
        <section id="programs" className="program-gallery section-bg py-16">
          <div className="max-w-[1140px] mx-auto px-4">
            <div className="section-title">
              <span className="section-watermark">Programs</span>
              <h2>Programs</h2>
              <p>
                List of flagship work programs of the Student Representative and Student Council
                (PK-OSIS)
              </p>
            </div>

            <div className="gallery-grid mt-6">
              {programItems.map((program, index) => (
                <div
                  key={program.title}
                  className={`flip-card ${flippedCardIndex === index ? 'is-flipped' : ''}`}
                  onClick={() =>
                    setFlippedCardIndex((prev) => (prev === index ? null : index))
                  }
                >
                  <div className="flip-card-inner">
                    <div className="flip-card-front">
                      <img src={program.image} alt={program.title} loading="lazy" />
                      <div className="front-text">
                        <h4>{program.title}</h4>
                        <p>{program.date}</p>
                      </div>
                    </div>
                    <div className="flip-card-back">
                      <img src={program.image} alt={`${program.title} details`} loading="lazy" />
                      <div className="back-text">
                        <h4>{program.category}</h4>
                        <p>{program.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery / Portfolio Section */}
        <section id="portfolio" className="portfolio py-16">
          <div className="max-w-[1140px] mx-auto px-4">
            <div className="section-title">
              <span className="section-watermark">Gallery</span>
              <h2>Gallery</h2>
              <p>
                This gallery is an honest visual archive, presenting the full range of our
                activities, from planned events to the most random
              </p>
            </div>

            <div className="flex justify-center">
              <ul id="portfolio-flters">
                <li
                  className={galleryFilter === '*' ? 'filter-active' : ''}
                  onClick={() => setGalleryFilter('*')}
                >
                  All
                </li>
                <li
                  className={galleryFilter === 'app' ? 'filter-active' : ''}
                  onClick={() => setGalleryFilter('app')}
                >
                  School Activities
                </li>
                <li
                  className={galleryFilter === 'card' ? 'filter-active' : ''}
                  onClick={() => setGalleryFilter('card')}
                >
                  Outside Activities
                </li>
              </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
              {filteredGallery.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="group overflow-hidden rounded shadow-sm hover:shadow-lg transition-shadow bg-gray-100 block text-left"
                >
                  <img
                    src={item.image}
                    alt={`${item.label} #${item.id}`}
                    loading="lazy"
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="contact py-16">
          <div className="max-w-[1140px] mx-auto px-4">
            <div className="section-title">
              <span className="section-watermark">Contact</span>
              <h2>Contact</h2>
              <p>
                Get in touch with us through this contact section for any questions or
                collaboration.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 mb-6">
              <div className="lg:col-span-6">
                <div className="info-box">
                  <div className="info-icon">
                    <MapPin size={24} />
                  </div>
                  <h3>Our Address</h3>
                  <p>Pramuka Street 16, Sario</p>
                </div>
              </div>
              <div className="lg:col-span-3">
                <div className="info-box">
                  <div className="info-icon">
                    <Mail size={24} />
                  </div>
                  <h3>Email Us</h3>
                  <p>pkosissmansa25@gmail.com</p>
                </div>
              </div>
              <div className="lg:col-span-3">
                <div className="info-box">
                  <div className="info-icon">
                    <Phone size={24} />
                  </div>
                  <h3>Call Us</h3>
                  <p>+62 819 426 9999</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6">
                <iframe
                  title="Peta SMA Negeri 1 Manado"
                  src="https://www.google.com/maps?q=SMA+Negeri+1+Manado&output=embed"
                  style={{ border: 0, width: '100%', height: '384px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="lg:col-span-6">
                <form onSubmit={handleContactSubmit} className="contact-form-card space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={contactForm.name}
                      onChange={(e) =>
                        setContactForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={contactForm.email}
                      onChange={(e) =>
                        setContactForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      name="subject"
                      placeholder="Subject"
                      value={contactForm.subject}
                      onChange={(e) =>
                        setContactForm((prev) => ({ ...prev, subject: e.target.value }))
                      }
                    />
                  </div>
                  <div>
                    <textarea
                      name="message"
                      rows={5}
                      placeholder="Message"
                      value={contactForm.message}
                      onChange={(e) =>
                        setContactForm((prev) => ({ ...prev, message: e.target.value }))
                      }
                    />
                  </div>

                  {contactStatus === 'error' && (
                    <div className="bg-[#ed3c0d] text-white p-3 text-sm font-semibold">
                      {contactError}
                    </div>
                  )}
                  {contactStatus === 'sent' && (
                    <div className="bg-[#18d26e] text-white p-3 text-sm font-semibold text-center">
                      Your message has been sent. Thank you!
                    </div>
                  )}

                  <div className="text-center">
                    <button type="submit" disabled={contactStatus === 'loading'}>
                      {contactStatus === 'loading' ? 'Sending...' : 'Send Message'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="footer">
        <div className="footer-top">
          <div className="max-w-[1140px] mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-4">
                <div className="footer-info">
                  <h3>PK-OSIS</h3>
                  <p className="text-sm leading-relaxed">
                    SMA Negeri 1 Manado
                    <br />
                    Pramuka Street 16, Sario, Manado
                    <br />
                    <br />
                    <strong>Phone:</strong> +62 819 426 9999
                    <br />
                    <strong>Email:</strong> pkosissmansa25@gmail.com
                  </p>
                  <div className="social-links mt-4 flex justify-center">
                    <a
                      href="https://x.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Twitter"
                    >
                      <Twitter size={16} />
                    </a>
                    <a
                      href="https://www.facebook.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                    >
                      <Facebook size={16} />
                    </a>
                    <a
                      href="https://www.instagram.com/pkosissman1mdo?igsh=MXRueXh2dW12eHRrdw=="
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                    >
                      <Instagram size={16} />
                    </a>
                    <a
                      href="https://www.linkedin.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                    >
                      <Linkedin size={16} />
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 footer-links">
                <h4>Useful Links</h4>
                <ul>
                  <li>
                    <ChevronRight size={14} className="text-[#ed5b5b]" />
                    <a href="#hero">Home</a>
                  </li>
                  <li>
                    <ChevronRight size={14} className="text-[#ed5b5b]" />
                    <a href="#abouts">About us</a>
                  </li>
                  <li>
                    <ChevronRight size={14} className="text-[#ed5b5b]" />
                    <a href="#key-of-pkosis">Key of PK-OSIS</a>
                  </li>
                  <li>
                    <ChevronRight size={14} className="text-[#ed5b5b]" />
                    <a href="#our-division">Our Division</a>
                  </li>
                  <li>
                    <ChevronRight size={14} className="text-[#ed5b5b]" />
                    <a href="#programs">Programs</a>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-2 footer-links">
                <h4>Explore</h4>
                <ul>
                  <li>
                    <ChevronRight size={14} className="text-[#ed5b5b]" />
                    <a href="#key-of-osis">Student Council</a>
                  </li>
                  <li>
                    <ChevronRight size={14} className="text-[#ed5b5b]" />
                    <a href="#portfolio">Gallery</a>
                  </li>
                  <li>
                    <ChevronRight size={14} className="text-[#ed5b5b]" />
                    <a href="#contact">Contact</a>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-4 footer-newsletter">
                <h4>Our Newsletter</h4>
                <p className="text-gray-300 text-sm">
                  Stay updated with PK-OSIS SMAN 1 Manado programs and school events.
                </p>
                <form
                  onSubmit={handleNewsletterSubmit}
                  className="mt-6 bg-white p-1.5 relative rounded flex"
                >
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Enter your email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="flex-1 px-2 py-1 text-sm text-[#191919] outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-[#cc1616] hover:bg-[#e82d2d] text-white px-4 py-1.5 text-sm rounded transition-colors cursor-pointer"
                  >
                    Subscribe
                  </button>
                </form>
                {newsletterSent && (
                  <p className="text-xs text-[#18d26e] mt-2">
                    Subscribed! Thank you for joining our updates.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-[1140px] mx-auto px-4">
          <div className="copyright text-sm text-gray-300">
            &copy; Copyright <strong>PK-OSIS SMAN 1 Manado</strong>. All Rights Reserved
          </div>
          <div className="credits">
            Template base by <a href="https://bootstrapmade.com/">BootstrapMade</a>
          </div>
        </div>
      </footer>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-[100000] bg-black/85 flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close image preview"
              onClick={() => setLightboxItem(null)}
              className="self-end mb-2 text-white hover:text-[#e82d2d] p-1"
            >
              <X size={28} />
            </button>
            <img
              src={lightboxItem.image}
              alt={lightboxItem.label}
              className="max-h-[80vh] w-auto rounded shadow-2xl object-contain"
            />
            <p className="text-white text-sm mt-3">{lightboxItem.label}</p>
          </div>
        </div>
      )}

      {/* Back to top button */}
      {scrolled && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="back-to-top"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </div>
  );
}
