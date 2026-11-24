'use client';

import { useState } from 'react';
import { Cards } from './ui';

const filters = [
  { label: 'All suggestions' },
  { label: 'Stays', screen: 'accommodation' },
  { label: 'Food', screen: 'food' },
  { label: 'Getting around', screen: 'transportation' },
];

export function Recommendations({ picks, persona }) {
  const [selected, setSelected] = useState(0);
  const cards = picks.map((pick, index) => [...pick, filters[index + 1].screen]);
  const visible = selected ? [cards[selected - 1]] : cards;
  return <>
    <div className="actions filters" role="group" aria-label="Filter recommendations">
      {filters.map(({ label }, index) => <button className="button" type="button" key={label}
        aria-pressed={selected === index} onClick={() => setSelected(index)}>
        {label}{selected === index && <span aria-hidden="true"> ✓</span>}
      </button>)}
    </div>
    <Cards cards={visible} persona={persona} />
  </>;
}
