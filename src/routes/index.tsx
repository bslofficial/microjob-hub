import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import {
  Search,
  MapPin,
  Star,
  Clock,
  CheckCircle,
  ArrowRight,
  Briefcase,
  Users,
  TrendingUp,
  Shield,
  Code2,
  PenTool,
  Database,
  Megaphone,
  Video,
  Globe,
  ChevronRight,
  Phone,
  Mail,
  User,
  FileText,
  Layers,
} from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Home,
})

const JOBS = [
  {
    id: 1,
    title: 'WordPress E-commerce Site Development',
    category: 'Web Development',
    budget: '৳8,500',
    duration: '7 days',
    location: 'Dhaka',
    posted: '2 hours ago',
    skills: ['WordPress', 'WooCommerce', 'PHP'],
    level: 'Intermediate',
    proposals: 12,
    description: 'Need an experienced WordPress developer to build a complete e-commerce store with payment gateway integration (bKash, Nagad).',
    color: 'blue',
  },
  {
    id: 2,
    title: 'Product Data Entry — 1,200 SKUs',
    category: 'Data Entry',
    budget: '৳3,200',
    duration: '3 days',
    location: 'Remote',
    posted: '5 hours ago',
    skills: ['Excel', 'Data Entry', 'Typing'],
    level: 'Beginner',
    proposals: 31,
    description: 'Enter product details from a supplier catalog into our inventory system. Accuracy and attention to detail are essential.',
    color: 'cyan',
  },
  {
    id: 3,
    title: 'Brand Identity Design for Dhaka Startup',
    category: 'Graphic Design',
    budget: '৳12,000',
    duration: '10 days',
    location: 'Dhaka',
    posted: '1 day ago',
    skills: ['Illustrator', 'Figma', 'Branding'],
    level: 'Expert',
    proposals: 8,
    description: 'Looking for a talented designer to create logo, color palette, and brand guidelines for a new food-tech startup in Dhaka.',
    color: 'indigo',
  },
  {
    id: 4,
    title: 'Facebook & Instagram Ad Campaign Manager',
    category: 'Digital Marketing',
    budget: '৳6,000',
    duration: '30 days',
    location: 'Remote',
    posted: '3 hours ago',
    skills: ['Meta Ads', 'Copywriting', 'Analytics'],
    level: 'Intermediate',
    proposals: 19,
    description: 'Manage our monthly social media ad campaigns for a fashion brand. Must have proven experience with Bangladeshi audiences.',
    color: 'blue',
  },
  {
    id: 5,
    title: 'Bengali Content Writing — 20 Blog Articles',
    category: 'Content Writing',
    budget: '৳4,800',
    duration: '14 days',
    location: 'Remote',
    posted: '6 hours ago',
    skills: ['Bengali', 'SEO Writing', 'Research'],
    level: 'Intermediate',
    proposals: 24,
    description: 'Write engaging, SEO-optimized blog articles in Bengali for a health and wellness website targeting Bangladeshi readers.',
    color: 'cyan',
  },
  {
    id: 6,
    title: 'YouTube Video Editing — 8 Videos/Month',
    category: 'Video Editing',
    budget: '৳9,000',
    duration: 'Ongoing',
    location: 'Remote',
    posted: '12 hours ago',
    skills: ['Premiere Pro', 'After Effects', 'Thumbnails'],
    level: 'Intermediate',
    proposals: 15,
    description: 'Edit raw footage into polished 8–15 minute YouTube videos. Need motion graphics, captions, and custom thumbnails.',
    color: 'indigo',
  },
  {
    id: 7,
    title: 'React.js Dashboard for HR Software',
    category: 'Web Development',
    budget: '৳22,000',
    duration: '21 days',
    location: 'Chittagong',
    posted: '2 days ago',
    skills: ['React', 'TypeScript', 'Tailwind'],
    level: 'Expert',
    proposals: 6,
    description: 'Build a responsive HR dashboard with attendance tracking, payroll summaries, and leave management modules.',
    color: 'blue',
  },
  {
    id: 8,
    title: 'SEO Audit & Optimization — Bangladeshi E-shop',
    category: 'Digital Marketing',
    budget: '৳5,500',
    duration: '7 days',
    location: 'Remote',
    posted: '18 hours ago',
    skills: ['SEO', 'Ahrefs', 'Google Analytics'],
    level: 'Intermediate',
    proposals: 11,
    description: 'Complete SEO audit of our 200-page e-commerce store and implement on-page optimizations to improve ranking on Google.com.bd.',
    color: 'cyan',
  },
  {
    id: 9,
    title: 'English to Bengali Legal Translation',
    category: 'Translation',
    budget: '৳7,200',
    duration: '5 days',
    location: 'Remote',
    posted: '4 hours ago',
    skills: ['Bengali', 'English', 'Legal Terms'],
    level: 'Expert',
    proposals: 7,
    description: 'Translate 15,000 words of legal contracts from English to formal Bengali. Strong legal vocabulary is a must.',
    color: 'indigo',
  },
]

