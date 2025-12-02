import { useState, useEffect, useRef } from 'react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

/**
 * CountUp animation component
 * Animates numbers from 0 to target value when visible
 *
 * @param {Object} props
 * @param {number|string} props.end - Target number (can include prefix/suffix like "$75,000")
 * @param {number} props.duration - Animation duration in ms
 * @param {string} props.prefix - Text before number (e.g., "$")
 * @param {string} props.suffix - Text after number (e.g., "+", "%")
 * @param {boolean} props.decimals - Number of decimal places
 * @param {string} props.className - Additional CSS classes
 */
function CountUp({
  end,
  duration = 2000,
  prefix = '',
  suffix = '',
  decimals = 0,
  className = '',
  ...props
}) {
  const [count, setCount] = useState(0);
  const [ref, isVisible] = useScrollAnimation({ triggerOnce: true });
  const hasAnimated = useRef(false);

  // Parse the end value if it's a string (e.g., "$75,000+" -> 75000)
  const parseEndValue = () => {
    if (typeof end === 'number') return end;
    const numericString = end.replace(/[^0-9.]/g, '');
    return parseFloat(numericString) || 0;
  };

  const targetValue = parseEndValue();

  // Extract prefix/suffix from string if not provided
  const getPrefix = () => {
    if (prefix) return prefix;
    if (typeof end === 'string') {
      const match = end.match(/^[^0-9]*/);
      return match ? match[0] : '';
    }
    return '';
  };

  const getSuffix = () => {
    if (suffix) return suffix;
    if (typeof end === 'string') {
      const match = end.match(/[^0-9]*$/);
      return match ? match[0] : '';
    }
    return '';
  };

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!isVisible || hasAnimated.current) return;

    // If reduced motion, just set the final value
    if (prefersReducedMotion) {
      setCount(targetValue);
      hasAnimated.current = true;
      return;
    }

    hasAnimated.current = true;

    const startTime = performance.now();
    const startValue = 0;

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function (ease-out cubic)
      const easeOut = 1 - Math.pow(1 - progress, 3);

      const currentValue = startValue + (targetValue - startValue) * easeOut;
      setCount(currentValue);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, targetValue, duration]);

  // Format the number with commas
  const formatNumber = (num) => {
    return num.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  };

  return (
    <span ref={ref} className={className} {...props}>
      {getPrefix()}{formatNumber(count)}{getSuffix()}
    </span>
  );
}

export default CountUp;
