import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import CourseCard from './CourseCard';
import SearchBar from './SearchBar';
import FilterPanel from './FilterPanel';
import courses, { categories } from './data/courses';

const levels = ['Beginner', 'Intermediate', 'Advanced'];

export default function Courses() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeLevel, setActiveLevel] = useState('all');

  const filtered = useMemo(() => {
    return courses.filter((course) => {
      const matchesSearch = course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.description.toLowerCase().includes(search.toLowerCase()) ||
        course.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      const matchesCategory = activeCategory === 'all' || course.category === activeCategory;
      const matchesLevel = activeLevel === 'all' || course.level === activeLevel;
      return matchesSearch && matchesCategory && matchesLevel;
    });
  }, [search, activeCategory, activeLevel]);

  return (
    <div className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Explore <span className="gradient-text">Courses</span>
          </h1>
          <p className="text-surface-400 max-w-xl">
            Discover courses crafted by industry experts to help you master new skills
          </p>
        </motion.div>

        <div className="mb-8">
          <SearchBar value={search} onChange={setSearch} />
        </div>

        <div className="mb-8">
          <FilterPanel
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            levels={levels}
            activeLevel={activeLevel}
            onLevelChange={setActiveLevel}
          />
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((course, i) => (
              <CourseCard key={course.id} course={course} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-surface-400 text-lg mb-2">No courses found</p>
            <p className="text-surface-500 text-sm">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
