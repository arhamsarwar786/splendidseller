"use client";

import { useEffect, useState } from "react";
import { TESTIMONIALS } from "@/lib/content";

export function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % TESTIMONIALS.length);
    }, 5600);
    return () => window.clearInterval(timer);
  }, []);

  const active = TESTIMONIALS[index];

  return (
    <section className="testimonials" aria-label="Customer reviews" id="reviews">
      <div className="testimonials__inner">
        <p className="section-kicker">Reviews</p>
        <h2>What customers say</h2>

        <div className="testimonials__stage" aria-live="polite">
          {TESTIMONIALS.map((item, i) => (
            <blockquote
              key={item.name}
              className={`testimonials__quote ${
                i === index ? "testimonials__quote--active" : ""
              }`}
              hidden={i !== index}
            >
              <p>“{item.quote}”</p>
              <footer>
                <cite>{item.name}</cite>
                <span>{item.detail}</span>
              </footer>
            </blockquote>
          ))}
        </div>

        <div className="testimonials__controls">
          <button
            type="button"
            className="testimonials__nav"
            onClick={() =>
              setIndex((current) =>
                current === 0 ? TESTIMONIALS.length - 1 : current - 1,
              )
            }
            aria-label="Previous review"
          >
            ←
          </button>
          <div className="testimonials__dots" role="tablist" aria-label="Reviews">
            {TESTIMONIALS.map((item, i) => (
              <button
                key={item.name}
                type="button"
                role="tab"
                aria-selected={i === index}
                className={`testimonials__dot ${
                  i === index ? "testimonials__dot--active" : ""
                }`}
                onClick={() => setIndex(i)}
                aria-label={`Show review ${i + 1}`}
              />
            ))}
          </div>
          <button
            type="button"
            className="testimonials__nav"
            onClick={() => setIndex((current) => (current + 1) % TESTIMONIALS.length)}
            aria-label="Next review"
          >
            →
          </button>
        </div>

        <p className="testimonials__status sr-only">
          Review {index + 1} of {TESTIMONIALS.length}: {active.name}
        </p>
      </div>
    </section>
  );
}
