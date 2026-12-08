import { useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  CalendarDays,
  Code2,
  Database,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers3,
  UsersRound,
} from 'lucide-react'
import profilePhoto from './assets/vicky-profile.jpeg'
import libraryWebsiteDetail from './assets/projects/library-website-detail.png'
import libraryWebsiteBooks from './assets/projects/library-website-books.png'
import libraryMobileApp from './assets/projects/library-mobile-app.png'
import './App.css'

const skills = [
  {
    title: 'Pengembangan Web',
    icon: Code2,
    items: ['PHP', 'Laravel', 'HTML', 'CSS', 'JavaScript'],
  },
  { title: 'Database', icon: Database, items: ['PostgreSQL', 'MySQL', 'SQL'] },
  {
    title: 'Tools',
    icon: Layers3,
    items: [
      'Laragon',
      'HeidiSQL',
      'Figma (UI/UX)',
      'Python',
      'Microsoft Word',
      'Excel',
      'PowerPoint',
    ],
  },
  {
    title: 'Soft Skill',
    icon: UsersRound,
    items: [
      'Communication',
      'Teamwork',
      'Problem Solving',
      'Adaptability',
      'Time Management',
      'Critical Thinking',
      'Discipline',
    ],
  },
]

const projects = [
  {
    number: '01',
    icon: BriefcaseBusiness,
    title: 'Sistem Pengaduan Masyarakat Berbasis Web',
    description:
      'Aplikasi berbasis web untuk memfasilitasi masyarakat dalam menyampaikan pengaduan serta membantu pengelola dalam mengelola dan menangani laporan.',
    tags: ['Laravel', 'PHP', 'PostgreSQL'],
    links: [
      { label: 'Buka website', href: 'https://sipemasv.ct.ws/' },
    ],
  },
  {
    number: '02',
    icon: Layers3,
    title: 'Sistem Inventory Barang dan Penjualan',
    description:
      'Aplikasi untuk mengelola data persediaan barang dan transaksi penjualan agar proses pencatatan serta pengelolaan data menjadi lebih terstruktur.',
    tags: ['JavaScript', 'PostgreSQL'],
    links: [
      { label: 'Buka website', href: 'https://inventory-system-4w9d.netlify.app/' },
    ],
  },
  {
    number: '03',
    icon: Layers3,
    title: 'Desain UI/UX Sistem Inventory Gudang',
    description:
      'Merancang tampilan antarmuka dan pengalaman pengguna untuk sistem inventory gudang dengan memperhatikan kemudahan penggunaan dan struktur informasi.',
    tags: ['Figma'],
    links: [
      {
        label: 'Prototype Figma',
        href: 'https://www.figma.com/design/cmiq4ityxWeEp64NBHyl2Q/Warehouse-Materials?node-id=17-1400&p=f&t=qoum97uVstBEvoX4-0',
      },
    ],
  },
]

const imageProjects = [
  {
    number: '04',
    title: 'Sistem Manajemen Perpustakaan Online',
    description:
      'Website perpustakaan digital yang menyediakan fitur pencarian dan membaca buku secara online.',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    className: 'project-image-card project-image-card-wide',
    images: [
      {
        src: libraryWebsiteDetail,
        alt: 'Tampilan detail buku pada website perpustakaan online',
      },
      {
        src: libraryWebsiteBooks,
        alt: 'Daftar koleksi buku pada website perpustakaan online',
      },
    ],
  },
  {
    number: '05',
    title: 'Aplikasi Mobile Perpustakaan Online',
    description:
      'Pengembangan versi website perpustakaan online menjadi aplikasi mobile untuk memberikan pengalaman membaca buku melalui perangkat seluler.',
    tags: ['Mobile Development'],
    className: 'project-image-card project-image-card-mobile',
    images: [
      {
        src: libraryMobileApp,
        alt: 'Tampilan aplikasi mobile perpustakaan online',
      },
    ],
  },
]

