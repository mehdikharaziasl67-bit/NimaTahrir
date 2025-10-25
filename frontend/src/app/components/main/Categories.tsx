"use client";

import { motion } from "framer-motion";

interface CategoriesProps {
  categories: string[];
}

const Categories: React.FC<CategoriesProps> = ({ categories }) => {
  return (
    <section className="my-12">
      <h2 className="text-3xl font-bold text-purple-700 mb-8 text-center">
        📚 دسته‌بندی‌ها
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {categories.map((cat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gray-100 h-32 flex items-center justify-center rounded-xl text-lg font-bold cursor-pointer hover:bg-purple-600 hover:text-white transition"
          >
            {cat}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
