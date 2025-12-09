"use client";
import { useState } from "react";
import Header from "@/components/Header";
import { ArrowRight, Star, GraduationCap, Users, BookOpen, Award, CheckCircle, Calendar, Clock, Building2, Briefcase, RefreshCw, FileText, Mail, Phone, Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen font-sans">
      <Header />

      {/* Hero Section */}
      <section className="relative px-6 py-12 md:py-20 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 space-y-6">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-900 px-4 py-1.5 rounded-full text-sm font-semibold">
            <span className="bg-white px-2 py-0.5 rounded text-xs shadow-sm">New!</span>
            <span>Transform Your Career Path</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight text-slate-900">
            Empowering Futures Through <span className="text-blue-900">Skill & Knowledge</span>
          </h1>

          <p className="text-lg text-slate-600 max-w-xl">
            Transform your life with practical, career-focused education designed for today's competitive job market.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button className="bg-blue-900 text-white px-8 py-3.5 rounded-full font-medium shadow-lg shadow-blue-900/20 hover:bg-blue-800 transition-colors flex items-center gap-2">
              Explore Courses
              <ArrowRight className="w-4 h-4" />
            </button>
            <button className="bg-white text-slate-700 border border-slate-200 px-8 py-3.5 rounded-full font-medium hover:bg-slate-50 transition-colors">
              Contact Us
            </button>
          </div>

          <div className="flex items-center gap-8 pt-8">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden relative">
                    <Image
                      src={`https://images.unsplash.com/photo-${1500000000000 + i}?w=100&h=100&auto=format&fit=crop&q=60`}
                      alt="Student"
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-slate-900">2,000+</span>
                <span className="text-xs text-slate-500">Successful Graduates</span>
              </div>
            </div>

            <div className="w-px h-10 bg-slate-200 hidden md:block"></div>

            <div className="flex flex-col">
              <div className="flex items-center gap-1 text-yellow-500">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <span className="text-slate-900 font-bold ml-1">4.8/5</span>
              </div>
              <span className="text-xs text-slate-500">Student Rating</span>
            </div>
          </div>
        </div>

        <div className="flex-1 relative">
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl shadow-blue-900/10">
            <Image
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2671&auto=format&fit=crop"
              alt="Students Collaborative Learning"
              width={600}
              height={400}
              className="w-full h-auto object-cover"
            />

            {/* Floating Cards Mockup */}
            <div className="absolute top-8 left-8 bg-white/90 backdrop-blur p-3 rounded-lg shadow-lg hidden md:block max-w-[12rem]">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-red-400"></div>
                <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                <div className="w-2 h-2 rounded-full bg-green-400"></div>
              </div>
              <div className="space-y-2">
                <div className="h-2 bg-slate-200 rounded w-full"></div>
                <div className="h-2 bg-slate-200 rounded w-2/3"></div>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-50 rounded-full blur-3xl -z-10"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-cyan-50 rounded-full blur-3xl -z-10"></div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative order-2 md:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2670&auto=format&fit=crop"
                alt="Classroom"
                width={600}
                height={400}
                className="w-full object-cover"
              />
              {/* Floating badge */}
              <div className="absolute top-6 right-6 bg-white p-3 rounded-lg shadow-lg flex items-center gap-3">
                <div className="bg-yellow-100 p-2 rounded">
                  <Star className="w-5 h-5 text-yellow-600 fill-current" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-sm">5 Stars</p>
                  <p className="text-xs text-slate-500">Student Reviews</p>
                </div>
              </div>
              {/* Placement Rate Overlay */}
              <div className="absolute bottom-6 left-6 right-6 bg-white p-4 rounded-xl shadow-lg border border-slate-100">
                <p className="text-sm font-semibold text-slate-700 mb-2">Placement Rate</p>
                <div className="w-full bg-slate-100 rounded-full h-2 mb-1">
                  <div className="bg-blue-900 h-2 rounded-full" style={{ width: '95%' }}></div>
                </div>
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Success Rate</span>
                  <span className="font-bold text-blue-900">95%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="inline-block bg-blue-100 text-blue-900 text-xs font-bold px-3 py-1 rounded-full mb-4">
              ABOUT AURISYS ACADEMY
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Transforming Lives Through Education
            </h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              At Aurisys Academy, we are dedicated to transforming lives through practical, career-focused education. Our short-term diploma courses and skill enhancement training programs are designed to meet the evolving needs of today's competitive job market.
            </p>
            <p className="text-slate-600 mb-8 leading-relaxed">
              We believe in providing quality education that is accessible, practical, and aligned with industry requirements. Our experienced faculty ensure that our students are well-prepared.
            </p>

            <div className="flex gap-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full border-4 border-blue-100 flex items-center justify-center text-blue-900 font-bold text-sm">
                  95%
                </div>
                <div>
                  <p className="font-bold text-slate-900">Placement Rate</p>
                  <p className="text-xs text-slate-500">Success Stories</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full border-4 border-green-100 flex items-center justify-center text-green-600 font-bold text-sm">
                  10+
                </div>
                <div>
                  <p className="font-bold text-slate-900">Years of Excellence</p>
                  <p className="text-xs text-slate-500">Industry Experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="inline-block bg-blue-100 text-blue-900 text-xs font-bold px-3 py-1 rounded-full mb-4">
              WHY CHOOSE US
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Why Students Choose Aurisys Academy
            </h2>
          </div>
          <div className="max-w-sm border-l-4 border-blue-900 pl-6">
            <p className="text-slate-600 text-sm">
              At Aurisys Academy, we're committed to providing quality education that prepares you for real-world challenges.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <BookOpen className="w-6 h-6 text-white" />,
              title: "Industry-Relevant Curriculum",
              text: "Our courses are designed in collaboration with industry experts to ensure you learn skills that are in demand.",
              color: "bg-blue-900"
            },
            {
              icon: <Users className="w-6 h-6 text-white" />,
              title: "Experienced Faculty",
              text: "Learn from seasoned professionals with years of industry experience who bring real-world insights.",
              color: "bg-teal-600"
            },
            {
              icon: <Award className="w-6 h-6 text-white" />,
              title: "Placement Support",
              text: "Our dedicated placement cell works tirelessly to connect students with potential employers.",
              color: "bg-cyan-600"
            }
          ].map((card, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-lg hover:shadow-xl transition-shadow group">
              <div className={`${card.color} w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                {card.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{card.title}</h3>
              <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                {card.text}
              </p>
              <div className="flex items-center text-blue-900 text-sm font-bold cursor-pointer hover:gap-2 transition-all gap-1">
                READ MORE <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </section>



      {/* Courses Section */}
      <CoursesSection />

      {/* Upcoming Batches Section */}
      <UpcomingBatchesSection />

      {/* Extended Features Grid */}
      <FeaturesGridSection />

      {/* Top Subjects Section */}
      <TopSubjectsSection />

      {/* Footer */}
      <Footer />

      {/* Floating Chat Button Mockup */}
      <div className="fixed bottom-8 right-8 z-50">
        <button className="bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors">
          <div className="w-6 h-6 flex items-center justify-center">
            <svg fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6"><path d="M12 2C6.477 2 2 6.477 2 12c0 1.821.487 3.53 1.338 5.025L2.005 21.01l4.135-1.275A9.965 9.965 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 2a8 8 0 018 8c0 4.411-3.589 8-8 8-1.571 0-3.037-.432-4.298-1.176l-.316-.187-2.378.733.755-2.285-.196-.32A7.957 7.957 0 014 12c0-4.411 3.589-8 8-8z" /></svg>
          </div>
        </button>
      </div>

    </div >
  );
}

function CoursesSection() {
  const [activeTab, setActiveTab] = useState("All Courses");
  const tabs = ["All Courses", "Healthcare", "Business", "Skills"];

  const courses = [
    {
      category: "Healthcare",
      image: "https://images.unsplash.com/photo-1549488347-19ad09f3c97e?q=80&w=400&auto=format&fit=crop",
      title: "Diploma in Hospital Administration",
      students: "24 Students",
      date: "June 15, 2023",
      desc: "Gain comprehensive knowledge of healthcare operations."
    },
    {
      category: "Business",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop",
      title: "Diploma in Office Administration",
      students: "32 Students",
      date: "July 1, 2023",
      desc: "Master the skills required for efficient office management."
    },
    {
      category: "Skills",
      image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=400&auto=format&fit=crop",
      title: "Skill Enhancement Programs",
      students: "48 Students",
      date: "June 10, 2023",
      desc: "Our short-term skill enhancement programs are curated."
    }
  ];

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto bg-white">
      <div className="text-center mb-12">
        <div className="inline-block bg-blue-100 text-blue-900 text-xs font-bold px-3 py-1 rounded-full mb-4">
          OUR COURSES
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          Explore Our Range of Diploma Courses
        </h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Explore our range of diploma courses and skill enhancement programs designed to prepare you for a successful career.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeTab === tab
              ? "bg-blue-900 text-white shadow-lg shadow-blue-900/20"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {courses.map((course, idx) => (
          <div key={idx} className="group cursor-pointer">
            <div className="relative h-56 rounded-2xl overflow-hidden mb-6">
              <Image
                src={course.image}
                alt={course.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
            </div>
            <div>
              <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
                <div className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" />
                  {course.students}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {course.date}
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-900 transition-colors">
                {course.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                {course.desc}
              </p>
              <div className="h-0.5 w-12 bg-blue-100 group-hover:bg-blue-900 transition-colors"></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function UpcomingBatchesSection() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto bg-slate-50">
      <div className="flex justify-between items-end mb-12">
        <div>
          <div className="inline-block bg-blue-100 text-blue-900 text-xs font-bold px-3 py-1 rounded-full mb-4">
            FEATURED COURSES
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Explore Our Most Popular Programs
          </h2>
          <p className="text-slate-600">
            Explore our most popular courses designed to help you advance in your career.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-bold text-slate-900">Upcoming Batches</h3>
        <div className="flex gap-2">
          <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-white hover:shadow transition-all">
            <ArrowRight className="w-5 h-5 rotate-180" />
          </button>
          <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-white hover:shadow transition-all">
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {[
          {
            tag: "Healthcare",
            title: "Diploma in Hospital Administration",
            desc: "Gain comprehensive knowledge of healthcare operations, medical terminology, hospital protocols, and...",
            startDate: "June 16, 2025",
            duration: "6 months",
            time: "10:30 AM to 3:30 PM",
            students: "30",
            cert: "Human Resource"
          },
          {
            tag: "Business",
            title: "Diploma in Office Administration",
            desc: "Master the skills required for efficient office management including communication, organizational behavior...",
            startDate: "July 1, 2023",
            duration: "6 months",
            time: "10:30 AM to 3:30 PM",
            students: "32",
            cert: "Human Resource"
          },
          {
            tag: "Skills",
            title: "Soft Skills & Personality Development",
            desc: "Enhance your communication, leadership, and interpersonal skills to excel in any professional environment.",
            startDate: "June 10, 2023",
            duration: "3 months",
            time: "10:30 AM to 3:30 PM",
            students: "48",
            cert: "Human Resource"
          }
        ].map((batch, idx) => (
          <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all">
            <span className="inline-block bg-blue-100 text-blue-900 text-xs font-bold px-3 py-1 rounded-full mb-6">
              {batch.tag}
            </span>
            <h4 className="text-xl font-bold text-slate-900 mb-4 min-h-[3.5rem]">{batch.title}</h4>
            <p className="text-slate-600 text-sm mb-6 line-clamp-3">
              {batch.desc}
            </p>
            <div className="space-y-3 pt-6 border-t border-slate-100">
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Calendar className="w-4 h-4 text-blue-500" />
                <span>Start Date: {batch.startDate}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Clock className="w-4 h-4 text-blue-500" />
                <span>Duration: {batch.duration}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Clock className="w-4 h-4 text-blue-500" />
                <span>Class Time: {batch.time}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Users className="w-4 h-4 text-blue-500" />
                <span>Students: {batch.students}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Award className="w-4 h-4 text-blue-500" />
                <span>Certification: {batch.cert}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function FeaturesGridSection() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
        <div className="max-w-2xl">
          <div className="inline-block bg-blue-100 text-blue-900 text-xs font-bold px-3 py-1 rounded-full mb-4">
            WHY CHOOSE US
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Why Students Choose Aurisys Academy
          </h2>
        </div>
        <div className="max-w-sm border-l-4 border-blue-900 pl-6">
          <p className="text-slate-600 text-sm">
            We're committed to providing an exceptional learning experience that prepares you for success in your career.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {[
          { title: "Industry-Relevant Curriculum", icon: <FileText className="w-6 h-6" />, desc: "Tailored to meet real-world industry standards and current market demands." },
          { title: "Experienced Faculty", icon: <Users className="w-6 h-6" />, desc: "Learn from seasoned professionals and domain experts with years of industry experience." },
          { title: "Flexible Timings", icon: <RefreshCw className="w-6 h-6" />, desc: "Weekend and evening batches available to accommodate working professionals." },
          { title: "Recognized Certification", icon: <Award className="w-6 h-6" />, desc: "Receive industry-recognized certification upon successful completion." },
          { title: "Placement Support", icon: <Briefcase className="w-6 h-6" />, desc: "Comprehensive guidance on resume building, interview preparation, and job placement." },
          { title: "State-of-the-Art Labs", icon: <Building2 className="w-6 h-6" />, desc: "Access to modern computer labs and practical training facilities." }
        ].map((item, idx) => (
          <div key={idx} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-slate-100 flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-blue-50 text-blue-900 rounded-lg flex items-center justify-center">
              {item.icon}
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function TopSubjectsSection() {
  const subjects = [
    "Medical Records Management",
    "Hospital Operations",
    "Healthcare Laws & Ethics",
    "Patient Relationship Management",
    "Business Communication",
    "Office Procedures",
    "Time & Task Management",
    "MS Office & Data Entry",
    "Soft Skills Development",
    "Spoken English",
    "Interview Skills",
    "Computer Basics",
    "Digital Literacy",
    "Customer Service",
    "Telecalling Training"
  ];

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto bg-white">
      <div className="text-center mb-12">
        <div className="inline-block bg-blue-100 text-blue-900 text-xs font-bold px-3 py-1 rounded-full mb-4">
          CURRICULUM
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          Top Subjects
        </h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Explore the wide range of subjects and modules taught at Aurisys Academy.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        {subjects.map((subject, idx) => (
          <div
            key={idx}
            className="bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 px-6 py-3 rounded-full text-sm font-medium text-slate-700 hover:text-blue-900 transition-all cursor-pointer"
          >
            {subject}
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Logo and Description */}
          <div className="md:col-span-1">
            <div className="flex flex-col items-start mb-4">
              <div className="border-2 border-blue-900 p-1 rounded mb-2">
                <GraduationCap className="w-6 h-6 text-blue-900" />
              </div>
              <span className="font-bold text-blue-900 text-xs tracking-widest">AURISYS</span>
              <span className="text-[8px] text-gray-500 tracking-[0.2em] uppercase">ACADEMY</span>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              Empowering futures through skill & knowledge. Transform your life with practical, career-focused education designed for today's competitive job market.
            </p>
          </div>

          {/* Pages */}
          <div>
            <h3 className="font-bold text-slate-900 mb-4">Pages</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-600 hover:text-blue-900 text-sm transition-colors">Home</a></li>
              <li><a href="#about" className="text-slate-600 hover:text-blue-900 text-sm transition-colors">About Us</a></li>
              <li><a href="#courses" className="text-slate-600 hover:text-blue-900 text-sm transition-colors">Courses</a></li>
              <li><a href="#contact" className="text-slate-600 hover:text-blue-900 text-sm transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-slate-600 hover:text-blue-900 text-sm transition-colors">Blog</a></li>
            </ul>
          </div>

          {/* Our Courses */}
          <div>
            <h3 className="font-bold text-slate-900 mb-4">Our Courses</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-600 hover:text-blue-900 text-sm transition-colors">Hospital Administration</a></li>
              <li><a href="#" className="text-slate-600 hover:text-blue-900 text-sm transition-colors">Office Administration</a></li>
              <li><a href="#" className="text-slate-600 hover:text-blue-900 text-sm transition-colors">Soft Skills Development</a></li>
              <li><a href="#" className="text-slate-600 hover:text-blue-900 text-sm transition-colors">Spoken English</a></li>
              <li><a href="#" className="text-slate-600 hover:text-blue-900 text-sm transition-colors">Computer Basics</a></li>
            </ul>
          </div>

          {/* Address */}
          <div>
            <div className="inline-block bg-blue-100 text-blue-900 text-xs font-bold px-3 py-1 rounded-full mb-4">
              ADDRESS
            </div>
            <h3 className="font-bold text-slate-900 mb-4 text-lg">
              Ready To Get Started?
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              Transform your career with our industry-relevant courses and expert guidance.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Mail className="w-4 h-4 text-blue-900" />
                <a href="mailto:aurisysacademy@gmail.com" className="hover:text-blue-900 transition-colors">
                  aurisysacademy@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Phone className="w-4 h-4 text-blue-900" />
                <div className="flex flex-col">
                  <a href="tel:+919562900093" className="hover:text-blue-900 transition-colors">+91 9562900093</a>
                  <a href="tel:+919562900094" className="hover:text-blue-900 transition-colors">+91 9562900094</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © 2025 Aurisys Academy. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-slate-400 hover:text-blue-900 transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="text-slate-400 hover:text-blue-900 transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="text-slate-400 hover:text-blue-900 transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="text-slate-400 hover:text-blue-900 transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="text-slate-400 hover:text-blue-900 transition-colors">
              <Youtube className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
