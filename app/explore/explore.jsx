import Link from 'next/link';
import { House, UserRound } from 'lucide-react';
import { Brand, route } from '../ui';
import { ExploreMap } from './map';
import './explore.css';

export function Explore({ persona, profile }) {
  return <main id="main" className="explore-shell">
    <header className="explore-header">
      <Link className="explore-brand" href={route('home', persona)} aria-label="MoveMate AI home"><Brand /></Link>
      <nav aria-label="Explore navigation">
        <Link href={route('home', persona)}><House aria-hidden="true" /><span>Home</span></Link>
        <Link href={route('profile', persona)} aria-label={profile.name + '’s profile'}>
          <UserRound aria-hidden="true" /><span>{profile.name}</span>
        </Link>
      </nav>
    </header>
    <ExploreMap persona={persona} />
  </main>;
}