const experiences = [
  {
    year: '2024',
    role: 'Studi Independen',
    organization: 'PT Stechoq Robotika Indonesia',
    program: 'UI/UX Specialist in Industry 4.0 for Manufacturing Industry · Kampus Merdeka',
    period: '6 September — 31 Desember 2024 · 4 bulan',
    outcome: 'Proyek akhir: System Management Warehouse Material — Excellent',
    certificates: [
      {
        label: 'Sertifikat Studi Independen',
        file: 'stechoq-independence-certificate.pdf',
      },
      {
        label: 'Sertifikat kelulusan',
        file: 'stechoq-graduation-certificate.pdf',
      },
      {
        label: 'Sertifikat penghargaan proyek',
        file: 'stechoq-project-award.pdf',
      },
    ],
  },
  {
    year: '2025',
    role: 'Magang MBKM',
    organization:
      'Dinas Komunikasi, Informatika, Statistik dan Persandian Kabupaten Katingan',
    program: 'Program magang Kampus Merdeka',
    period: '10 Februari — 27 Juni 2025 · 5 bulan',
    outcome: 'Hasil: Sangat Baik',
    certificates: [
      {
        label: 'Sertifikat magang',
        file: 'dinas-internship-certificate.pdf',
      },
    ],
  },
]

const introLines = ['Halo, saya', 'Vicky Valensia', 'Verdana.']
const scrambleCharacters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*'

function ScrambleHeading() {
  const [displayLines, setDisplayLines] = useState(introLines)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const characterCount = introLines.reduce(
      (count, line) => count + Array.from(line).filter((character) => character !== ' ').length,
      0,
    )
    let startTime
    let animationFrame

    const animate = (timestamp) => {
      if (startTime === undefined) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / 1100, 1)
      const resolvedCharacters = Math.floor(progress * characterCount)
      let characterIndex = 0

      const nextLines = introLines.map((line) =>
        Array.from(line, (character) => {
          if (character === ' ') return character

          const resolved = characterIndex < resolvedCharacters
          characterIndex += 1
          if (resolved) return character
          return scrambleCharacters[Math.floor(Math.random() * scrambleCharacters.length)]
        }).join(''),
      )

      setDisplayLines(nextLines)
      if (progress < 1) {
        animationFrame = window.requestAnimationFrame(animate)
      } else {
        setDisplayLines(introLines)
      }
    }

    animationFrame = window.requestAnimationFrame(animate)
    return () => window.cancelAnimationFrame(animationFrame)
  }, [])

  return (
    <h1 aria-label="Halo, saya Vicky Valensia Verdana.">
      <span aria-hidden="true">{displayLines[0]}</span>
      <br aria-hidden="true" />
      <span className="hero-name" aria-hidden="true">{displayLines[1]}</span>
      <br aria-hidden="true" />
      <span aria-hidden="true">{displayLines[2]}</span>
    </h1>
  )
}

