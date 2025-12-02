import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

/**
 * ScrollReveal component - wraps children with scroll-triggered animations
 * Uses framer-motion for smooth animations
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - Content to animate
 * @param {string} props.direction - Animation direction: 'up', 'down', 'left', 'right', 'none'
 * @param {number} props.delay - Animation delay in seconds
 * @param {number} props.duration - Animation duration in seconds
 * @param {number} props.distance - Distance to travel in pixels
 * @param {boolean} props.once - Only animate once
 * @param {string} props.className - Additional CSS classes
 */
function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.5,
  distance = 30,
  once = true,
  className = '',
  ...props
}) {
  const [ref, isVisible] = useScrollAnimation({ triggerOnce: once });

  // Define initial position based on direction
  const getInitialPosition = () => {
    switch (direction) {
      case 'up':
        return { opacity: 0, y: distance };
      case 'down':
        return { opacity: 0, y: -distance };
      case 'left':
        return { opacity: 0, x: distance };
      case 'right':
        return { opacity: 0, x: -distance };
      case 'none':
        return { opacity: 0 };
      default:
        return { opacity: 0, y: distance };
    }
  };

  // Define final position
  const getFinalPosition = () => {
    return { opacity: 1, x: 0, y: 0 };
  };

  return (
    <motion.div
      ref={ref}
      initial={getInitialPosition()}
      animate={isVisible ? getFinalPosition() : getInitialPosition()}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1] // Custom easing
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered children animation wrapper
 * Useful for animating lists/grids with sequential delays
 */
function ScrollRevealGroup({
  children,
  staggerDelay = 0.1,
  direction = 'up',
  className = '',
  ...props
}) {
  const [ref, isVisible] = useScrollAnimation({ triggerOnce: true });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay
      }
    }
  };

  const getItemVariants = () => {
    const base = { opacity: 0 };
    const distance = 20;

    switch (direction) {
      case 'up':
        return { hidden: { ...base, y: distance }, visible: { opacity: 1, y: 0 } };
      case 'down':
        return { hidden: { ...base, y: -distance }, visible: { opacity: 1, y: 0 } };
      case 'left':
        return { hidden: { ...base, x: distance }, visible: { opacity: 1, x: 0 } };
      case 'right':
        return { hidden: { ...base, x: -distance }, visible: { opacity: 1, x: 0 } };
      default:
        return { hidden: base, visible: { opacity: 1 } };
    }
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
      className={className}
      {...props}
    >
      {Array.isArray(children)
        ? children.map((child, index) => (
            <motion.div key={index} variants={getItemVariants()}>
              {child}
            </motion.div>
          ))
        : children}
    </motion.div>
  );
}

ScrollReveal.Group = ScrollRevealGroup;

export default ScrollReveal;
