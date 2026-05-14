'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowRight, FileText, CheckCircle2, Lock, BarChart3, Zap, Shield, BookOpen } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-purple-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">Z</span>
            </div>
            <span className="text-xl font-bold text-gray-900">Zeavar</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-gray-600 hover:text-gray-900 transition">Features</Link>
            <Link href="#capabilities" className="text-gray-600 hover:text-gray-900 transition">Capabilities</Link>
            <Link href="#trust" className="text-gray-600 hover:text-gray-900 transition">Security</Link>
          </div>
          <Button className="bg-purple-600 hover:bg-purple-700 text-white">Book Demo</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="space-y-6 text-center">
          <div className="inline-block px-4 py-2 bg-purple-50 border border-purple-200 rounded-full text-sm font-medium text-purple-700">
            Modern GxP-Aware Training Platform
          </div>
          
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 tracking-tight">
            Controlled SOP training with AI assessments and audit-ready records.
          </h1>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            API-first Learning Management System built for teams in regulated industries who need document control, defensible records, and transparent compliance workflows—not legacy LMS software.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white text-lg h-12 px-8 rounded-lg">
              Request Access
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-gray-300 text-gray-900 text-lg h-12 px-8 rounded-lg hover:bg-gray-50">
              View API Docs
            </Button>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="mt-20 bg-gradient-to-b from-purple-50 to-white rounded-2xl border border-gray-200 p-8 sm:p-12">
          <div className="grid grid-cols-4 gap-4 opacity-60">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-gradient-to-br from-purple-100 to-purple-50 rounded-lg h-32 flex items-center justify-center border border-purple-200">
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">{i}</div>
                  <div className="text-xs text-gray-600">Step {i}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">The Challenge</h2>
            <p className="text-lg text-gray-600">Legacy tools and manual processes slow you down</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-8 border border-gray-200">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <FileText className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Uncontrolled Documents</h3>
              <p className="text-gray-600">Legacy LMS systems struggle with version control and change management for critical SOPs.</p>
            </div>

            <div className="bg-white rounded-lg p-8 border border-gray-200">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Manual Assessment</h3>
              <p className="text-gray-600">Creating training assessments is time-consuming and error-prone without modern automation.</p>
            </div>

            <div className="bg-white rounded-lg p-8 border border-gray-200">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Weak Audit Trail</h3>
              <p className="text-gray-600">Spreadsheets and shared drives provide insufficient evidence for regulatory compliance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="features" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
          <p className="text-lg text-gray-600">A clear, defensible workflow from training to compliance record</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { num: 1, title: "Publish Controlled SOPs", desc: "Upload and version your Standard Operating Procedures with role-based access control." },
            { num: 2, title: "Generate AI Assessments", desc: "Automatically create quizzes from your SOPs or import custom assessments." },
            { num: 3, title: "Assign & Track", desc: "Distribute training to employees with audit-logged assignments and progress tracking." },
            { num: 4, title: "Complete & Sign", desc: "Learners complete training and electronically sign for tamper-evident records." }
          ].map((step) => (
            <div key={step.num} className="relative">
              <div className="bg-white border border-gray-200 rounded-lg p-8 h-full">
                <div className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-lg mb-4">
                  {step.num}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
              </div>
              {step.num < 4 && (
                <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 items-center justify-center bg-white border-2 border-purple-600">
                  <ArrowRight className="w-4 h-4 text-purple-600" />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Key Capabilities */}
      <section id="capabilities" className="bg-purple-50 py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Key Capabilities</h2>
            <p className="text-lg text-gray-600">Everything you need for audit-ready training management</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Lock, title: "Multi-Tenant & Roles", desc: "Tenant isolation, admin/trainer/employee/auditor roles" },
              { icon: FileText, title: "SOP Library", desc: "Secure document versioning and access control" },
              { icon: Zap, title: "AI Quiz Generator", desc: "Auto-generate assessments from PDF documents" },
              { icon: CheckCircle2, title: "Assignments & Lockout", desc: "Enforce completion with trainer unlock via re-auth" },
              { icon: Shield, title: "Certificates", desc: "Digital certificates with electronic signatures" },
              { icon: BarChart3, title: "Training Visibility", desc: "Company-wide and per-learner analytics" },
              { icon: Lock, title: "Audit Trail & Verify", desc: "Tamper-evident e-signature ledger with integrity check" },
              { icon: Zap, title: "CSV Export", desc: "Compliance-ready training records export" }
            ].map((cap, idx) => {
              const Icon = cap.icon
              return (
                <div key={idx} className="bg-white rounded-lg p-6 border border-gray-200 hover:border-purple-200 hover:shadow-md transition">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-purple-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{cap.title}</h3>
                  <p className="text-sm text-gray-600">{cap.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Zeavar</h2>
          <p className="text-lg text-gray-600">Purpose-built for regulated training, not a legacy LMS clone</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-gray-900">API-First Architecture</h3>
            <p className="text-gray-600 leading-relaxed">
              Integrate seamlessly with your existing systems. Fast deployment, no legacy baggage.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-gray-900">Audit-Ready by Design</h3>
            <p className="text-gray-600 leading-relaxed">
              Built for ALCOA++-style traceability. Electronic signatures with verify endpoints for QA demos.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-gray-900">Honest Roadmap</h3>
            <p className="text-gray-600 leading-relaxed">
              MVP today: eLearning + compliance. Enterprise features next—we don&apos;t promise what we haven&apos;t shipped.
            </p>
          </div>
        </div>
      </section>

      {/* Trust & Security */}
      <section id="trust" className="bg-gray-50 py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Security & Compliance</h2>
            <p className="text-lg text-gray-600 mb-8">Enterprise-grade infrastructure for regulated environments</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg p-8 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Data Protection</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">JWT authentication with secure token handling</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">Rate limiting and request throttling</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">Tenant isolation and data segregation</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-8 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Integrity & Auditability</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">Cryptographic signing for e-signature records</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">Complete audit logs with tamper detection</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">Signature verification endpoints for validation</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="bg-white rounded-lg border border-gray-200 p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Transparent Roadmap</h2>
          <div className="space-y-4 text-gray-600">
            <p className="text-lg">
              <span className="font-semibold text-gray-900">Today:</span> eLearning path, SOP document management, AI-powered quiz generation, electronic signatures with audit trails, compliance reporting, and CSV exports.
            </p>
            <p className="text-lg">
              <span className="font-semibold text-gray-900">Next:</span> Controlled release hardening, assignment snapshots, advanced approval workflows.
            </p>
            <p className="text-lg">
              <span className="font-semibold text-gray-900">Later:</span> Classroom modalities, induction programs, training planners—aligned to enterprise LMS scope.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="bg-gradient-to-r from-purple-600 to-purple-700 py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Ready to modernize your training?</h2>
          <p className="text-lg text-purple-100 mb-8">Join teams in regulated industries who trust Zeavar for audit-ready compliance training.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white hover:bg-gray-100 text-purple-600 text-lg h-12 px-8 rounded-lg font-semibold">
              Book a Demo
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-purple-600 text-lg h-12 px-8 rounded-lg">
              View Docs
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-gradient-to-br from-purple-400 to-purple-500 rounded flex items-center justify-center">
                  <span className="text-white font-bold text-xs">Z</span>
                </div>
                <span className="text-white font-semibold">Zeavar</span>
              </div>
              <p className="text-sm">GxP-aware training platform for regulated environments.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="hover:text-white transition">Features</Link></li>
                <li><Link href="#" className="hover:text-white transition">Pricing</Link></li>
                <li><Link href="#" className="hover:text-white transition">API Docs</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="hover:text-white transition">About</Link></li>
                <li><Link href="#" className="hover:text-white transition">Blog</Link></li>
                <li><Link href="#" className="hover:text-white transition">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="hover:text-white transition">Privacy</Link></li>
                <li><Link href="#" className="hover:text-white transition">Terms</Link></li>
                <li><Link href="#" className="hover:text-white transition">Security</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8">
            <p className="text-sm text-center">
              <span className="block mb-2">Zeavar is not medical advice. Customers are responsible for validation and regulatory compliance.</span>
              <span>© 2024 Zeavar. All rights reserved.</span>
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}
