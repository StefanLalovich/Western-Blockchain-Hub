import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  ChevronRight, 
  Network, 
  Code, 
  Users, 
  Lightbulb, 
  MapPin, 
  Calendar, 
  ArrowRight,
  Twitter,
  Linkedin,
  Instagram,
  Mail,
  Menu,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import JoinModal from "@/components/JoinModal";
import web3DelightLogo from "@assets/Untitled_design__2_-removebg-preview_1775500488970.png";
import syntheticEquityLogo from "@assets/se-seo_1775500503138.png";
import astroArmadillosLogo from "@assets/astro-armadillos-logo_1775500503141.png";
import agileDynamicsLogo from "@assets/agile-dynamics-logo-2025-11-26-09273281_1775500503143.png";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [joinModalOpen, setJoinModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-white">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-white/5 ${
          isScrolled ? "bg-background/80 backdrop-blur-md py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group" data-testid="nav-logo">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-xl group-hover:bg-accent group-hover:text-background transition-colors">
              W
            </div>
            <span className="font-bold text-xl tracking-tight hidden sm:block">
              Western <span className="text-primary font-normal group-hover:text-accent transition-colors">Blockchain</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#about" className="text-white/70 hover:text-white transition-colors" data-testid="nav-about">About</a>
            <a href="#events" className="text-white/70 hover:text-white transition-colors" data-testid="nav-events">Events</a>
            <a href="#partners" className="text-white/70 hover:text-white transition-colors" data-testid="nav-partners">Partners</a>
            <a href="#team" className="text-white/70 hover:text-white transition-colors" data-testid="nav-team">Team</a>
            <Button onClick={() => setJoinModalOpen(true)} className="bg-primary hover:bg-primary/90 text-white rounded-full px-6" data-testid="nav-join-btn">
              Join Us
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white p-2" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="nav-mobile-toggle"
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-lg border-b border-white/10 p-6 flex flex-col gap-4 shadow-xl">
            <a href="#about" className="text-lg font-medium p-2" onClick={() => setMobileMenuOpen(false)}>About</a>
            <a href="#events" className="text-lg font-medium p-2" onClick={() => setMobileMenuOpen(false)}>Events</a>
            <a href="#partners" className="text-lg font-medium p-2" onClick={() => setMobileMenuOpen(false)}>Partners</a>
            <a href="#team" className="text-lg font-medium p-2" onClick={() => setMobileMenuOpen(false)}>Team</a>
            <Button className="w-full mt-4 bg-primary text-white" onClick={() => { setMobileMenuOpen(false); setJoinModalOpen(true); }}>
              Join Us
            </Button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px]" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        </div>

        <div className="container relative z-10 px-6 md:px-12 flex flex-col items-center text-center mt-12">
          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter mb-6 max-w-4xl leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Shaping the Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-accent">Blockchain</span>
          </motion.h1>

          <motion.p 
            className="text-lg md:text-xl text-white/60 max-w-2xl mb-10 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            We are Western University's premier community for blockchain education, research, and industry connections. Join the next generation of Web3 builders.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button size="lg" onClick={() => setJoinModalOpen(true)} className="bg-accent text-background hover:bg-accent/90 rounded-full text-base font-semibold px-8 h-14" data-testid="hero-join-btn">
              Become a Member <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-white/20 hover:bg-white/5 rounded-full text-base px-8 h-14 backdrop-blur-sm" data-testid="hero-discord-btn">
              Join Discord
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-white/5 bg-white/[0.02]">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {[
              { number: "10", label: "Founding Members" },
              { number: "30+", label: "Annual Events" },
              { number: "5", label: "Industry Partners" },
              { number: "1", label: "Year Running" }
            ].map((stat, i) => (
              <motion.div key={i} variants={fadeIn} className="flex flex-col items-center text-center">
                <span className="text-4xl md:text-5xl font-bold text-accent mb-2">{stat.number}</span>
                <span className="text-sm md:text-base text-white/60 font-medium uppercase tracking-wider">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Empowering the <span className="text-primary">Next Generation</span> of Builders</h2>
            <p className="text-lg text-white/60">
              Our mission is to bridge the gap between academic theory and industry application in the blockchain space. We provide resources, networking, and hands-on experience for students at Western University.
            </p>
          </div>

          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {[
              {
                icon: <Code className="w-8 h-8 text-accent" />,
                title: "Technical Education",
                desc: "From smart contract development to protocol architecture. Learn to build on Ethereum, Solana, and beyond through our guided workshops."
              },
              {
                icon: <Network className="w-8 h-8 text-primary" />,
                title: "Industry Connections",
                desc: "Network with leading Web3 companies, protocols, and venture capital firms. We bring the industry to London, Ontario."
              },
              {
                icon: <Lightbulb className="w-8 h-8 text-purple-400" />,
                title: "Research & Innovation",
                desc: "Deep dives into zero-knowledge proofs, DeFi mechanics, and tokenomics. Contribute to open-source and publish research."
              }
            ].map((feature, i) => (
              <motion.div 
                key={i} 
                variants={fadeIn}
                className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm hover:bg-white/[0.08] transition-colors"
              >
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-white/60 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="py-32 bg-black/40 border-y border-white/5">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Upcoming <span className="text-accent">Events</span></h2>
              <p className="text-white/60 max-w-xl">Join us for workshops, speaker series, hackathons, and Web3 conferences. Open to all skill levels.</p>
            </div>
            <Button variant="outline" className="border-white/20 w-fit rounded-full">
              View All Events <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </div>

          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {[
              {
                type: "Workshop",
                title: "Blockchain 101 Workshop",
                date: "TBD",
                location: "TBD",
              },
              {
                type: "Speaker Series",
                title: "The Future of DeFi w/ Industry Leaders",
                date: "TBD",
                location: "TBD",
              },
              {
                type: "Conference",
                title: "Web3 Conference",
                date: "TBD",
                location: "TBD",
              },
              {
                type: "Hackathon",
                title: "Western Blockchain Hackathon",
                date: "TBD",
                location: "TBD",
              }
            ].map((event, i) => (
              <motion.div 
                key={i} 
                variants={fadeIn}
                className="group rounded-3xl overflow-hidden border border-white/10 bg-white/5 hover:border-primary/50 transition-colors"
              >
                <div className="h-48 relative bg-gradient-to-br from-primary/20 via-purple-900/30 to-black/60 flex items-center justify-center">
                  <div className="absolute top-4 left-4 z-10 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-white/90">
                    {event.type}
                  </div>
                  <span className="text-5xl font-black text-white/5 select-none uppercase tracking-widest">{event.type}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-4 line-clamp-2">{event.title}</h3>
                  <div className="flex flex-col gap-3 text-sm text-white/60">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-accent" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Partners Section */}
      <section id="partners" className="py-32">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Our <span className="text-primary">Partners</span></h2>
          <p className="text-white/60 max-w-2xl mx-auto mb-16">
            Supported by leading organizations driving blockchain innovation and education.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: "Web3 Delight", logo: web3DelightLogo, filter: "", contain: false },
              { name: "Synthetic Equity", logo: syntheticEquityLogo, filter: "", contain: false },
              { name: "Astro Armadillos", logo: astroArmadillosLogo, filter: "", contain: false },
              { name: "Agile Dynamics", logo: agileDynamicsLogo, filter: "invert", contain: true },
            ].map((partner) => (
              <div
                key={partner.name}
                className={`h-24 rounded-2xl overflow-hidden ${partner.contain ? "bg-black flex items-center justify-center p-3" : ""}`}
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className={`${partner.contain ? "max-h-full max-w-full object-contain" : "w-full h-full object-cover"} ${partner.filter}`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-32 bg-black/40 border-y border-white/5">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Meet the <span className="text-accent">Executive Team</span></h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              The students driving blockchain education at Western.
            </p>
          </div>

          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {[
              { name: "Alex Chen", role: "Co-President" },
              { name: "Sarah Jenkins", role: "Co-President" },
              { name: "Michael O'Connor", role: "VP Engineering" },
              { name: "Priya Patel", role: "VP Events" },
              { name: "David Kim", role: "VP Finance" },
              { name: "Emma Wilson", role: "VP Marketing" },
              { name: "James Thompson", role: "Director of Research" },
              { name: "Olivia Martinez", role: "Director of Partnerships" }
            ].map((member, i) => (
              <motion.div key={i} variants={fadeIn} className="group text-center">
                <div className="w-full aspect-square rounded-3xl overflow-hidden mb-4 border border-white/10 bg-white/5 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Users className="w-12 h-12 text-white/20" />
                  </div>
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                    <Button variant="ghost" size="icon" className="rounded-full bg-white/20 hover:bg-white text-white hover:text-primary">
                      <Linkedin className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
                <h3 className="text-lg font-bold">{member.name}</h3>
                <p className="text-sm text-primary font-medium">{member.role}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10 blur-[100px] rounded-full w-3/4 h-3/4 left-1/8 top-1/8"></div>
        <div className="container relative z-10 mx-auto px-6 md:px-12">
          <div className="bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-[3rem] p-10 md:p-20 text-center backdrop-blur-md shadow-2xl">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Ready to dive in?</h2>
            <p className="text-lg text-white/70 mb-10 max-w-2xl mx-auto">
              Apply to join Western Blockchain and connect with students passionate about Web3, DeFi, and the future of decentralized technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => setJoinModalOpen(true)}
                className="bg-accent text-background hover:bg-accent/90 rounded-full px-10 h-14 text-base font-semibold"
                data-testid="cta-join-btn"
              >
                Apply to Join <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/20 hover:bg-white/5 rounded-full text-base px-10 h-14"
                data-testid="cta-discord-btn"
              >
                Join our Discord
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 pt-20 pb-10 bg-black/80">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <Link href="/" className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-sm">
                  W
                </div>
                <span className="font-bold text-lg tracking-tight">Western Blockchain</span>
              </Link>
              <p className="text-white/50 max-w-sm mb-8 leading-relaxed">
                Western University's premier club for blockchain education, networking, and building.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:bg-primary hover:text-white transition-colors">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:bg-primary hover:text-white transition-colors">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:bg-primary hover:text-white transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:bg-primary hover:text-white transition-colors">
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 text-white/90">Quick Links</h4>
              <ul className="flex flex-col gap-4 text-white/50">
                <li><a href="#about" className="hover:text-accent transition-colors">About Us</a></li>
                <li><a href="#events" className="hover:text-accent transition-colors">Events</a></li>
                <li><a href="#team" className="hover:text-accent transition-colors">Our Team</a></li>
                <li><a href="#partners" className="hover:text-accent transition-colors">Partners</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-white/90">Resources</h4>
              <ul className="flex flex-col gap-4 text-white/50">
                <li><a href="#" className="hover:text-accent transition-colors">Notion Wiki</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Github</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Discord</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-white/40 text-sm">
            <p>© {new Date().getFullYear()} Western Blockchain Club. All rights reserved.</p>
            <p>Not officially affiliated with Western University Administration.</p>
          </div>
        </div>
      </footer>

      <JoinModal isOpen={joinModalOpen} onClose={() => setJoinModalOpen(false)} />
    </div>
  );
}
