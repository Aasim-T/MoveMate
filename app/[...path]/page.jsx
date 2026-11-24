import { notFound } from 'next/navigation';
import { Dashboard } from '../screens';
import { Onboarding, onboardingScreens } from '../onboarding';
import { navigation, profiles } from '../content';

export function generateStaticParams() {
  return [
    ...onboardingScreens.map((screen) => ({ path: [screen] })),
    ...navigation.flatMap(({ id }) => [
      { path: [id] },
      ...Object.keys(profiles).filter((key) => key !== 'ananya').map((key) => ({ path: [id, key] })),
    ]),
  ];
}

export const dynamicParams = false;

export default async function Page({ params }) {
  const { path: [screen, persona, ...rest] } = await params;
  if (rest.length || (persona && !Object.hasOwn(profiles, persona))) notFound();
  if (!persona && onboardingScreens.includes(screen)) return <Onboarding screen={screen} />;
  if (navigation.some(({ id }) => id === screen)) {
    return <Dashboard screen={screen} persona={persona} />;
  }
  notFound();
}
