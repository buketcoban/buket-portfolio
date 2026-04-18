import { useEffect, useRef, useState } from 'react';
import './TrueFocus.css';

function TrueFocus({
  items = [],
  manualMode = true,
  blurAmount = 5,
  borderColor = '#5227FF',
  glowColor = 'rgba(82, 39, 255, 0.35)',
  animationDuration = 0.5,
  pauseBetweenAnimations = 1,
  selectedIndex = 0,
  onSelect,
}) {
  const [currentIndex, setCurrentIndex] = useState(
    Math.max(0, Math.min(selectedIndex, items.length - 1))
  );
  const [lastActiveIndex, setLastActiveIndex] = useState(null);
  const containerRef = useRef(null);
  const wordRefs = useRef([]);
  const [focusRect, setFocusRect] = useState({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  });

  useEffect(() => {
    if (items.length === 0) return;
    setCurrentIndex(Math.max(0, Math.min(selectedIndex, items.length - 1)));
  }, [items.length, selectedIndex]);

  useEffect(() => {
    if (manualMode || items.length === 0) return undefined;

    const interval = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, (animationDuration + pauseBetweenAnimations) * 1000);

    return () => window.clearInterval(interval);
  }, [manualMode, animationDuration, pauseBetweenAnimations, items.length]);

  useEffect(() => {
    if (currentIndex < 0) return;
    if (!wordRefs.current[currentIndex] || !containerRef.current) return;

    const parentRect = containerRef.current.getBoundingClientRect();
    const activeRect = wordRefs.current[currentIndex].getBoundingClientRect();

    setFocusRect({
      x: activeRect.left - parentRect.left,
      y: activeRect.top - parentRect.top,
      width: activeRect.width,
      height: activeRect.height,
    });
  }, [currentIndex, items]);

  const handleMouseEnter = (index) => {
    if (!manualMode) return;
    setLastActiveIndex(index);
    setCurrentIndex(index);
  };

  const handleMouseLeave = () => {
    if (!manualMode) return;
    setCurrentIndex(lastActiveIndex ?? selectedIndex);
  };

  return (
    <div className="focus-container" ref={containerRef}>
      {items.map((item, index) => {
        const isActive = index === currentIndex;

        return (
          <button
            key={item.id ?? index}
            ref={(el) => {
              wordRefs.current[index] = el;
            }}
            className={`focus-word ${isActive ? 'active' : ''}`}
            style={{
              filter: isActive ? 'blur(0px)' : `blur(${blurAmount}px)`,
              '--border-color': borderColor,
              '--glow-color': glowColor,
              transition: `filter ${animationDuration}s ease, color ${animationDuration}s ease`,
            }}
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={handleMouseLeave}
            onFocus={() => setCurrentIndex(index)}
            onClick={() => {
              setCurrentIndex(index);
              onSelect?.(index);
            }}
            type="button"
          >
            {item.label}
          </button>
        );
      })}

      <div
        className="focus-frame"
        style={{
          transform: `translate(${focusRect.x}px, ${focusRect.y}px)`,
          width: `${focusRect.width}px`,
          height: `${focusRect.height}px`,
          opacity: currentIndex >= 0 ? 1 : 0,
          transition: `transform ${animationDuration}s ease, width ${animationDuration}s ease, height ${animationDuration}s ease, opacity ${animationDuration}s ease`,
          '--border-color': borderColor,
          '--glow-color': glowColor,
        }}
      >
        <span className="corner top-left" />
        <span className="corner top-right" />
        <span className="corner bottom-left" />
        <span className="corner bottom-right" />
      </div>
    </div>
  );
}

export default TrueFocus;
