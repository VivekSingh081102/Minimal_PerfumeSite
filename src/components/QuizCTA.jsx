import { useState, useEffect, useRef } from 'react';

function QuizCTA() {
  const sectionRef = useRef(null);
  const [selectedOption, setSelectedOption] = useState(1);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="quiz" className="quiz-cta reveal" ref={sectionRef}>
      <div className="quiz-content">
        <div className="eyebrow">Personalized</div>
        <h2 className="serif">Find Your Signature Scent</h2>
        <p className="quiz-description">
          Answer a few questions about your preferences and lifestyle, and we'll recommend 
          the perfect fragrance tailored just for you.
        </p>
        <button className="btn-primary">Take the Quiz</button>
      </div>
      <div className="quiz-preview">
        <div className="quiz-progress">
          <div className="progress-bar">
            <div className="progress-fill"></div>
          </div>
          <div className="progress-label">Step 3 of 5</div>
        </div>
        <h3 className="quiz-question serif">What time of day do you typically wear fragrance?</h3>
        <div className="quiz-options">
          <button 
            className={`quiz-option ${selectedOption === 0 ? 'selected' : ''}`}
            onClick={() => setSelectedOption(0)}
          >
            Morning & Daytime
          </button>
          <button 
            className={`quiz-option ${selectedOption === 1 ? 'selected' : ''}`}
            onClick={() => setSelectedOption(1)}
          >
            Evening & Night
          </button>
          <button 
            className={`quiz-option ${selectedOption === 2 ? 'selected' : ''}`}
            onClick={() => setSelectedOption(2)}
          >
            All Day
          </button>
        </div>
        <p className="quiz-note">Interactive on quiz page</p>
      </div>
    </section>
  );
}

export default QuizCTA;
