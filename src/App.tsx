import { useEffect, useState, type FormEvent } from 'react'
import './App.css'

const emailAddress = 'pratik.jobs01@gmail.com'

const courses = [
  {
    number: '01',
    title: 'Physics',
    classes: 'Classes 11 & 12',
    description: 'Build a strong command of core concepts, problem-solving and exam questions.',
    topics: ['Mechanics', 'Electricity & magnetism', 'Waves & optics'],
    tone: 'course-card--navy',
  },
  {
    number: '02',
    title: 'Physics + Chemistry',
    classes: 'Classes 9 & 10',
    description: 'Make the fundamentals feel intuitive, with clear explanations and guided practice.',
    topics: ['Motion & force', 'Matter & atoms', 'Light & reactions'],
    tone: 'course-card--sand',
  },
]

const teachingSteps = [
  { number: '01', title: 'Understand the idea', text: 'Start with the “why” behind every formula, using familiar examples and visual explanations.' },
  { number: '02', title: 'Practice with purpose', text: 'Work from guided examples to independent questions, with room to ask and revisit.' },
  { number: '03', title: 'Feel exam-ready', text: 'Review key concepts, practise board-style questions and build a revision routine.' },
]

const qualifications = [
  { label: 'B.Tech, Electronics & Communication', value: 'NIT Durgapur · 2026' },
  { label: 'B.Tech CGPA', value: '8.33 / 10' },
  { label: 'Higher Secondary · WBCHSE', value: '96% · Belrui N.G. Institution' },
  { label: 'JEE Mains', value: '98.5%ile · Self taught and PW' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [formMessage, setFormMessage] = useState('')
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = window.localStorage.getItem('portfolio-theme')
    return savedTheme ? savedTheme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    window.localStorage.setItem('portfolio-theme', darkMode ? 'dark' : 'light')
    document.documentElement.style.colorScheme = darkMode ? 'dark' : 'light'
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', darkMode ? '#142225' : '#f8f7f2')
  }, [darkMode])

  function handleEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const classLevel = String(formData.get('class') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()

    const subject = encodeURIComponent(`Coaching enquiry from ${name}`)
    const body = encodeURIComponent(`Hello,\n\n${message}\n\nStudent class: ${classLevel}\nName: ${name}`)
    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`
    setFormMessage('Your email app is opening with your enquiry.')
  }

  return (
    <div className="site-shell" data-theme={darkMode ? 'dark' : 'light'}>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Remotely, home">
          <span className="brand-mark" aria-hidden="true">∑</span>
          <span className="brand-copy"><strong>Remotely</strong><small>SCIENCE, MADE CLEAR</small></span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>

        <nav id="primary-navigation" className={`site-nav${menuOpen ? ' site-nav--open' : ''}`} aria-label="Main navigation">
          {[['Courses', '#courses'], ['My approach', '#approach'], ['About', '#about']].map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <button
            className="theme-toggle"
            type="button"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={darkMode}
            onClick={() => setDarkMode((enabled) => !enabled)}
          >
            <span aria-hidden="true">{darkMode ? '☼' : '☾'}</span>
            <span className="theme-toggle-label">{darkMode ? 'Light mode' : 'Dark mode'}</span>
          </button>
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Let’s talk <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-content">
            <p className="eyebrow"><span className="eyebrow-dot" /> ONLINE SCIENCE CLASSES · INDIA</p>
            <h1 id="hero-title">Make sense of<br /><span>what moves</span><br />the world.</h1>
            <p className="hero-description">Physics and Chemistry, taught with clarity, curiosity and a little more “aha!”. For Classes 9–12, wherever you are in India.</p>
            <div className="hero-actions">
              <a className="button button--primary" href="#courses">Explore classes <span aria-hidden="true">↗</span></a>
              <a className="text-link" href="#about">Meet your teacher <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-note"><span className="note-icon" aria-hidden="true">✳</span> Concepts first. Confidence follows.</div>
          </div>

          <div className="hero-visual" aria-label="Illustration of a physics lesson about force and motion" role="img">
            <div className="visual-topline"><span>THE BIG IDEA</span><span>LESSON 01 / MOTION</span></div>
            <div className="orbit orbit--one" /><div className="orbit orbit--two" />
            <div className="physics-art">
              <svg viewBox="0 0 460 340" role="presentation" aria-hidden="true">
                <defs><marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0 10 5 0 10z" fill="currentColor" /></marker></defs>
                <path className="diagram-axis" d="M58 260H410M90 295V54" />
                <path className="diagram-path" d="M104 228C168 213 172 110 236 126s67 102 153 38" />
                <path className="diagram-vector" d="M232 129l76-53" markerEnd="url(#arrow)" />
                <circle className="diagram-dot" cx="232" cy="129" r="9" />
                <path className="diagram-wave" d="M112 276c15-21 26-21 41 0s26 21 41 0 26-21 41 0 26 21 41 0 26-21 41 0" />
                <text x="318" y="67">F = ma</text><text x="317" y="101">force → motion</text>
                <text x="348" y="287">TIME</text><text x="50" y="55">FORCE</text>
              </svg>
            </div>
            <div className="visual-caption"><span>One idea at a time.</span><span className="caption-arrow" aria-hidden="true">↗</span></div>
            <div className="floating-note"><span className="floating-spark" aria-hidden="true">✳</span><span>Curiosity<br />is a superpower.</span></div>
          </div>
          <div className="hero-bottomline"><span>LEARN AT YOUR PACE</span><span className="bottomline-rule" /><span>GROW WITH CONFIDENCE</span></div>
        </section>

        <section className="board-strip" aria-label="Boards and classes">
          <p>MADE FOR YOUR SYLLABUS</p>
          <div className="board-list"><span>CBSE</span><i /> <span>ISC</span><i /> <span>State Boards</span><i /> <span>Classes 9—12</span></div>
          <span className="board-note">All across India <span aria-hidden="true">↗</span></span>
        </section>

        <section className="section courses-section" id="courses" aria-labelledby="courses-title">
          <div className="section-heading">
            <div><p className="eyebrow">A GOOD PLACE TO BEGIN</p><h2 id="courses-title">Find your <em>class.</em></h2></div>
            <p className="section-intro">Clear, supportive online learning for the concepts you’ll carry far beyond an exam.</p>
          </div>
          <div className="course-grid">
            {courses.map((course) => (
              <article className={`course-card ${course.tone}`} key={course.number}>
                <div className="course-card-top"><span>{course.number}</span><span className="course-icon" aria-hidden="true">{course.number === '01' ? '⌁' : '◌'}</span></div>
                <p className="course-classes">{course.classes}</p>
                <h3>{course.title}</h3>
                <p className="course-description">{course.description}</p>
                <div className="topic-list">{course.topics.map((topic) => <span key={topic}>{topic}</span>)}</div>
                <a className="course-link" href="#contact">Ask about this class <span aria-hidden="true">↗</span></a>
              </article>
            ))}
          </div>
          <p className="course-footnote"><span aria-hidden="true">✳</span> Lessons are aligned to your school board and learning goals.</p>
        </section>

        <section className="approach-section" id="approach" aria-labelledby="approach-title">
          <div className="approach-heading"><p className="eyebrow eyebrow--light">LEARNING THAT STICKS</p><h2 id="approach-title">Less memorising.<br /><em>More understanding.</em></h2><p>Science gets easier when the ideas click. Here’s how we get there, together.</p></div>
          <div className="steps-list">
            {teachingSteps.map((step) => <article className="step" key={step.number}><span className="step-number">{step.number}</span><div><h3>{step.title}</h3><p>{step.text}</p></div><span className="step-arrow" aria-hidden="true">↗</span></article>)}
          </div>
          <div className="approach-decoration" aria-hidden="true">∴</div>
        </section>

        <section className="about-section section" id="about" aria-labelledby="about-title">
          <div className="about-note"><span className="about-stamp">A LITTLE<br />ABOUT ME</span><span className="about-doodle" aria-hidden="true">✳</span><p>GOOD TEACHING<br />STARTS WITH<br />GOOD QUESTIONS.</p></div>
          <div className="about-copy"><p className="eyebrow">YOUR TEACHER, YOUR GUIDE</p><h2 id="about-title">Hello, I’m <em>Pratik.</em></h2><p className="about-lede">I’m a Software Engineer who loves making complex ideas easier to understand.</p><p className="about-body">My experience building software has taught me to break big problems into clear, manageable steps. I’m bringing that same thoughtful, concept-first approach to online Physics and Chemistry classes.</p>
            <div className="credentials" aria-label="Education">
              {qualifications.map((item) => <div className="credential" key={item.label}><span>{item.label}</span><strong>{item.value}</strong></div>)}
            </div>
            <div className="experience-note"><span>ALSO BUILDING IN TECH</span><p><strong>Data Engineer (DevOps)</strong> · HSBC Technology India, 2026–present</p><p><strong>Software Development Engineer Intern</strong> · Typeface.ai, 2026</p></div>
            <a className="text-link text-link--dark" href="#contact">Get to know me <span aria-hidden="true">↗</span></a>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-copy"><p className="eyebrow eyebrow--light">YOUR NEXT CHAPTER STARTS HERE</p><h2 id="contact-title">Let’s make<br /><em>science click.</em></h2><p>Tell me a little about what you’re looking for. We can figure out the right next step together.</p><div className="contact-aside"><span aria-hidden="true">↘</span> No question is too small.</div></div>
          <a className="contact-email" href={`https://forms.gle/1FXtvWMTq5xc8dMW9`}>Send contact information if interested! <span aria-hidden="true">↗</span></a>
        </section>
      </main>

      <footer className="site-footer"><a className="footer-brand" href="#home">Remotely <span>·</span> SCIENCE, MADE CLEAR</a><p>Thoughtful online science classes for curious minds.</p><a className="back-top" href="#home">Back to top ↑</a><small>© {new Date().getFullYear()} Pratik Chandra Pal. Made for learning.</small></footer>
    </div>
  )
}

export default App
