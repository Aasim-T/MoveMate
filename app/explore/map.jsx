'use client';

import Link from 'next/link';
import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { BedDouble, Bookmark, Compass, Landmark, Layers2, MapPin, Minus, Plus, Utensils } from 'lucide-react';
import { route } from '../ui';
import { categories, places } from './places';

const icons = { all: Layers2, accommodation: BedDouble, food: Utensils, 'local-culture': Landmark };
const categoryName = Object.fromEntries(categories.map(({ id, label }) => [id, label]));
const zoomLevels = [1, 1.17, 1.34];

function MapContent({ persona, category = 'all', place, updateSelection }) {
  const [zoomIndex, setZoomIndex] = useState(0);
  const zoom = zoomLevels[zoomIndex];
  const visiblePlaces = places.filter((point) => category === 'all' || point.category === category);
  const selected = visiblePlaces.find(({ id }) => id === place) ?? visiblePlaces[0];

  return <>
    <section className="explore-map" aria-labelledby="explore-title">
      <div className="explore-map-art" aria-hidden="true" style={{ transform: `scale(${zoom})` }} />
      <div className="explore-map-top">
        <div className="explore-title">
          <h1 id="explore-title">Explore Chennai</h1>
          <p>Browse sample places by neighbourhood.</p>
        </div>
        <div className="explore-filters" role="group" aria-label="Place categories">
          {categories.map(({ id, label }) => {
            const Icon = icons[id];
            return <button type="button" key={id} aria-pressed={id === category} disabled={!updateSelection}
              onClick={() => {
                if (id !== category) {
                  updateSelection(id, id === 'all' || id === selected.category ? selected.id : null);
                }
              }}>
              <Icon aria-hidden="true" />{label}
            </button>;
          })}
        </div>
      </div>

      {visiblePlaces.map((point) => {
        const Icon = icons[point.category];
        const current = point.id === selected.id;
        const x = 50 + (point.x - 50) * zoom;
        const y = 50 + (point.y - 50) * zoom;
        return <div className="explore-marker" data-selected={current} key={point.id}
          style={{ insetInlineStart: x + '%', insetBlockStart: y + '%' }}>
          <button type="button" aria-label={point.name + ', ' + point.area} aria-pressed={current}
            aria-controls="explore-place" disabled={!updateSelection} onClick={() => updateSelection(category, point.id)}>
            <Icon aria-hidden="true" />
          </button>
          {current && <div className="explore-map-label" data-align={x > 50 ? 'left' : 'right'} aria-hidden="true">
            <strong>{point.name}</strong><span>{point.area}</span>
          </div>}
        </div>;
      })}

      <div className="explore-map-caption"><MapPin aria-hidden="true" /><span>Illustrative map</span></div>
      <div className="explore-zoom" role="group" aria-label="Map zoom">
        <button type="button" aria-label="Zoom in" disabled={!updateSelection || zoomIndex === zoomLevels.length - 1}
          onClick={() => setZoomIndex((index) => Math.min(index + 1, zoomLevels.length - 1))}><Plus aria-hidden="true" /></button>
        <button type="button" aria-label="Zoom out" disabled={!updateSelection || zoomIndex === 0}
          onClick={() => setZoomIndex((index) => Math.max(index - 1, 0))}><Minus aria-hidden="true" /></button>
      </div>
    </section>

    <div className="explore-dock">
      <section id="explore-place" className="explore-place" aria-label="Selected place">
        <div className="explore-place-copy" aria-live="polite" aria-atomic="true">
          <h2>{selected.name}</h2>
          <p className="explore-place-category"><MapPin aria-hidden="true" />{selected.area}, {categoryName[selected.category].toLowerCase()}</p>
          <p>{selected.description}</p>
          <p className="explore-place-detail">{selected.detail.replace(' · sample', '')}</p>
        </div>
        <Link className="explore-primary" href={route(selected.category, persona)}>Open guide</Link>
      </section>

      <section className="explore-index" aria-labelledby="explore-index-title">
        <h2 id="explore-index-title">Places on the map</h2>
        <ul>
          {visiblePlaces.map(({ id, name, area, category: type }) => {
            const Icon = icons[type];
            return <li key={id}><button type="button" aria-pressed={selected.id === id} disabled={!updateSelection}
              onClick={() => updateSelection(category, id)}>
              <Icon aria-hidden="true" />
              <span><strong>{area}</strong><span>{name}</span></span>
            </button></li>;
          })}
        </ul>
      </section>

      <section className="explore-next" aria-labelledby="explore-next-title">
        <h2 id="explore-next-title">Keep exploring</h2>
        <Link href={route('for-you', persona)}><Compass aria-hidden="true" />Recommendations</Link>
        <Link href={route('saved', persona)}><Bookmark aria-hidden="true" />Saved places</Link>
      </section>
    </div>
  </>;
}

function InteractiveMap({ persona }) {
  const params = useSearchParams();
  const requested = params.get('category');
  const category = categories.some(({ id }) => id === requested) ? requested : 'all';

  function updateSelection(nextCategory, nextPlace) {
    const url = new URL(window.location.href);
    if (nextCategory === 'all') url.searchParams.delete('category');
    else url.searchParams.set('category', nextCategory);
    if (nextPlace) url.searchParams.set('place', nextPlace);
    else url.searchParams.delete('place');
    window.history.replaceState(null, '', url);
  }

  return <MapContent persona={persona} category={category} place={params.get('place')} updateSelection={updateSelection} />;
}

export function ExploreMap({ persona }) {
  return <Suspense fallback={<MapContent persona={persona} />}>
    <InteractiveMap persona={persona} />
  </Suspense>;
}
