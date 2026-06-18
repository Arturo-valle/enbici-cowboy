import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { quiz } from '../../data/content';

export function QuizSection() {
  return (
    <section className="section-full p-5 lg:pt-0">
      <div className="bg-bg-light rounded-2xl overflow-hidden p-10 md:p-16 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-text-primary leading-[0.95] mb-6">
          {quiz.heading}
        </h2>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/quiz"
            className="btn-primary btn-primary-on-light"
          >
            {quiz.cta}
            <ArrowRight size={18} />
          </Link>
          <a
            href="https://wa.me/505XXXXXXXX?text=Hola%20Enbici%2C%20necesito%20ayuda%20para%20elegir%20mi%20bici"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost text-text-muted-light"
          >
            {quiz.secondary}
          </a>
        </div>
      </div>
    </section>
  );
}
