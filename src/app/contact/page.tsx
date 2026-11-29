'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { Navbar } from '@/components/Navbar';
import { profile } from '@/data/portfolio';
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Copy,
  Send,
  Download,
} from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleCopy = (value: string, label: string) => {
    navigator.clipboard
      .writeText(value)
      .then(() => toast.success(`${label} copied to clipboard`))
      .catch(() => toast.error(`Could not copy ${label}`));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Hi Jay,%0D%0A%0D%0A${encodeURIComponent(
      formData.message
    )}%0D%0A%0D%0A---%0D%0AFrom: ${encodeURIComponent(formData.name)} (${encodeURIComponent(
      formData.email
    )})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      formData.subject
    )}&body=${body}`;
    toast.success('Opening your email client...');
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8 transition-colors"
          >
            <ArrowLeft size={16} /> Back to Home
          </Link>

          <div className="mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-primary">
              Direct Channels
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold mt-2 mb-4 text-gradient">
              Get In Touch
            </h1>
            <p className="text-muted-foreground max-w-2xl">
              Interested in discussing Workforce Management, Enterprise SaaS consulting, AI safety,
              or engineering collaborations? Reach out directly below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-4">
              <div className="card p-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="text-primary shrink-0" size={20} />
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-muted-foreground">EMAIL</p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-sm font-medium hover:text-primary truncate block"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(profile.email, 'Email')}
                  className="p-2 rounded-md hover:bg-accent text-muted-foreground hover:text-primary shrink-0"
                  aria-label="Copy email"
                  title="Copy email"
                >
                  <Copy size={16} />
                </button>
              </div>

              <div className="card p-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Phone className="text-primary shrink-0" size={20} />
                  <div>
                    <p className="text-xs font-mono text-muted-foreground">PHONE</p>
                    <a
                      href={`tel:${profile.phone.replace(/-/g, '')}`}
                      className="text-sm font-medium hover:text-primary"
                    >
                      {profile.phone}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(profile.phone, 'Phone number')}
                  className="p-2 rounded-md hover:bg-accent text-muted-foreground hover:text-primary shrink-0"
                  aria-label="Copy phone number"
                  title="Copy phone number"
                >
                  <Copy size={16} />
                </button>
              </div>

              <div className="card p-5 flex items-center gap-3">
                <MapPin className="text-primary shrink-0" size={20} />
                <div>
                  <p className="text-xs font-mono text-muted-foreground">LOCATION</p>
                  <p className="text-sm font-medium">{profile.location}</p>
                </div>
              </div>

              <div className="card p-5 space-y-3">
                <p className="text-xs font-mono text-muted-foreground">PROFILES &amp; RESUME</p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground text-xs font-medium transition-colors"
                  >
                    <Linkedin size={15} /> LinkedIn
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground text-xs font-medium transition-colors"
                  >
                    <Github size={15} /> GitHub
                  </a>
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download="Jay_Trivedi_Solution_Consultant_Resume.pdf"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-border hover:border-primary text-xs font-medium transition-colors"
                  >
                    <Download size={15} /> Resume PDF
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="lg:col-span-3 card p-6 sm:p-8 space-y-5">
              <h2 className="text-xl font-bold">Send a Message</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono text-muted-foreground mb-1.5">
                    YOUR NAME
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Alex Mercer"
                    className="w-full px-3.5 py-2.5 rounded-md bg-background border border-border focus:border-primary focus:outline-none text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-mono text-muted-foreground mb-1.5">
                    YOUR EMAIL
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full px-3.5 py-2.5 rounded-md bg-background border border-border focus:border-primary focus:outline-none text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-mono text-muted-foreground mb-1.5">
                  SUBJECT
                </label>
                <input
                  id="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="WFM Solution Consulting / Collaboration"
                  className="w-full px-3.5 py-2.5 rounded-md bg-background border border-border focus:border-primary focus:outline-none text-sm"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono text-muted-foreground mb-1.5">
                  MESSAGE
                </label>
                <textarea
                  id="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share details about the opportunity, project, or inquiry..."
                  className="w-full px-3.5 py-2.5 rounded-md bg-background border border-border focus:border-primary focus:outline-none text-sm"
                />
              </div>

              <button
                type="submit"
                className="btn-primary w-full inline-flex items-center justify-center gap-2"
              >
                <Send size={16} /> Send Message
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