function App() {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            currentObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const layers = Array.from(document.querySelectorAll('[data-parallax]'))
    let animationFrame = 0

    const updateParallax = () => {
      if (animationFrame) return

      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = 0
        const viewportCenter = window.innerHeight / 2

        layers.forEach((layer) => {
          const speed = Number(layer.getAttribute('data-parallax'))
          const bounds = layer.getBoundingClientRect()
          const distance = viewportCenter - (bounds.top + bounds.height / 2)
          const offset = Math.max(-24, Math.min(24, distance * speed))
          layer.style.setProperty('--parallax-y', `${offset.toFixed(2)}px`)
        })
      })
    }

    window.addEventListener('scroll', updateParallax, { passive: true })
    window.addEventListener('resize', updateParallax, { passive: true })
    updateParallax()

    return () => {
      window.removeEventListener('scroll', updateParallax)
      window.removeEventListener('resize', updateParallax)
      if (animationFrame) window.cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <main>
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Vicky, ke beranda">
          VV<span>.</span>
        </a>
        <nav aria-label="Navigasi utama">
          <a href="#tentang">Tentang</a>
          <a href="#keahlian">Keahlian</a>
          <a href="#pengalaman">Pengalaman</a>
          <a href="#proyek">Proyek</a>
          <a href="#pendidikan">Pendidikan</a>
        </nav>
        <a className="nav-cta" href="#kontak">
          Hubungi saya <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </header>

      <section
        className="hero section-wrap"
        id="home"
        data-reveal
      >
        <div className="hero-copy" data-parallax="-0.025">
          <p className="eyebrow"><span className="status-dot" /> PORTOFOLIO · 2026</p>
          <ScrambleHeading />
          <p className="hero-summary">
            Web developer yang senang membangun aplikasi yang bermanfaat, terstruktur,
            dan mudah digunakan.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#proyek">
              Lihat proyek <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a className="text-link" href="#tentang">
              Kenali saya <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="hero-card" aria-label="Ringkasan profil" data-parallax="0.05">
          <div className="hero-card-top">
            <span className="card-index">01 / PROFILE</span>
            <Code2 size={21} aria-hidden="true" />
          </div>
          <img
            className="profile-photo"
            src={profilePhoto}
            alt="Foto profil Vicky Valensia Verdana"
            data-parallax="-0.035"
          />
          <div className="hero-card-bottom">
            <div>
              <span className="card-label">PENDIDIKAN</span>
              <strong>Teknik Informatika</strong>
            </div>
          </div>
          <span className="hero-orbit orbit-one" data-parallax="-0.08" />
          <span className="hero-orbit orbit-two" data-parallax="0.1" />
        </div>
        <a className="scroll-cue" href="#tentang">
          <span>GULIR UNTUK MENJELAJAH</span>
          <ArrowDown size={14} aria-hidden="true" />
        </a>
      </section>

      <section className="intro-section" id="tentang" data-reveal>
        <div className="section-wrap intro-grid">
          <p className="eyebrow section-kicker">01 — TENTANG SAYA</p>
          <div>
            <h2>
              Mengubah ide menjadi
              <br />
              <span>pengalaman digital.</span>
            </h2>
            <div className="intro-text">
              <p>
                Saya merupakan lulusan S1 Teknik Informatika Universitas Palangka
                Raya dengan IPK 3,84. Saya memiliki ketertarikan pada dunia teknologi,
                khususnya dalam pengembangan website dan aplikasi berbasis web.
              </p>
              <p>
                Selama masa perkuliahan, saya telah mengembangkan berbagai proyek
                aplikasi, mulai dari sistem pengaduan masyarakat, sistem inventory dan
                penjualan, hingga website perpustakaan online. Dalam proses
                pengembangannya, saya menggunakan PHP, Laravel, JavaScript, serta
                database PostgreSQL dan MySQL.
              </p>
              <p>
                Saya senang mempelajari hal-hal baru, mengeksplorasi teknologi, dan
                mengembangkan solusi digital yang dapat membantu mempermudah pekerjaan
                serta memenuhi kebutuhan pengguna.
              </p>
              <p>
                Bagi saya, setiap proyek merupakan kesempatan untuk terus belajar,
                meningkatkan kemampuan, dan menghasilkan karya yang lebih baik.
              </p>
            </div>
            <div className="stat-row">
              <div className="stat">
                <strong>3,84<span>/4,00</span></strong>
                <small>IPK</small>
              </div>
              <div className="stat">
                <strong>2022<span>—2026</span></strong>
                <small>TEKNIK INFORMATIKA</small>
              </div>
              <div className="stat">
                <strong>Web<span> + Data</span></strong>
                <small>BIDANG MINAT</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="skills-section section-wrap" id="keahlian" data-reveal>
        <div className="section-heading">
          <div>
            <p className="eyebrow">02 — YANG SAYA KERJAKAN</p>
            <h2>Keahlian <span>utama.</span></h2>
          </div>
          <p className="section-aside">
            Keahlian teknis, tools, dan soft skill yang saya gunakan untuk mengembangkan ide.
          </p>
        </div>
        <div className="skills-grid">
          {skills.map((group, index) => {
            const Icon = group.icon
            return (
              <article
                className="skill-card"
                key={group.title}
                data-reveal
                data-parallax={(index + 1) * 0.025}
                style={{ '--reveal-delay': `${index * 80}ms` }}
              >
                <div className="skill-card-top">
                  <span>0{index + 1}</span>
                  <Icon aria-hidden="true" />
                </div>
                <h3>{group.title}</h3>
                <div className="tag-list">
                  {group.items.map((skill) => <span className="tag" key={skill}>{skill}</span>)}
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="experience-section section-wrap" id="pengalaman" data-reveal>
        <div className="section-heading">
          <div>
            <p className="eyebrow">03 — PENGALAMAN</p>
            <h2>Pengalaman <span>profesional.</span></h2>
          </div>
          <p className="section-aside">
            Pengalaman belajar dan berkarya melalui program Kampus Merdeka.
          </p>
        </div>
        <div className="experience-list">
          {experiences.map((experience, index) => (
            <article
              className="experience-card"
              key={experience.year}
              data-reveal
              data-parallax={(index + 1) * 0.02}
              style={{ '--reveal-delay': `${index * 100}ms` }}
            >
              <div className="experience-card-heading">
                <span className="experience-year">{experience.year}</span>
                <Award size={20} aria-hidden="true" />
              </div>
              <h3>{experience.role}</h3>
              <p className="experience-organization">{experience.organization}</p>
              <p className="experience-program">{experience.program}</p>
              <p className="experience-period">
                <CalendarDays size={14} aria-hidden="true" />
                {experience.period}
              </p>
              <p className="experience-outcome">{experience.outcome}</p>
              <div className="certificate-list">
                {experience.certificates.map((certificate) => {
                  const certificateUrl = `/certificates/${certificate.file}`
                  return (
                    <details className="certificate-item" key={certificate.file}>
                      <summary>
                        <FileText size={15} aria-hidden="true" />
                        {certificate.label}
                        <span className="certificate-toggle">Lihat</span>
                      </summary>
                      <div className="certificate-preview">
                        <iframe
                          src={certificateUrl}
                          title={certificate.label}
                          loading="lazy"
                        />
                        <a
                          className="project-link"
                          href={certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Buka sertifikat di tab baru
                          <ExternalLink size={13} aria-hidden="true" />
                        </a>
                      </div>
                    </details>
                  )
                })}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="projects-section" id="proyek" data-reveal>
        <div className="section-wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">04 — HASIL PROJECT</p>
              <h2>Beberapa <span>Project.</span></h2>
            </div>
            <p className="section-aside">
              Beberapa karya akademik dan eksplorasi yang pernah saya kerjakan.
            </p>
          </div>
          <div className="project-list">
            {projects.map((project) => {
              const Icon = project.icon
              return (
                <article
                  className="project-row"
                  key={project.number}
                  data-reveal
                  style={{ '--reveal-delay': `${Number(project.number) * 60}ms` }}
                >
                  <span className="project-number">{project.number}</span>
                  <div className="project-icon" data-parallax="0.035">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <div className="project-content">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="project-footer">
                      <div className="tag-list">
                        {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                      </div>
                      {project.links && (
                        <div className="project-links">
                          {project.links.map((link) => (
                            <a
                              className="project-link"
                              href={link.href}
                              key={link.label}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {link.label} <ExternalLink size={13} aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <ArrowUpRight className="project-arrow" size={20} aria-hidden="true" />
                </article>
              )
            })}
          </div>
          <div className="project-image-grid">
            {imageProjects.map((project, index) => (
              <article
                className={project.className}
                key={project.number}
                aria-label={`${project.number}. ${project.title}`}
                data-reveal
                style={{ '--reveal-delay': `${index * 100}ms` }}
              >
                <div className="project-image-copy">
                  <div className="project-image-heading">
                    <span className="project-number">{project.number}</span>
                    <div>
                      <h3>{project.title}</h3>
                      <div className="tag-list">
                        {project.tags.map((tag) => (
                          <span className="tag" key={tag}>{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <p>{project.description}</p>
                </div>
                <div className="project-image-gallery">
                  {project.images.map((image) => (
                    <img
                      className="project-preview-image"
                      key={image.src}
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                    />
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="education-section section-wrap" id="pendidikan" data-reveal>
        <div className="education-icon" data-parallax="0.05">
          <GraduationCap size={24} aria-hidden="true" />
        </div>
        <div>
          <p className="eyebrow">05 — PENDIDIKAN</p>
          <h2>Universitas Palangka Raya</h2>
          <p className="education-detail">S1 Teknik Informatika <span>·</span> 2022—2026</p>
        </div>
        <span className="education-score">IPK 3,84 / 4,00</span>
      </section>

      <section className="contact-section section-wrap" id="kontak" data-reveal>
        <p className="eyebrow">ADA PROYEK MENARIK?</p>
        <h2>Mari buat sesuatu<br /><span>yang berdampak.</span></h2>
        <p className="contact-note">
          Saya terbuka untuk berdiskusi tentang kolaborasi dan kesempatan di bidang
          web development. Detail kontak tersedia pada CV saya.
        </p>
        <a className="button button-light" href="#proyek">
          Lihat proyek <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </section>

      <footer className="footer section-wrap">
        <a className="wordmark" href="#home">VV<span>.</span></a>
        <span>© 2026 Vicky Valensia Verdana</span>
        <span>Dibuat dengan rasa ingin tahu.</span>
      </footer>
    </main>
  )
}

export default App
