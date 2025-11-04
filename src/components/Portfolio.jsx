import React, { useState, useEffect } from "react";
import {
  Mail,
  Phone,
  MapPin,
  TrendingUp,
  Search,
  Link2,
  BarChart3,
  Code,
  Award,
  Briefcase,
  GraduationCap,
  ChevronRight,
  ExternalLink,
  Globe,
  Zap,
  Target,
  Users,
  FileText,
  LineChart,
  CheckCircle,
  Trophy,
  Star,
} from "lucide-react";

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setActiveSection(sectionId);
    }
  };

  const skills = [
    {
      name: "On-Page SEO",
      level: 95,
      icon: <Search className="w-5 h-5" />,
      desc: "Title tags, meta descriptions, header optimization, content optimization",
    },
    {
      name: "Off-Page SEO",
      level: 90,
      icon: <Link2 className="w-5 h-5" />,
      desc: "Link building, guest posting, brand mentions, social signals",
    },
    {
      name: "Technical SEO",
      level: 88,
      icon: <Code className="w-5 h-5" />,
      desc: "Site speed, crawlability, indexing, schema markup, redirects",
    },
    {
      name: "Content Strategy",
      level: 85,
      icon: <FileText className="w-5 h-5" />,
      desc: "Keyword research, content planning, user intent optimization",
    },
    {
      name: "Local SEO",
      level: 87,
      icon: <MapPin className="w-5 h-5" />,
      desc: "Google My Business, local citations, NAP consistency",
    },
    {
      name: "Analytics & Reporting",
      level: 92,
      icon: <BarChart3 className="w-5 h-5" />,
      desc: "GA4, Search Console, conversion tracking, KPI analysis",
    },
  ];

  const tools = [
    "Ahrefs",
    "SEMrush",
    "Moz",
    "Screaming Frog",
    "Google Analytics",
    "Google Search Console",
    "Majestic",
    "Ubersuggest",
    "Rankwatch",
    "Keyword Planner",
    "Webarchive",
    "ChatGPT",
    "WordPress",
    "Canva",
  ];

  const seoServices = [
    {
      icon: <Search className="w-8 h-8" />,
      title: "Keyword Research & Analysis",
      description:
        "In-depth keyword research using advanced tools to identify high-value opportunities",
      features: [
        "Competitor keyword analysis",
        "Long-tail keyword discovery",
        "Search intent mapping",
        "Keyword difficulty assessment",
      ],
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Technical SEO Audits",
      description:
        "Comprehensive technical audits to identify and fix critical website issues",
      features: [
        "Crawlability optimization",
        "Site speed enhancement",
        "Mobile optimization",
        "Schema markup implementation",
      ],
    },
    {
      icon: <Link2 className="w-8 h-8" />,
      title: "Link Building Campaigns",
      description:
        "Strategic white-hat link building to improve domain authority and rankings",
      features: [
        "Guest post outreach",
        "Broken link building",
        "Resource page links",
        "Competitor backlink analysis",
      ],
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Content Optimization",
      description:
        "Data-driven content optimization to maximize organic visibility",
      features: [
        "On-page SEO optimization",
        "Internal linking strategy",
        "Content gap analysis",
        "Featured snippet optimization",
      ],
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Local SEO Management",
      description:
        "Complete local SEO setup and management for better local visibility",
      features: [
        "Google My Business optimization",
        "Local citation building",
        "Review management",
        "Local keyword targeting",
      ],
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "SEO Analytics & Reporting",
      description: "Detailed performance tracking and actionable insights",
      features: [
        "Traffic analysis",
        "Ranking reports",
        "Conversion tracking",
        "Competitor monitoring",
      ],
    },
  ];

  const achievements = [
    {
      number: "50+",
      label: "Websites Optimized",
      icon: <Globe className="w-6 h-6" />,
    },
    {
      number: "200+",
      label: "Keywords Ranked",
      icon: <Target className="w-6 h-6" />,
    },
    {
      number: "150%",
      label: "Avg Traffic Growth",
      icon: <TrendingUp className="w-6 h-6" />,
    },
    {
      number: "500+",
      label: "Quality Backlinks",
      icon: <Link2 className="w-6 h-6" />,
    },
  ];

  const experiences = [
    {
      title: "SEO Executive",
      company: "Digital Web Solutions Pvt. Ltd.",
      location: "Gurgaon",
      period: "July 2023 - Current",
      achievements: [
        "Optimized content with targeted keywords increasing organic traffic by 150%",
        "Created successful link building campaigns via blog outreach and guest posting",
        "Developed and implemented comprehensive SEO strategies boosting search rankings",
        "Conducted keyword research and competitor analysis for 50+ client websites",
        "Managed technical SEO issues: redirections, indexing, site errors, and performance",
        "Handled NGITC guest posting projects and website error fixes",
        "Improved Domain Authority scores through strategic backlink campaigns",
        "Managed Google My Business profiles for local SEO optimization",
      ],
    },
    {
      title: "Data Entry Operator",
      company: "Digital Web Solutions Pvt. Ltd.",
      location: "Gurgaon",
      period: "Jan 2023 - July 2023",
      achievements: [
        "Managed blog posting and image uploads ensuring quality standards",
        "Conducted comprehensive redirection testing and indexing checks",
        "Maintained detailed documentation of website changes and updates",
        "Exhibited strong attention to detail in fast-paced environment",
      ],
    },
  ];

  const projects = [
    {
      title: "E-commerce SEO Overhaul",
      description:
        "Complete SEO strategy for online retail client resulting in 200% revenue increase",
      metrics: { traffic: "+180%", revenue: "+200%", keywords: "300+" },
      tags: ["Technical SEO", "Content", "Link Building"],
    },
    {
      title: "Local Business Domination",
      description:
        "Local SEO campaign achieving #1 rankings for 15 high-value local keywords",
      metrics: { rankings: "#1-3", calls: "+250%", gmb: "4.8★" },
      tags: ["Local SEO", "GMB", "Citations"],
    },
    {
      title: "SaaS Content Strategy",
      description:
        "Content-driven SEO strategy generating 50K monthly organic visitors",
      metrics: { traffic: "50K/mo", leads: "+180%", da: "+18" },
      tags: ["Content", "On-Page", "Analytics"],
    },
    {
      title: "Technical SEO Recovery",
      description:
        "Recovered website from Google penalty and restored organic rankings",
      metrics: { recovery: "100%", traffic: "+300%", errors: "-98%" },
      tags: ["Technical", "Audit", "Recovery"],
    },
  ];

  const certifications = [
    "Google Analytics Certified",
    "SEO Fundamentals",
    "Advanced Link Building",
    "Technical SEO Specialist",
    "Content Marketing Strategy",
  ];

  return (
    <div className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 min-h-screen text-white">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"
          style={{ top: "10%", left: "20%", animationDuration: "4s" }}
        />
        <div
          className="absolute w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"
          style={{ top: "50%", right: "20%", animationDuration: "6s" }}
        />
        <div
          className="absolute w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"
          style={{ bottom: "10%", left: "40%", animationDuration: "5s" }}
        />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-lg z-50 border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            BR
          </div>
          <div className="flex gap-8">
            {[
              "Home",
              "Services",
              "Experience",
              "Skills",
              "Projects",
              "Contact",
            ].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="hover:text-purple-400 transition-colors duration-300 relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-400 transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen pt-32 pb-20 px-6 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block mb-4 px-4 py-2 bg-purple-500/20 rounded-full border border-purple-400/30">
                <span className="text-purple-300 text-sm">
                  SEO Expert & Digital Strategist
                </span>
              </div>
              <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
                Bimla Resmi
              </h1>
              <p className="text-2xl text-purple-300 mb-4 font-semibold">
                SEO Executive | 2+ Years Experience
              </p>
              <p className="text-xl text-gray-300 mb-8">
                Driving organic growth through data-driven SEO strategies,
                technical excellence, and proven link building campaigns
              </p>
              <div className="flex gap-4 mb-8">
                <a
                  href="mailto:bimlaresmi@gmail.com"
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105"
                >
                  <Mail className="w-5 h-5" />
                  Get in Touch
                </a>
                <button
                  onClick={() => scrollToSection("projects")}
                  className="px-6 py-3 border border-purple-400/30 rounded-lg hover:bg-purple-500/10 transition-all duration-300"
                >
                  View Projects
                </button>
              </div>
              <div className="flex gap-6 text-gray-400">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>9716126407</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>Ghitorni, New Delhi</span>
                </div>
              </div>
            </div>

            {/* 3D Stats Card */}
            <div className="relative">
              <div
                className="relative transform transition-all duration-500 hover:scale-105"
                style={{
                  transform: `perspective(1000px) rotateY(${
                    scrollY * 0.02
                  }deg)`,
                }}
              >
                <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl p-8 backdrop-blur-sm border border-purple-400/30 shadow-2xl">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                      <div>
                        <div className="text-sm text-gray-400">Experience</div>
                        <div className="text-2xl font-bold">2+ Years</div>
                      </div>
                      <TrendingUp className="w-8 h-8 text-green-400" />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                      <div>
                        <div className="text-sm text-gray-400">
                          Websites Optimized
                        </div>
                        <div className="text-2xl font-bold">50+</div>
                      </div>
                      <Globe className="w-8 h-8 text-blue-400" />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                      <div>
                        <div className="text-sm text-gray-400">
                          Avg Traffic Growth
                        </div>
                        <div className="text-2xl font-bold">150%</div>
                      </div>
                      <BarChart3 className="w-8 h-8 text-purple-400" />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                      <div>
                        <div className="text-sm text-gray-400">
                          Quality Backlinks Built
                        </div>
                        <div className="text-2xl font-bold">500+</div>
                      </div>
                      <Link2 className="w-8 h-8 text-pink-400" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements Bar */}
        <div className="max-w-7xl mx-auto mt-16 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-purple-400/20 text-center hover:border-purple-400/50 transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex justify-center mb-3 text-purple-400">
                  {achievement.icon}
                </div>
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                  {achievement.number}
                </div>
                <div className="text-sm text-gray-400">{achievement.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Services Section */}
      <section id="services" className="py-20 px-6 relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-4xl font-bold mb-4 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            SEO Services & Expertise
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
            Comprehensive SEO solutions tailored to drive organic growth and
            improve search visibility
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {seoServices.map((service, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-purple-400/20 hover:border-purple-400/50 transition-all duration-300 transform hover:scale-105"
              >
                <div className="mb-4 p-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg inline-block text-purple-400">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-400 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-gray-300"
                    >
                      <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6 relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Professional Journey
          </h2>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-purple-400/20 hover:border-purple-400/50 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-purple-300 mb-2">
                      {exp.title}
                    </h3>
                    <div className="text-lg text-gray-300">{exp.company}</div>
                    <div className="text-sm text-gray-400 flex items-center gap-4 mt-2">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {exp.location}
                      </span>
                      <span>{exp.period}</span>
                    </div>
                  </div>
                  <Briefcase className="w-12 h-12 text-purple-400" />
                </div>
                <div className="grid md:grid-cols-2 gap-x-8 gap-y-3">
                  {exp.achievements.map((achievement, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 text-gray-300"
                    >
                      <ChevronRight className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                      <span>{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Core SEO Expertise
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-purple-400/20 hover:border-purple-400/50 transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-3 bg-purple-500/20 rounded-lg text-purple-400">
                    {skill.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{skill.name}</h3>
                    <p className="text-sm text-gray-400">{skill.desc}</p>
                  </div>
                </div>
                <div className="relative h-3 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
                <div className="text-right text-sm text-gray-400 mt-2">
                  {skill.level}% Proficiency
                </div>
              </div>
            ))}
          </div>

          {/* Tools & Certifications */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-purple-400/20">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Globe className="w-6 h-6 text-purple-400" />
                SEO Tools & Platforms
              </h3>
              <div className="flex flex-wrap gap-3">
                {tools.map((tool) => (
                  <div
                    key={tool}
                    className="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg border border-purple-400/30 hover:border-purple-400 transition-all duration-300 transform hover:scale-110"
                  >
                    {tool}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-purple-400/20">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Award className="w-6 h-6 text-purple-400" />
                Certifications & Training
              </h3>
              <div className="space-y-3">
                {certifications.map((cert, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 bg-white/5 rounded-lg"
                  >
                    <Star className="w-5 h-5 text-yellow-400" />
                    <span>{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-4xl font-bold mb-4 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Featured SEO Projects
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
            Real results from strategic SEO campaigns and implementations
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-purple-400/20 hover:border-purple-400/50 transition-all duration-300 transform hover:scale-105"
              >
                <div className="mb-4 p-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg inline-block">
                  <Trophy className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-purple-500/20 rounded-full text-xs border border-purple-400/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-purple-400/20">
                  {Object.entries(project.metrics).map(([key, value]) => (
                    <div
                      key={key}
                      className="text-center p-3 bg-white/5 rounded-lg"
                    >
                      <div className="text-xl font-bold text-purple-400">
                        {value}
                      </div>
                      <div className="text-xs text-gray-400 uppercase mt-1">
                        {key}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 relative">
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-3xl p-12 border border-purple-400/30 backdrop-blur-sm text-center">
            <h2 className="text-4xl font-bold mb-4">
              Let's Boost Your Rankings Together
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Ready to drive organic growth and dominate search results? Let's
              discuss your SEO strategy.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <a
                href="mailto:bimlaresmi@gmail.com"
                className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105"
              >
                <Mail className="w-5 h-5" />
                bimlaresmi@gmail.com
              </a>
              <a
                href="tel:9716126407"
                className="flex items-center gap-2 px-8 py-4 border border-purple-400/30 rounded-lg hover:bg-purple-500/10 transition-all duration-300"
              >
                <Phone className="w-5 h-5" />
                9716126407
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-purple-400/20 relative">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>
            © 2024 Bimla Resmi - SEO Executive | Crafting Data-Driven SEO
            Excellence
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
