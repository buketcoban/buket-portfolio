import { useMemo, useRef, useState } from 'react';
import './Dock.css';

function DockItem({
  item,
  index,
  mouseX,
  distance,
  magnification,
  baseItemSize,
  isHovered,
}) {
  const ref = useRef(null);

  const size = useMemo(() => {
    if (!isHovered || mouseX === Infinity) return baseItemSize;
    const center = ref.current?.offsetLeft + baseItemSize / 2;
    if (center === undefined) return baseItemSize;

    const delta = Math.abs(mouseX - center);
    if (delta >= distance) return baseItemSize;

    const progress = 1 - delta / distance;
    return baseItemSize + (magnification - baseItemSize) * progress;
  }, [baseItemSize, distance, isHovered, magnification, mouseX]);

  const Element = item.href ? 'a' : 'button';
  const elementProps = item.href
    ? {
        href: item.href,
        target: item.external ? '_blank' : undefined,
        rel: item.external ? 'noreferrer noopener' : undefined,
      }
    : {
        type: 'button',
        onClick: item.onClick,
      };

  return (
    <Element
      ref={ref}
      className={`dock-item ${item.className ?? ''}`}
      style={{ width: size, height: size }}
      aria-label={item.label}
      {...elementProps}
    >
      <div className="dock-icon">{item.icon}</div>
      <div className="dock-label">{item.label}</div>
    </Element>
  );
}

export default function Dock({
  items,
  className = '',
  magnification = 70,
  distance = 200,
  panelHeight = 68,
  dockHeight = 256,
  baseItemSize = 50,
}) {
  const [mouseX, setMouseX] = useState(Infinity);
  const [isHovered, setIsHovered] = useState(false);
  const panelRef = useRef(null);

  return (
    <div
      className="dock-outer"
      style={{ minHeight: Math.max(dockHeight, magnification + magnification / 2 + 16) }}
    >
      <div
        ref={panelRef}
        className={`dock-panel ${className}`}
        style={{ height: panelHeight }}
        role="toolbar"
        aria-label="Contact dock"
        onMouseMove={(event) => {
          const rect = panelRef.current?.getBoundingClientRect();
          if (!rect) return;
          setIsHovered(true);
          setMouseX(event.clientX - rect.left);
        }}
        onMouseLeave={() => {
          setIsHovered(false);
          setMouseX(Infinity);
        }}
      >
        {items.map((item, index) => (
          <DockItem
            key={`${item.label}-${index}`}
            item={item}
            index={index}
            mouseX={mouseX}
            distance={distance}
            magnification={magnification}
            baseItemSize={baseItemSize}
            isHovered={isHovered}
          />
        ))}
      </div>
    </div>
  );
}
