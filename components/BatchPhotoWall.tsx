"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const BATCH_PHOTOS = [
  "/images/batch_01.jpg",
  "/images/batch_02.jpg",
  "/images/batch_03.jpg",
  "/images/batch_04.jpg",
  "/images/batch_05.jpg",
  "/images/batch_06.jpg",
  "/images/batch_07.jpg",
  "/images/batch_08.jpg",
  "/images/batch_09.jpg",
  "/images/batch_10.jpg",
];

export default function BatchPhotoWall() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 },
    },
  };

  return (
    <div className="space-y-8 py-12 border-t border-slate-200">
      {/* Header */}
      <div className="space-y-2">
        <p className="text-sm font-medium text-slate-500 tracking-wide uppercase">
          Gallery
        </p>
        <h2 className="text-3xl font-light">Batch Memories</h2>
        <p className="text-sm text-slate-600">
          Captured moments from the final semester
        </p>
      </div>

      {/* Photo Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
      >
        {BATCH_PHOTOS.map((photo, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            className="relative overflow-hidden rounded-lg aspect-square bg-slate-100 shadow-md hover:shadow-lg transition group"
          >
            <Image
              src={photo}
              alt={`Batch memory ${idx + 1}`}
              fill
              className="object-cover group-hover:scale-110 transition duration-300"
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Info */}
      <div className="text-sm text-slate-600 border-t border-slate-200 pt-6">
        <p>{BATCH_PHOTOS.length} moments frozen in time</p>
      </div>
    </div>
  );
}
