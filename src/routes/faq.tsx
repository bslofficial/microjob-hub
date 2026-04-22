import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { ChevronDown, Briefcase } from 'lucide-react'
import { Link } from '@tanstack/react-router'

export const Route = createFileRoute('/faq')({
  component: FAQ,
})

const faqs = [
  {
    question: 'What is MicroJob Hub?',
    answer:
      'MicroJob Hub is Bangladesh\'s dedicated freelance marketplace connecting skilled workers with clients who need short-term or project-based work done. From web development to data entry, you can find or offer services quickly and securely.',
  },
  {
    question: 'Is it free to register as a worker?',
    answer:
      'Yes, registration as a freelancer/worker is completely free. There are no upfront fees. MicroJob Hub only takes a small service commission once you successfully complete a job and receive payment.',
  },
  {
    question: 'What payment methods are supported?',
    answer:
      'We support bKash, Nagad, Rocket, and bank transfers for all transactions. Payments are held securely in escrow and released only when the client approves the completed work — protecting both workers and clients.',
  },
  {
    question: 'How do I get my first job on MicroJob Hub?',
    answer:
      'After registering, complete your profile with your skills, experience, and portfolio. Browse the job board, submit proposals that clearly describe your approach and pricing. Clients review all proposals and select based on fit, ratings, and price.',
  },
  {
    question: 'Are workers verified before being listed?',
    answer:
      'All new worker profiles go through a review process within 24 hours of registration. We verify contact information and may request portfolio samples for expert-level profiles. This ensures clients can trust the talent they hire.',
  },
  {
    question: 'What happens if a client doesn\'t pay?',
    answer:
      'All jobs on MicroJob Hub require payment to be deposited into escrow before work begins. This means the money is already secured — clients cannot simply refuse to pay. If a dispute arises, our resolution team mediates within 48 hours.',
  },
  {
    question: 'Can I offer services in both Bengali and English?',
    answer:
      'Absolutely. MicroJob Hub serves both local Bangladeshi clients (who may prefer Bengali communication) and international clients requiring English. Workers can specify their preferred languages in their profile.',
  },
  {
    question: 'How is MicroJob Hub different from international platforms?',
    answer:
      'MicroJob Hub is built specifically for the Bangladesh market. We support local payment gateways (bKash, Nagad), pricing is in Bangladeshi Taka, and our support team operates in both Bengali and English. There\'s no complex international wire transfer setup needed.',
  },
]

function FAQ() {
  return (
    <div className="min-h-screen" style={{ background: '#f0f9ff', paddingBottom: 80 }}>
      {/* Header */}
      <div
        style={{
          background: 'linear-gradient(135deg, #0f2460, #1d4ed8)',
          padding: '64px 16px 80px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(circle at 70% 30%, rgba(6,182,212,0.2) 0%, transparent 50%)',
            pointerEvents: 'none',
          }}
        />
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            color: '#bfdbfe',
            fontSize: 14,
            fontWeight: 600,
            textDecoration: 'none',
            marginBottom: 20,
            fontFamily: 'Sora, sans-serif',
          }}
        >
          <Briefcase size={16} />
          MicroJob Hub
        </Link>
        <h1
          style={{
            fontFamily: 'Sora, sans-serif',
            fontSize: 'clamp(1.8rem, 5vw, 3rem)',
            fontWeight: 800,
            color: 'white',
            marginBottom: 14,
          }}
        >
          Frequently Asked Questions
        </h1>
        <p style={{ color: '#bfdbfe', fontSize: 16, maxWidth: 480, margin: '0 auto' }}>
          Everything you need to know about working on MicroJob Hub.
          Can't find your answer? Our support team is here to help.
        </p>
      </div>

      <div className="max-w-3xl mx-auto px-4" style={{ marginTop: -32 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {faqs.map((faq, i) => (
            <Accordion key={i} question={faq.question} answer={faq.answer} />
          ))}
        </div>

        <div
          style={{
            marginTop: 48,
            background: 'linear-gradient(135deg, #1d4ed8, #0891b2)',
            borderRadius: 20,
            padding: '40px 32px',
            textAlign: 'center',
          }}
        >
          <h3
            style={{
              fontFamily: 'Sora, sans-serif',
              fontWeight: 800,
              color: 'white',
              fontSize: 22,
              marginBottom: 10,
            }}
          >
            Ready to get started?
          </h3>
          <p style={{ color: '#bfdbfe', fontSize: 15, marginBottom: 24 }}>
            Join thousands of workers and clients already on MicroJob Hub.
          </p>
          <Link
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: 'white',
              color: '#1d4ed8',
              padding: '12px 28px',
              borderRadius: 10,
              fontFamily: 'Sora, sans-serif',
              fontWeight: 700,
              fontSize: 15,
              textDecoration: 'none',
            }}
          >
            Browse Jobs & Register
          </Link>
        </div>
      </div>
    </div>
  )
}

function Accordion({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div
      style={{
        background: 'white',
        border: open ? '1.5px solid #93c5fd' : '1px solid #e2e8f0',
        borderRadius: 14,
        overflow: 'hidden',
        transition: 'border-color 0.2s',
        boxShadow: open ? '0 4px 20px rgba(29,78,216,0.08)' : 'none',
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '18px 22px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          gap: 16,
        }}
      >
        <span
          style={{
            fontFamily: 'Sora, sans-serif',
            fontWeight: 700,
            fontSize: 15,
            color: '#0f172a',
            lineHeight: 1.4,
          }}
        >
          {question}
        </span>
        <ChevronDown
          size={18}
          color={open ? '#1d4ed8' : '#94a3b8'}
          style={{
            flexShrink: 0,
            transition: 'transform 0.25s ease',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        />
      </button>
      {open && (
        <div
          style={{
            padding: '0 22px 20px',
            color: '#475569',
            fontSize: 14,
            lineHeight: 1.7,
          }}
        >
          {answer}
        </div>
      )}
    </div>
  )
}
