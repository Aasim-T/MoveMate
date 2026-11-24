import Link from 'next/link';
import { profiles, money } from './content';
import { Action, Brand, Cards, Footer, Heading, Location } from './ui';

export const onboardingScreens = ['welcome', 'account', 'login', 'city', 'lifestyle', 'preferences', 'review'];

const intro = 'A little local knowledge. A lot of possibility.';
const neighbourhoods = [
  ['North-west', 'Anna Nagar', '', 'Residential streets & everyday essentials'],
  ['South', 'Adyar', '', 'Campuses, green spaces & local cafés'],
  ['South-west', 'Velachery', '', 'Connected living near the IT corridor'],
];

function Welcome() {
  return <main className="welcome">
    <div className="location"><Brand /><span className="eyebrow">Illustrative demo</span></div>
    <Heading eyebrow={intro} title="A new city. A little more you." intro="Settle in, find your rhythm and feel at home — with a city companion that gets you." />
    <div className="grid two">
      <section className="hero welcome-card">
        <div><p className="eyebrow">Less lost. More at home.</p>
          <h2>Your city.<br />Your pace.<br />Your people.</h2>
          <p>From finding a room to finding your favourite dosa — MoveMate helps you settle into Chennai, one good choice at a time.</p>
          <Action href="/plan">Plan my Bengaluru move →</Action>
          <p className="small">A thoughtful demo for settling into Chennai.</p>
        </div>
      </section>
      <section className="panel sage welcome-card">
        <p className="eyebrow">Your Chennai, coming together</p><h2>Vanakkam.<br />You belong here.</h2>
        <dl className="neighbourhoods">{[
          ['Anna Nagar', 'A calmer everyday'], ['Adyar', 'Learning, with a sea breeze'],
          ['Velachery', 'Connected city living'], ['Guindy', 'Closer to your workday'], ['T. Nagar', 'Culture around every corner'],
        ].map(([name, note]) => <div key={name}><dt>{name}</dt><dd>{note}</dd></div>)}</dl>
        <Action href="/home">Explore the sample journey</Action>
        <div className="actions"><Action href="/account">Chennai guided demo</Action></div>
      </section>
    </div>
    <section className="welcome-highlights">
      <h2>Not just where to go. How to belong.</h2><p>A little personal context makes a big difference.</p>
      <Cards cards={[
        ['Settle in', 'Start with the essentials', '', 'Discover accommodation, vegetarian food, healthcare and helpful local information.'],
        ['Find your rhythm', 'Make the everyday easier', '', 'Compare commutes and shape a monthly budget around your lifestyle.'],
        ['Feel at home', 'Make room for discovery', '', 'Learn local customs and find neighbourhood favourites.'],
      ]} />
    </section>
    <Footer />
  </main>;
}

function Account({ login }) {
  return <>
    <Heading eyebrow={intro} title={login ? 'Good to see you again.' : 'Make room for your next chapter.'} intro="Your personal city companion starts here." />
    <section className="panel demo-account">
      <h2>{login ? 'Continue with the sample account.' : 'A fresh start, made simple.'}</h2>
      <p className="small">Demo form · Example values are prefilled.</p>
      <dl className="details">
        {!login && <div><dt>Full name</dt><dd className="field">Ananya Sharma</dd></div>}
        <div><dt>Email address</dt><dd className="field">ananya@example.com</dd></div>
        <div><dt>Password</dt><dd className="field" aria-label="Sample password">••••••••••••</dd></div>
      </dl>
      {!login && <p className="small">✓ I agree to the sample terms and privacy notice.</p>}
      <p className="small">Your preferences are used to demonstrate personalisation.</p>
      <div className="stacked-actions">
        <Action primary href={login ? '/home' : '/city'}>{login ? 'Log in to the demo →' : 'Create demo account →'}</Action>
        <Action href={login ? '/account' : '/login'}>{login ? 'Create a demo account' : 'Already a member? Log in'}</Action>
      </div>
    </section>
    <section className="panel sage"><h2>Personal, not intrusive.</h2><p>Use the prefilled examples to explore the prototype.</p></section>
  </>;
}

