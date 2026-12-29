import { useRef } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';

import type { HourlyPoint } from '../types/weather';
import { formatHourLabel } from '../utils/weather';
import { GlassCard } from './GlassCard';
import { WeatherGlyph } from './WeatherGlyph';

interface DragState {
  pointerId: number;
  startX: number;
  startScrollLeft: number;
}

export function HourlyForecast({
  hours,
  limit = 12,
}: {
  hours: HourlyPoint[];
  limit?: number;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<DragState | null>(null);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch' || event.button !== 0) return;
    const el = scrollRef.current;
    if (!el) return;

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: el.scrollLeft,
    };
    el.setPointerCapture(event.pointerId);
    el.classList.add('is-dragging');
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const el = scrollRef.current;
    if (!drag || !el || drag.pointerId !== event.pointerId) return;

    el.scrollLeft = drag.startScrollLeft - (event.clientX - drag.startX);
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const el = scrollRef.current;
    if (!drag || !el || drag.pointerId !== event.pointerId) return;

    dragRef.current = null;
    el.classList.remove('is-dragging');
    if (el.hasPointerCapture(event.pointerId)) {
      el.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <GlassCard className="hourly-card" padded={false}>
      <div
        ref={scrollRef}
        className="hourly-scroll"
        role="group"
        aria-label="Previsão por hora"
        tabIndex={0}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
      >
        {hours.slice(0, limit).map((hour, index) => {
          const active = index === 0;

          return (
            <div className="hourly-item" key={hour.time}>
              <div className="hourly-item__label-wrap">
                <span className={`hourly-item__label${active ? ' hourly-item__label--active' : ''}`}>
                  {active ? 'Agora' : formatHourLabel(hour.time)}
                </span>
                {active && <span className="hourly-item__bar" />}
              </div>
              <WeatherGlyph code={hour.weatherCode} isDay={hour.isDay} size={30} />
              <span className="hourly-item__temp">{Math.round(hour.temperature)}°C</span>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}
