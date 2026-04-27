'use client';

import { useState } from 'react';
import Image, { ImageProps } from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

interface SmartImageProps extends ImageProps {
  containerClassName?: string;
}

export default function SmartImage({ 
  src, 
  alt, 
  containerClassName, 
  className, 
  ...props 
}: SmartImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={cn("relative overflow-hidden", containerClassName)}>
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-10 bg-gray-100"
          >
            <div className="h-full w-full animate-pulse bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 bg-[length:200%_100%]" />
          </motion.div>
        )}
      </AnimatePresence>
      
      <Image
        src={src}
        alt={alt}
        className={cn(
          "transition-all duration-500",
          !isLoaded ? "scale-105 blur-sm" : "scale-100 blur-0",
          className
        )}
        onLoad={() => setIsLoaded(true)}
        referrerPolicy="no-referrer"
        {...props}
      />
    </div>
  );
}