function City() {
  return <>
    <Heading eyebrow={intro} title="Where will life take you?" intro="One city, thousands of possibilities. Let’s find yours." />
    <div className="city-search"><p className="small">Search a city</p><p className="field">Chennai, Tamil Nadu</p></div>
    <section className="panel sage selected-city">
      <p className="eyebrow">✓ Selected city</p><h2>Chennai</h2>
      <p className="city-intro">Coastal mornings. Filter coffee. A fresh chapter.</p><p className="small">Tamil Nadu, India / Tamil & English / INR ₹</p>
      <Cards cards={neighbourhoods} />
      <p className="small">Also explore Guindy and T. Nagar after setup.</p>
      <Action primary href="/lifestyle">Make Chennai my city →</Action>
    </section>
    <p className="small">This college-project demo focuses on Chennai.</p>
  </>;
}

const questions = {
  lifestyle: {
    step: 1, label: 'Your lifestyle', title: 'First, a little about you.',
    intro: 'A few small details help us make better suggestions.',
    prompt: 'What brings you to Chennai?', description: 'The main journey uses Ananya’s student profile. You can compare all three after setup.',
    rows: Object.values(profiles).map((profile, index) => [
      ['I’m here to study', 'I’m here for work', 'I’m here to travel'][index],
      profile.name + ' · ' + profile.age + ' · ' + ['Vegetarian', 'Guindy office', 'Comfort & accessibility'][index] + ' · ' + money(profile.budget) + '/month',
    ]),
    back: '/city', next: '/preferences', button: 'Continue →',
  },
  preferences: {
    step: 2, label: 'Your preferences', title: 'What makes a city feel like yours?',
    intro: 'A few everyday preferences help shape your sample recommendations.',
    prompt: 'What matters to you day to day?', description: 'Explore the preferences in Ananya’s sample profile.',
    rows: [['Vegetarian meals', 'Affordable meals close to home.'], ['Shared housing', 'A study-friendly room in Adyar.'], ['Public transport', 'Local bus and rail connections.']],
    allSelected: true, back: '/lifestyle', next: '/review', button: 'Continue →',
  },
  review: {
    step: 3, label: 'Your MoveMate', title: 'Make yourself at home.',
    intro: 'Here’s the sample plan for your first chapter in Chennai.',
    prompt: 'Your Chennai, at a glance', description: 'You can compare three sample lifestyles from Home.',
    rows: [['Chennai · Adyar', 'Your selected city and neighbourhood.'], ['Ananya · Student', 'Vegetarian meals, shared housing and public transport.'], ['₹18,000 / month', 'Your sample monthly budget.']],
    allSelected: true, back: '/preferences', next: '/home', button: 'Open my MoveMate →',
  },
};

function Questionnaire({ screen }) {
  const question = questions[screen];
  return <>
    <Heading eyebrow={intro} title={question.title} intro={question.intro} />
    <div className="progress"><div aria-hidden="true">
      {[1, 2, 3].map((step) => <span className={step <= question.step ? 'complete' : undefined} key={step} />)}
    </div><p className="eyebrow">Step {question.step} of 3 · {question.label}</p></div>
    <section className="panel questionnaire">
      <h2>{question.prompt}</h2><p>{question.description}</p>
      <ul className="choice-list">{question.rows.map(([title, description], index) => {
        const selected = question.allSelected || index === 0;
        return <li className={selected ? 'sage' : ''} key={title}>
          <strong>{selected && <span aria-hidden="true">✓ </span>}{title}</strong><p>{description}</p>
        </li>;
      })}</ul>
      <p className="small">Sample selections are prefilled.</p>
      <div className="actions"><Action href={question.back}>← Back</Action><Action primary href={question.next}>{question.button}</Action></div>
    </section>
  </>;
}

export function Onboarding({ screen }) {
  if (screen === 'welcome') return <Welcome />;
  return <div className="onboarding">
    <aside className="onboarding-side">
      <Link href="/welcome"><Brand /></Link>
      <p className="onboarding-lead">A fresh start.<br />A familiar feeling.</p>
      <p>Find your people, your places and your everyday rhythm.</p>
      <ol><li>Your account</li><li>Your city</li><li>Your lifestyle</li><li>Your MoveMate</li></ol>
      <p className="onboarding-note">Built around you.</p>
    </aside>
    <main className="main">
      <Location onboarding />
      <div className="screen-content">
        {screen === 'account' || screen === 'login' ? <Account login={screen === 'login'} />
          : screen === 'city' ? <City /> : <Questionnaire screen={screen} />}
      </div>
      <Footer />
    </main>
  </div>;
}
