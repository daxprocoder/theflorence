import { Users, Award, Heart, Clock } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';

function StatCard({ icon: Icon, value, label, suffix = '' }: { icon: any; value: number; label: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const end = value;
    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <div ref={ref} className="text-center group">
      <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#1565c0] to-[#42a5f5] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
        <Icon className="w-8 h-8 text-white" />
      </div>
      <div className="font-['Cormorant_Garamond'] font-bold text-4xl text-[#1565c0] mb-2">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-[#64748b] font-medium">{label}</div>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-y border-[#e3f2fd]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <StatCard icon={Users} value={25000} label="Patients Treated" suffix="+" />
          <StatCard icon={Award} value={15} label="Years Experience" suffix="+" />
          <StatCard icon={Heart} value={98} label="Satisfaction Rate" suffix="%" />
          <StatCard icon={Clock} value={24} label="24/7 Support" suffix="/7" />
        </div>
      </div>
    </section>
  );
}
