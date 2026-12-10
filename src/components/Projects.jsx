
import React, { useState } from 'react'
import { projects } from '../data/projects.js'

export default function Projects() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const projectsPerSlide = 2

  const slides = Array.from(
    { length: Math.ceil(projects.length / projectsPerSlide) },
    (_, i) => projects.slice(i * projectsPerSlide, (i + 1) * projectsPerSlide)
  )

  return (
    <section id="projects">
      <div className="wrap">
        <p className="sec">projects</p>

        <div className="project-carousel">
          <button
            className="project-arrow project-arrow-left"
            onClick={() => setCurrentSlide(prev => Math.max(prev - 1, 0))}
            disabled={currentSlide === 0}
            aria-label="Previous projects"
          >
            ‹
          </button>

          <div className="project-viewport">
            <div
              className="project-track"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {slides.map((slide, index) => (
                <div className="project-slide" key={index}>
                  <div className="project-slide-grid">
                    {slide.map(p => (
                      <article className="card proj" key={p.title}>
                        <span className="when">{p.when}</span>
                        <h3>{p.title}</h3>

                        <ul>
                          {p.points.map(pt => <li key={pt}>{pt}</li>)}
                        </ul>

                        <div className="tags">
                          {p.tags.map(t => <span key={t}>{t}</span>)}
                        </div>

                        {p.links && (
                          <div className="plinks">
                            {p.links.map(l => (
                              <a
                                key={l.href}
                                href={l.href}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {l.label} ↗
                              </a>
                            ))}
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            className="project-arrow project-arrow-right"
            onClick={() => setCurrentSlide(prev => Math.min(prev + 1, slides.length - 1))}
            disabled={currentSlide === slides.length - 1}
            aria-label="Next projects"
          >
            ›
          </button>
        </div>

        <div className="project-pagination">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`project-dot ${currentSlide === index ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