const CATEGORIES = [
  { label: 'All Jobs', icon: Layers },
  { label: 'Web Development', icon: Code2 },
  { label: 'Graphic Design', icon: PenTool },
  { label: 'Data Entry', icon: Database },
  { label: 'Digital Marketing', icon: Megaphone },
  { label: 'Video Editing', icon: Video },
  { label: 'Content Writing', icon: FileText },
  { label: 'Translation', icon: Globe },
]

const COLOR_MAP: Record<string, { badge: string; dot: string }> = {
  blue: { badge: 'bg-blue-50 text-blue-700', dot: 'bg-blue-500' },
  cyan: { badge: 'bg-cyan-50 text-cyan-700', dot: 'bg-cyan-500' },
  indigo: { badge: 'bg-indigo-50 text-indigo-700', dot: 'bg-indigo-500' },
}

const LEVEL_MAP: Record<string, string> = {
  Beginner: 'bg-green-50 text-green-700',
  Intermediate: 'bg-amber-50 text-amber-700',
  Expert: 'bg-purple-50 text-purple-700',
}

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&')
}

function Home() {
  const [activeCategory, setActiveCategory] = useState('All Jobs')
  const [searchQuery, setSearchQuery] = useState('')
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    division: '',
    skill: '',
    experience: '',
    bio: '',
    portfolio: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')

  const filteredJobs = JOBS.filter((job) => {
    const matchesCategory =
      activeCategory === 'All Jobs' || job.category === activeCategory
    const matchesSearch =
      searchQuery === '' ||
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setFormState({ ...formState, [e.target.name]: e.target.value })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setFormError('')
    try {
      await fetch('/worker-registration.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'worker-registration', ...formState }),
      })
      setSubmitted(true)
    } catch {
      setFormError('Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen" style={{ background: 'var(--surface)' }}>
      {/* ── NAV ── */}
      <nav
        className="sticky top-0 z-50 px-4"
        style={{
          background: 'rgba(255,255,255,0.9)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid #e2e8f0',
        }}
      >
        <div
          className="max-w-6xl mx-auto flex items-center justify-between"
          style={{ height: '64px' }}
        >
          <div className="flex items-center gap-2">
            <div
              className="flex items-center justify-center rounded-xl"
              style={{
                width: 36,
                height: 36,
                background: 'linear-gradient(135deg, #1d4ed8, #0891b2)',
              }}
            >
              <Briefcase size={18} color="white" />
            </div>
            <span
              className="font-bold text-xl"
              style={{ fontFamily: 'Sora, sans-serif', color: '#0f172a' }}
            >
              MicroJob<span style={{ color: '#0891b2' }}>Hub</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <a
              href="#jobs"
              style={{ color: '#475569', fontWeight: 600, textDecoration: 'none', fontSize: 14 }}
            >
              Browse Jobs
            </a>
            <a
              href="#register"
              style={{ color: '#475569', fontWeight: 600, textDecoration: 'none', fontSize: 14 }}
            >
              Become a Worker
            </a>
            <a
              href="#how-it-works"
              style={{ color: '#475569', fontWeight: 600, textDecoration: 'none', fontSize: 14 }}
            >
              How It Works
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button
              style={{ color: '#1d4ed8', fontWeight: 700, fontSize: 14, background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Sora, sans-serif' }}
            >
              Log In
            </button>
            <a
              href="#register"
              className="btn-primary"
              style={{ padding: '8px 18px', fontSize: 14, textDecoration: 'none', display: 'inline-block' }}
            >
              Post a Job
            </a>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="hero-bg animate-fade-up" style={{ padding: '80px 16px 64px' }}>
        <div className="hero-grid" />
        <div className="max-w-6xl mx-auto relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <div>
              <div
                className="inline-flex items-center gap-2 mb-6"
                style={{
                  background: 'rgba(6,182,212,0.15)',
                  border: '1px solid rgba(6,182,212,0.3)',
                  borderRadius: 24,
                  padding: '6px 16px',
                }}
              >
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22d3ee' }} />
                <span style={{ color: '#67e8f9', fontSize: 13, fontWeight: 700, fontFamily: 'Sora, sans-serif' }}>
                  Bangladesh's #1 Micro-Job Platform
                </span>
              </div>

              <h1
                className="animate-fade-up delay-100"
                style={{
                  fontFamily: 'Sora, sans-serif',
                  fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                  fontWeight: 800,
                  color: 'white',
                  lineHeight: 1.15,
                  marginBottom: 20,
                }}
              >
                Find Skilled Workers.
                <br />
                <span style={{ color: '#67e8f9' }}>Get Hired Fast.</span>
              </h1>

              <p
                className="animate-fade-up delay-200"
                style={{ color: '#bfdbfe', fontSize: 17, lineHeight: 1.7, marginBottom: 32, maxWidth: 480 }}
              >
                Connect with thousands of verified freelancers across Bangladesh — from Dhaka to Sylhet.
                Quality work delivered on time, every time.
              </p>

              {/* Search bar */}
              <div
                className="animate-fade-up delay-300"
                style={{
                  background: 'white',
                  borderRadius: 14,
                  padding: '6px 6px 6px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  marginBottom: 20,
                  boxShadow: '0 20px 60px rgba(0,0,0,0.25)',
                }}
              >
                <Search size={18} color="#94a3b8" style={{ flexShrink: 0 }} />
                <input
                  type="text"
                  placeholder="Search jobs — web dev, design, data entry..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    flex: 1,
                    border: 'none',
                    outline: 'none',
                    fontSize: 15,
                    fontFamily: 'Nunito, sans-serif',
                    color: '#0f172a',
                  }}
                />
                <a
                  href="#jobs"
                  className="btn-primary"
                  style={{ padding: '10px 20px', fontSize: 14, textDecoration: 'none', flexShrink: 0 }}
                >
                  Search
                </a>
              </div>

              <div className="animate-fade-up delay-400 flex flex-wrap gap-2">
                {['Web Development', 'Graphic Design', 'Data Entry', 'Digital Marketing'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => {
                      setActiveCategory(tag)
                      document.getElementById('jobs')?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    style={{
                      background: 'rgba(255,255,255,0.1)',
                      border: '1px solid rgba(255,255,255,0.25)',
                      borderRadius: 20,
                      padding: '5px 14px',
                      color: 'white',
                      fontSize: 12,
                      fontWeight: 600,
                      fontFamily: 'Sora, sans-serif',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Right — Stats */}
            <div
              className="animate-fade-up delay-300 grid grid-cols-2 gap-4"
              style={{ alignSelf: 'start', paddingTop: 8 }}
            >
              {[
                { value: '47,300+', label: 'Registered Workers', icon: Users },
                { value: '৳2.3Cr+', label: 'Paid to Freelancers', icon: TrendingUp },
                { value: '98.4%', label: 'Client Satisfaction', icon: Star },
                { value: '8,120+', label: 'Jobs Completed', icon: CheckCircle },
              ].map(({ value, label, icon: Icon }) => (
                <div key={label} className="stat-card">
                  <Icon size={22} color="#67e8f9" style={{ marginBottom: 8 }} />
                  <div
                    style={{
                      fontSize: 'clamp(1.3rem, 3vw, 1.8rem)',
                      fontWeight: 800,
                      color: 'white',
                      fontFamily: 'Sora, sans-serif',
                      lineHeight: 1,
                    }}
                  >
                    {value}
                  </div>
                  <div style={{ fontSize: 12, color: '#bfdbfe', marginTop: 4, fontWeight: 600 }}>{label}</div>
                </div>
              ))}

              {/* Trusted by badge */}
              <div
                className="col-span-2"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: 14,
                  padding: '16px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <Shield size={24} color="#22d3ee" style={{ flexShrink: 0 }} />
                <div>
                  <div style={{ color: 'white', fontWeight: 700, fontSize: 14, fontFamily: 'Sora, sans-serif' }}>
                    Verified & Secure Payments
                  </div>
                  <div style={{ color: '#bfdbfe', fontSize: 12, marginTop: 2 }}>
                    bKash · Nagad · Bank Transfer supported
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" style={{ padding: '80px 16px', background: 'white' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center" style={{ marginBottom: 48 }}>
            <p
              className="gradient-text"
              style={{ fontWeight: 700, fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}
            >
              Simple Process
            </p>
            <h2
              style={{ fontFamily: 'Sora, sans-serif', fontSize: 'clamp(1.6rem, 4vw, 2.5rem)', fontWeight: 800, color: '#0f172a' }}
            >
              How MicroJob Hub Works
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                title: 'Post Your Job',
                desc: 'Describe what you need, set your budget, and publish in minutes. Your job reaches thousands of skilled workers instantly.',
                icon: Briefcase,
              },
              {
                step: '02',
                title: 'Review Proposals',
                desc: 'Browse proposals from verified freelancers. Check portfolios, ratings, and experience before choosing the right fit.',
                icon: Users,
              },
              {
                step: '03',
                title: 'Pay Securely',
                desc: 'Release payment only when satisfied. Funds are held securely via bKash, Nagad, or bank transfer until work is approved.',
                icon: Shield,
              },
            ].map(({ step, title, desc, icon: Icon }, i) => (
              <div
                key={step}
                style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: 16,
                  padding: 28,
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: 'linear-gradient(135deg, #1d4ed8, #0891b2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 16,
                  }}
                >
                  <Icon size={22} color="white" />
                </div>
                <div
                  style={{
                    position: 'absolute',
                    top: 28,
                    right: 28,
                    fontFamily: 'Sora, sans-serif',
                    fontSize: 36,
                    fontWeight: 900,
                    color: '#e2e8f0',
                    lineHeight: 1,
                  }}
                >
                  {step}
                </div>
                <h3
                  style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: 18, color: '#0f172a', marginBottom: 10 }}
                >
                  {title}
                </h3>
                <p style={{ color: '#64748b', lineHeight: 1.65, fontSize: 14 }}>{desc}</p>
                {i < 2 && (
                  <div className="hidden md:block" style={{ position: 'absolute', right: -20, top: '50%', transform: 'translateY(-50%)', zIndex: 2 }}>
                    <ChevronRight size={20} color="#cbd5e1" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── JOB BOARD ── */}
      <section id="jobs" style={{ padding: '80px 16px' }}>
        <div className="max-w-6xl mx-auto">
          <div
            className="flex flex-col md:flex-row md:items-end justify-between gap-4"
            style={{ marginBottom: 32 }}
          >
            <div>
              <p
                className="gradient-text"
                style={{ fontWeight: 700, fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}
              >
                Live Opportunities
              </p>
              <h2
                style={{ fontFamily: 'Sora, sans-serif', fontSize: 'clamp(1.6rem, 4vw, 2.5rem)', fontWeight: 800, color: '#0f172a' }}
              >
                Browse Open Jobs
              </h2>
            </div>
            <span style={{ color: '#64748b', fontSize: 14 }}>
              Showing <strong>{filteredJobs.length}</strong> of {JOBS.length} jobs
            </span>
          </div>

          {/* Category filter */}
          <div
            style={{
              display: 'flex',
              gap: 8,
              overflowX: 'auto',
              paddingBottom: 8,
              marginBottom: 28,
              scrollbarWidth: 'none',
            }}
          >
            {CATEGORIES.map(({ label, icon: Icon }) => (
              <button
                key={label}
                onClick={() => setActiveCategory(label)}
                className={`category-chip ${activeCategory === label ? 'active' : 'inactive'}`}
                style={{ display: 'flex', alignItems: 'center', gap: 6 }}
              >
                <Icon size={14} />
                {label}
              </button>
            ))}
          </div>

          {/* Job Grid */}
          {filteredJobs.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '60px 20px',
                background: 'white',
                borderRadius: 16,
                border: '1px solid #e2e8f0',
              }}
            >
              <Search size={40} color="#cbd5e1" style={{ margin: '0 auto 16px' }} />
              <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, color: '#475569', marginBottom: 8 }}>
                No jobs found
              </h3>
              <p style={{ color: '#94a3b8', fontSize: 14 }}>Try a different category or search term</p>
              <button
                className="btn-primary"
                style={{ marginTop: 20, padding: '10px 24px', fontSize: 14 }}
                onClick={() => { setActiveCategory('All Jobs'); setSearchQuery('') }}
              >
                View All Jobs
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── WORKER REGISTRATION ── */}
      <section id="register" style={{ padding: '80px 16px', background: 'white' }}>
        <div className="max-w-2xl mx-auto">
          <div className="text-center" style={{ marginBottom: 40 }}>
            <p
              className="gradient-text"
              style={{ fontWeight: 700, fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}
            >
              Join Our Platform
            </p>
            <h2
              style={{ fontFamily: 'Sora, sans-serif', fontSize: 'clamp(1.6rem, 4vw, 2.4rem)', fontWeight: 800, color: '#0f172a', marginBottom: 12 }}
            >
              Register as a Worker
            </h2>
            <p style={{ color: '#64748b', fontSize: 15, maxWidth: 420, margin: '0 auto' }}>
              Join 47,000+ freelancers earning on MicroJob Hub. Free to register — start getting hired today.
            </p>
          </div>

          {submitted ? (
            <div
              style={{
                background: 'linear-gradient(135deg, #f0fdf4, #ecfeff)',
                border: '1.5px solid #86efac',
                borderRadius: 20,
                padding: '48px 32px',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #16a34a, #0891b2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                }}
              >
                <CheckCircle size={32} color="white" />
              </div>
              <h3
                style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: 22, color: '#0f172a', marginBottom: 10 }}
              >
                Registration Successful!
              </h3>
              <p style={{ color: '#475569', fontSize: 15, lineHeight: 1.6 }}>
                Welcome to MicroJob Hub! Our team will review your profile within 24 hours.
                You'll receive a confirmation on your phone and email.
              </p>
              <button
                className="btn-primary"
                style={{ marginTop: 24, padding: '12px 28px', fontSize: 15 }}
                onClick={() => setSubmitted(false)}
              >
                Register Another Account
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              style={{
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: 20,
                padding: '36px 32px',
              }}
            >
              <input type="hidden" name="form-name" value="worker-registration" />
              {/* Honeypot */}
              <input type="text" name="bot-field" style={{ display: 'none' }} aria-hidden />

              <div className="grid md:grid-cols-2 gap-5">
                <FormField label="Full Name" required>
                  <div style={{ position: 'relative' }}>
                    <User size={16} color="#94a3b8" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                    <input
                      className="form-input"
                      style={{ paddingLeft: 40 }}
                      type="text"
                      name="name"
                      placeholder="আপনার পুরো নাম"
                      value={formState.name}
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                </FormField>

                <FormField label="Mobile Number" required>
                  <div style={{ position: 'relative' }}>
                    <Phone size={16} color="#94a3b8" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                    <input
                      className="form-input"
                      style={{ paddingLeft: 40 }}
                      type="tel"
                      name="phone"
                      placeholder="01X-XXXXXXXX"
                      value={formState.phone}
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                </FormField>

                <FormField label="Email Address" required>
                  <div style={{ position: 'relative' }}>
                    <Mail size={16} color="#94a3b8" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                    <input
                      className="form-input"
                      style={{ paddingLeft: 40 }}
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      value={formState.email}
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                </FormField>

                <FormField label="Division / District" required>
                  <select
                    className="form-input"
                    name="division"
                    value={formState.division}
                    onChange={handleFormChange}
                    required
                    style={{ appearance: 'none', backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center' }}
                  >
                    <option value="">Select your division</option>
                    <option>Dhaka</option>
                    <option>Chittagong</option>
                    <option>Sylhet</option>
                    <option>Rajshahi</option>
                    <option>Khulna</option>
                    <option>Barisal</option>
                    <option>Rangpur</option>
                    <option>Mymensingh</option>
                  </select>
                </FormField>

                <FormField label="Primary Skill" required>
                  <select
                    className="form-input"
                    name="skill"
                    value={formState.skill}
                    onChange={handleFormChange}
                    required
                    style={{ appearance: 'none', backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center' }}
                  >
                    <option value="">Select your main skill</option>
                    <option>Web Development</option>
                    <option>Graphic Design</option>
                    <option>Data Entry</option>
                    <option>Digital Marketing</option>
                    <option>Content Writing</option>
                    <option>Video Editing</option>
                    <option>Translation</option>
                    <option>SEO Optimization</option>
                    <option>Mobile App Development</option>
                    <option>Other</option>
                  </select>
                </FormField>

                <FormField label="Years of Experience" required>
                  <select
                    className="form-input"
                    name="experience"
                    value={formState.experience}
                    onChange={handleFormChange}
                    required
                    style={{ appearance: 'none', backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center' }}
                  >
                    <option value="">Select experience level</option>
                    <option>Less than 1 year</option>
                    <option>1–2 years</option>
                    <option>3–5 years</option>
                    <option>5–10 years</option>
                    <option>10+ years</option>
                  </select>
                </FormField>
              </div>

              <div style={{ marginTop: 20 }}>
                <FormField label="Brief Bio / Description" required>
                  <textarea
                    className="form-input"
                    name="bio"
                    placeholder="Tell clients about yourself, your skills, and past work..."
                    value={formState.bio}
                    onChange={handleFormChange}
                    required
                    rows={4}
                    style={{ resize: 'vertical', minHeight: 96 }}
                  />
                </FormField>
              </div>

              <div style={{ marginTop: 16 }}>
                <FormField label="Portfolio / LinkedIn URL (Optional)">
                  <input
                    className="form-input"
                    type="url"
                    name="portfolio"
                    placeholder="https://your-portfolio.com"
                    value={formState.portfolio}
                    onChange={handleFormChange}
                  />
                </FormField>
              </div>

              {formError && (
                <div
                  style={{
                    marginTop: 16,
                    padding: '12px 16px',
                    background: '#fef2f2',
                    border: '1px solid #fca5a5',
                    borderRadius: 10,
                    color: '#dc2626',
                    fontSize: 14,
                  }}
                >
                  {formError}
                </div>
              )}

              <button
                type="submit"
                className="btn-primary"
                disabled={submitting}
                style={{
                  width: '100%',
                  marginTop: 24,
                  padding: '14px',
                  fontSize: 16,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  opacity: submitting ? 0.7 : 1,
                }}
              >
                {submitting ? (
                  <>
                    <div style={{ width: 18, height: 18, border: '2px solid white', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                    Submitting...
                  </>
                ) : (
                  <>
                    Create My Worker Profile <ArrowRight size={18} />
                  </>
                )}
              </button>

              <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: 12, marginTop: 16, lineHeight: 1.6 }}>
                By registering, you agree to our Terms of Service and Privacy Policy.
                Registration is completely free.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        style={{
          background: '#0f172a',
          padding: '48px 16px 32px',
        }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 8,
                    background: 'linear-gradient(135deg, #1d4ed8, #0891b2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Briefcase size={16} color="white" />
                </div>
                <span style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, color: 'white', fontSize: 18 }}>
                  MicroJob<span style={{ color: '#22d3ee' }}>Hub</span>
                </span>
              </div>
              <p style={{ color: '#64748b', fontSize: 14, lineHeight: 1.7, maxWidth: 260 }}>
                Bangladesh's trusted marketplace for freelancers and businesses.
                Connecting talent with opportunity since 2024.
              </p>
            </div>

            <div>
              <h4 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, color: '#e2e8f0', fontSize: 14, marginBottom: 16, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                For Workers
              </h4>
              {['Browse Jobs', 'Register as Worker', 'Worker Dashboard', 'Payment Methods'].map((item) => (
                <div key={item} style={{ marginBottom: 10 }}>
                  <a href="#" style={{ color: '#64748b', fontSize: 14, textDecoration: 'none' }}>{item}</a>
                </div>
              ))}
            </div>

            <div>
              <h4 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, color: '#e2e8f0', fontSize: 14, marginBottom: 16, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                For Clients
              </h4>
              {['Post a Job', 'Find Freelancers', 'How It Works', 'Support'].map((item) => (
                <div key={item} style={{ marginBottom: 10 }}>
                  <a href="#" style={{ color: '#64748b', fontSize: 14, textDecoration: 'none' }}>{item}</a>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              borderTop: '1px solid #1e293b',
              paddingTop: 24,
              display: 'flex',
              flexWrap: 'wrap',
              gap: 12,
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <p style={{ color: '#475569', fontSize: 13 }}>
              &copy; 2026 MicroJob Hub. All rights reserved. Made with care in Bangladesh.
            </p>
            <div style={{ display: 'flex', gap: 20 }}>
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
                <a key={item} href="#" style={{ color: '#475569', fontSize: 13, textDecoration: 'none' }}>
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        select option { font-family: 'Nunito', sans-serif; }
        ::-webkit-scrollbar { height: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 2px; }
      `}</style>
    </div>
  )
}

function JobCard({ job }: { job: (typeof JOBS)[0] }) {
  const colors = COLOR_MAP[job.color]
  return (
    <div className="job-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <span className={`badge ${colors.badge}`}>
          <span style={{ width: 6, height: 6, borderRadius: '50%' }} className={colors.dot} />
          {job.category}
        </span>
        <span className={`badge ${LEVEL_MAP[job.level]}`}>{job.level}</span>
      </div>

      <h3
        style={{
          fontFamily: 'Sora, sans-serif',
          fontWeight: 700,
          fontSize: 15,
          color: '#0f172a',
          lineHeight: 1.4,
          marginBottom: 10,
        }}
      >
        {job.title}
      </h3>

      <p style={{ color: '#64748b', fontSize: 13, lineHeight: 1.6, marginBottom: 14 }}>
        {job.description}
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
        {job.skills.map((skill) => (
          <span
            key={skill}
            style={{
              background: '#f1f5f9',
              color: '#475569',
              fontSize: 11,
              fontWeight: 600,
              fontFamily: 'Sora, sans-serif',
              padding: '3px 10px',
              borderRadius: 12,
            }}
          >
            {skill}
          </span>
        ))}
      </div>

      <div
        style={{
          borderTop: '1px solid #f1f5f9',
          paddingTop: 14,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 8,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: 'Sora, sans-serif',
              fontWeight: 800,
              fontSize: 18,
              color: '#1d4ed8',
            }}
          >
            {job.budget}
          </div>
          <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 2 }}>Fixed Budget</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-end' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#64748b', fontSize: 12 }}>
            <Clock size={12} />
            {job.duration}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#64748b', fontSize: 12 }}>
            <MapPin size={12} />
            {job.location}
          </div>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 14,
        }}
      >
        <span style={{ fontSize: 12, color: '#94a3b8' }}>
          {job.proposals} proposals · {job.posted}
        </span>
        <button
          className="btn-primary"
          style={{ padding: '7px 16px', fontSize: 13, display: 'flex', alignItems: 'center', gap: 4 }}
        >
          Apply Now <ArrowRight size={13} />
        </button>
      </div>
    </div>
  )
}

function FormField({
  label,
  required,
  children,
}: {
  label: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div>
      <label
        style={{
          display: 'block',
          fontFamily: 'Sora, sans-serif',
          fontWeight: 600,
          fontSize: 13,
          color: '#374151',
          marginBottom: 6,
        }}
      >
        {label}
        {required && <span style={{ color: '#ef4444', marginLeft: 3 }}>*</span>}
      </label>
      {children}
    </div>
  )
}
