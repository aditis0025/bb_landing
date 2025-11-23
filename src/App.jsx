import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Thank you! We'll notify you at ${email} when we launch!`)
    setEmail('')
  }

    // Scroll animation using Intersection Observer
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in')
        }
      })
    }, observerOptions)

    // Observe all sections
    const sections = document.querySelectorAll('section, footer')
    sections.forEach(section => observer.observe(section))

    return () => {
      sections.forEach(section => observer.unobserve(section))
    }
  }, [])

  return (
    <div className="app">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="wave">👋 Hey there!</h1>
            <h2 className="main-title">Welcome to <span className="highlight">Build Buddy</span></h2>
            <p className="tagline">Where college projects meet awesome teammates</p>
            <a href="#get-started" className="cta-button">Get Started</a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <div className="container">
          <h2>What is Build Buddy?</h2>
          <p className="section-intro">
            Build Buddy is a platform designed for college students to showcase their ongoing projects, 
            find like-minded teammates, and collaborate on exciting ideas.
          </p>
          <div className="features-grid">
            <div className="feature-card">
              <span className="icon">🚀</span>
              <h3>Launch Your Project</h3>
              <p>Share your project ideas and attract collaborators who are as passionate as you</p>
            </div>
            <div className="feature-card">
              <span className="icon">🤝</span>
              <h3>Find Your Team</h3>
              <p>Connect with students who have the skills and enthusiasm your project needs</p>
            </div>
            <div className="feature-card">
              <span className="icon">💡</span>
              <h3>Build Together</h3>
              <p>Collaborate in real-time and turn your ideas into reality with the right people</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <div className="container">
          <h2>How It Works</h2>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Create Your Profile</h3>
              <p>Sign up and tell us about your skills, interests, and what you're looking to build</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>List Your Project</h3>
              <p>Post your project details, what you need help with, and the skills you're looking for</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Connect & Collaborate</h3>
              <p>Browse projects, connect with teammates, and start building something amazing</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta" id="get-started">
        <div className="container">
          <h2>Ready to find your Build Buddy?</h2>
          <p>Join the community of student builders and makers</p>
          <form className="signup-form" onSubmit={handleSubmit}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
            <button type="submit" className="cta-button">Join Waitlist</button>
          </form>
          <p className="note">We're launching soon! Join the waitlist to be the first to know.</p>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <p>&copy; 2025 Build Buddy. Built with ❤️ for student makers.</p>
          <div className="social-links">
            <a href="#">Twitter</a>
            <a href="#">Instagram</a>
            <a href="#">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App