import Link from 'next/link';
import { MessageCircleMore, Search } from 'lucide-react';
import { Explore } from './explore/explore';
import { expenses, guides, money, navigation, profiles, savedCards, transportCards } from './content';
import { Recommendations } from './recommendations';
import { Action, Brand, Cards, Footer, Heading, Hero, Location, route } from './ui';

const mobileLabels = { home: 'Home', explore: 'Explore', saved: 'Saved', 'ai-assistant': 'AI Assistant', profile: 'Profile' };
const mobileIds = ['home', 'explore', 'saved', 'ai-assistant', 'profile'];

function NavigationLink({ id, label, Icon, screen, persona }) {
  return <Link href={route(id, persona)} aria-current={screen === id ? 'page' : undefined}>
    <Icon aria-hidden="true" />
    <span>{label}</span>
  </Link>;
}

function ProfileSwitch({ screen, persona }) {
  return <section className="profile-switch panel sage" aria-label="Compare sample lifestyles">
    <p className="eyebrow">Compare the three sample lifestyles</p>
    <div className="actions">
      {Object.entries(profiles).map(([key, profile]) => <Link key={key}
        href={route(screen, key)} scroll={false}
        className={key === persona ? 'button primary' : 'button'}
        aria-current={key === persona ? 'true' : undefined}>
        {profile.name}{key === persona && <span aria-hidden="true"> ✓</span>}
      </Link>)}
    </div>
    <p className="small">{profiles[persona].priorities}</p>
  </section>;
}

function Home({ persona, profile, go }) {
  return <>
    <Heading eyebrow="Your everyday companion" title={profile.greeting} intro={profile.intro} />
    <ProfileSwitch screen="home" persona={persona} />
    <Link className="ask-search" href={go('ai-assistant')}>
      <Search aria-hidden="true" /><span>What would help you feel at home today?</span>
      <span className="chip">Ask AI</span>
    </Link>
    <Hero eyebrow={profile.role + ' / ' + profile.age} title={profile.title} description={profile.description}
      aside={<div className="hero-budget">
        <p className="eyebrow">Your sample monthly budget</p>
        <strong>{money(profile.budget)}</strong>
        <p className="small">{persona === 'meera' ? '30-day travel budget' : 'Living costs · Chennai'}</p>
        <Action href={go('budget')}>View planner →</Action>
      </div>}>
      <Action href={go('for-you')}>See my recommendations →</Action>
    </Hero>
    <div className="actions"><Action href="/plan">Plan a Bengaluru move</Action></div>
    <h2 className="section-title">What do you need today?</h2>
    <div className="grid shortcuts">
      {navigation.filter(({ shortcut }) => shortcut).map(({ id, shortcut, Icon }) => <Link className="panel" href={go(id)} key={id}>
        <Icon aria-hidden="true" />{shortcut}
      </Link>)}
    </div>
  </>;
}

function ForYou({ persona, profile, go }) {
  return <>
    <Heading eyebrow={'Chennai / Recommendations · ' + profile.role} title="Good finds. Chosen for you."
      intro={'Thoughtful suggestions for ' + profile.audience + ' in Chennai.'} />
    <ProfileSwitch screen="for-you" persona={persona} />
    <Hero eyebrow={'Curated for ' + profile.name} title={profile.title} description={'Matching priorities: ' + profile.matching + '.'}>
      <p className="small">Preset sample recommendations. Confirm availability directly.</p>
    </Hero>
    <Recommendations key={persona} picks={profile.picks} persona={persona} />
    <div className="actions"><Action href={go('explore')}>Explore the Chennai map</Action></div>
    <div className="grid two">
      <section className="panel sage"><h2>Make room in your budget.</h2><p>See how the sample monthly plan adds up.</p><Action href={go('budget')}>View budget planner →</Action></section>
      <section className="panel"><h2>A little help getting started.</h2><p>Find ideas for your first week in Chennai.</p><Action href={go('ai-assistant')}>Ask MoveMate →</Action></section>
    </div>
  </>;
}

function Guide({ guide, label, go }) {
  return <>
    <Heading eyebrow={'Chennai / ' + label} title={guide.title} intro={guide.intro} />
    <Hero eyebrow={guide.eyebrow} title={guide.hero} description={guide.description} />
    <section className="panel display-search" aria-label="Sample search filters">
      <p className="eyebrow">Search · Display only</p>
      <p className="field">{guide.search}</p>
      <div className="chips">{guide.filters.map((filter) => <span className="chip" key={filter}>{filter}</span>)}</div>
      <p className="small">Preset demonstration filters</p>
    </section>
    <h2 className="section-title">Three thoughtful starting points</h2>
    <Cards cards={guide.cards} />
    <section className="panel sage"><h2>{guide.tip}</h2><p>{guide.advice}</p><Action href={go(guide.link[0])}>{guide.link[1]} →</Action></section>
  </>;
}

function Transportation() {
  const journey = [
    ['Anna Nagar Tower', 'Board towards Alandur / St. Thomas Mount.'],
    ['Alandur interchange', 'Change for the Guindy connection. Check station signage.'],
    ['Guindy', 'Plan the last mile before leaving the station.'],
  ];
  return <>
    <Heading eyebrow="Chennai / Transportation" title="Less guessing. More going." intro="Compare sample routes before you step out." />
    <Hero eyebrow="A clearer way across the city" title="Anna Nagar → Guindy" description="A Metro-first sample commute. Check the operator for current routes and fares." />
    <div className="grid two">
      <section className="panel"><p className="eyebrow">From</p><p className="field">Anna Nagar Tower Metro</p></section>
      <section className="panel"><p className="eyebrow">To</p><p className="field">Guindy Metro + office transfer</p></section>
    </div>
    <Cards cards={transportCards} />
    <div className="grid two">
      <section className="panel sage"><h2>Your sample Metro journey</h2>
        <ol className="journey">{journey.map(([title, instruction]) => <li key={title}><strong>{title}</strong><p>{instruction}</p></li>)}</ol>
      </section>
      <section className="panel"><h2>A smoother journey starts before you go.</h2>
        <p>For Meera: check lift operation and assistance with station staff. Consider a pre-arranged cab if transfers are tiring.</p>
        <p>For Arjun: trial the route at office hours. For Ananya: compare daily costs with available passes.</p>
      </section>
    </div>
  </>;
}

function Budget({ go }) {
  const planned = expenses.reduce((sum, [, amount]) => sum + amount, 0);
  const monthly = profiles.ananya.budget;
  return <>
    <Heading eyebrow="Chennai / Monthly budget" title="A city life within your budget." intro="Plan the essentials, then leave a little room to live." />
    <Hero eyebrow="Ananya’s student budget / One month / INR" title="A little planning. A lot more ease." description="A static planning example based on Ananya’s sample expenses." />
    <div className="grid three stats">
      {[
        ['Monthly limit', monthly, 'Sample allowance'],
        ['Planned spending', planned, 'Across six categories'],
        ['Unallocated buffer', monthly - planned, 'Room for the unexpected'],
      ].map(([title, value, note]) => <section className="panel" key={title}>
        <p className="small">{title}</p><h2>{money(value)}</h2><p className="small">{note}</p>
      </section>)}
    </div>
    <div className="grid two">
      <section className="panel"><h2>Your monthly essentials</h2>
        <dl className="expenses">{expenses.map(([label, amount]) => <div key={label}>
          <dt>{label}</dt><dd>{money(amount)}</dd>
          <div className="expense-track" aria-hidden="true"><span style={{ width: Math.min(amount / 8750 * 100, 100) + '%' }} /></div>
        </div>)}</dl>
        <p className="eyebrow">{money(planned)} planned + {money(monthly - planned)} buffer = {money(monthly)}</p>
      </section>
      <section className="panel sage"><h2>Keep the everyday comfortable.</h2>
        <p>Rent is your largest planned cost. Shared accommodation can leave more room for food, study and a safety buffer.</p>
        <p>Compare the full cost of a stay, including utilities, deposits and travel.</p>
        <div className="stacked-actions"><Action primary href={go('accommodation')}>Explore accommodation →</Action>
          <Action href={go('ai-assistant')}>Ask about saving ideas →</Action></div>
        <p className="small">Other sample monthly limits: Arjun ₹45,000, Meera ₹60,000.</p>
      </section>
    </div>
  </>;
}

function Assistant({ go }) {
  return <>
    <Heading eyebrow="Chennai / AI assistant" title="A little help, a lot less overwhelm."
      intro="Ask about settling in, finding your way or making Chennai feel like home." />
    <div className="assistant-layout">
      <section className="panel chat">
        <div className="chat-heading"><h2>MoveMate</h2><span className="eyebrow">Scripted demo</span></div>
        <div className="bubble">Vanakkam! New cities come with a lot of little questions. What can I help you figure out?</div>
        <div className="bubble sage">
          <p className="eyebrow">You / Example question</p>
          <p>I’m a vegetarian student in Adyar. How can I keep my first week affordable?</p>
        </div>
        <div className="bubble">
          <p className="eyebrow">MoveMate / Prewritten answer</p>
          <h3>Start small. Build a few everyday anchors.</h3>
          <ol className="answer">
            <li>Food: try a simple vegetarian meals option; the sample budget is about ₹120 per lunch.</li>
            <li>Travel: compare public transport before committing to daily cabs. Verify routes and fares.</li>
            <li>Stay: compare shared rooms and check what is included in the rent.</li>
            <li>Buffer: Ananya’s sample plan leaves ₹1,500 unallocated each month.</li>
          </ol>
          <p className="small">Prices are illustrative. Confirm real details locally.</p>
          <Action href={go('food')}>Explore vegetarian food →</Action>
        </div>
        <div className="chat-input"><input disabled aria-label="Ask about your new city" placeholder="Ask about your new city..." />
          <p className="smallprint">Input and send are disabled. This is a scripted conversation.</p>
        </div>
      </section>
      <aside className="panel sage chat-guides">
        <h2>A good place to start</h2><p>Explore these guides from the sample conversation.</p>
        <Action href={go('accommodation')}>Find a comfortable stay</Action>
        <Action href={go('transportation')}>Plan a Guindy commute</Action>
        <Action href={go('budget')}>Understand my budget</Action>
        <Action href={go('local-culture')}>Get to know local culture</Action>
        <p className="small">For immediate danger, use your phone to call 112.</p>
        <Action href={go('emergency')}>Emergency information</Action>
      </aside>
    </div>
  </>;
}

function Saved({ go, persona }) {
  return <>
    <Heading eyebrow="Chennai / Saved places" title="The good finds, kept close." intro="An illustrative collection for your first week in Chennai." />
    <Hero eyebrow="Your first-week collection" title="Less searching, more settling in." description="Three pre-saved example ideas. The collection is fixed in this demo." />
    <Cards cards={savedCards} persona={persona} />
    <section className="panel sage"><h2>Your city story is still taking shape.</h2>
      <p>Browse another recommendation set or ask for a little help planning your next step.</p>
      <div className="actions"><Action primary href={go('for-you')}>Back to my recommendations →</Action>
        <Action href={go('ai-assistant')}>Talk to MoveMate</Action></div>
    </section>
  </>;
}

function Emergency({ go }) {
  return <>
    <Heading eyebrow="Chennai / Emergency assistance" title="Help when it matters most." intro="Stay calm. Get somewhere safe. Reach the right help." />
    <Hero warning eyebrow="If there is immediate danger" title="Get to safety. Call 112."
      description="Use your phone’s dialler to call. This demo cannot place calls, detect your location or contact emergency responders." />
    <div className="grid three emergency-cards">
      {[
        ['112', 'Unified emergency', 'Police, fire and ambulance assistance'],
        ['108', 'Ambulance', 'Tamil Nadu emergency medical assistance'],
        ['101', 'Fire & rescue', 'Fire emergencies and rescue assistance'],
      ].map(([number, title, description]) => <section className="panel" key={number}>
        <strong className="emergency-number">{number}</strong><h2>{title}</h2><p>{description}</p>
        <p className="eyebrow">Calls disabled in this prototype</p>
      </section>)}
    </div>
    <div className="grid two">
      <section className="panel sage"><h2>Keep the essentials clear.</h2>
        <ol className="safety-steps"><li>Move away from immediate danger if it is safe.</li><li>Share your exact address and a nearby landmark.</li>
          <li>Follow the emergency operator’s instructions.</li><li>Ask a trusted person nearby to stay with you.</li></ol>
      </section>
      <section className="panel"><h2>Make a small safety plan.</h2>
        <p>Keep a trusted contact, accommodation address, medicines and insurance details accessible. Store sensitive information securely.</p>
        <Action href={go('healthcare')}>Review healthcare planning →</Action>
      </section>
    </div>
    <p className="small">Official emergency resources · <a href="https://www.mha.gov.in/emergency-response-support-system-erss">India’s ERSS</a> · <a href="https://www.tnurbantree.tn.gov.in/chidambaram/important-contacts/">Tamil Nadu emergency contacts</a></p>
  </>;
}

function Profile({ persona, profile }) {
  return <>
    <Heading eyebrow="Chennai / Profile & settings" title="Your city. Your preferences." intro="Fine-tune what MoveMate considers when making suggestions." />
    <Hero eyebrow="Your demonstration account" title={profile.fullName}
      description={profile.role + ' · Chennai · ' + persona + '@example.com'}>
      <p className="small">Static sample account with prefilled details.</p>
    </Hero>
    <div className="grid two">
      <section className="panel"><h2>The things that make it yours</h2>
        <dl className="details">
          {[
            ['Lifestyle', profile.role + ' · Age ' + profile.age],
            ['Diet & budget', profile.diet + ' · ' + money(profile.budget) + ' per month'],
            ['City & neighbourhood', 'Chennai · ' + profile.neighbourhood],
            ['Transport & access', profile.transport],
          ].map(([label, value]) => <div key={label}><dt className="eyebrow">{label}</dt><dd className="field">{value}</dd></div>)}
        </dl>
        <Action href="/lifestyle">Restart sample questionnaire →</Action>
      </section>
      <section className="panel"><h2>A little more control</h2>
        <dl className="settings">
          {[
            ['Language', 'English · Tamil phrases in culture guide'], ['Notifications', 'Off in this demonstration'],
            ['Location access', 'Off'], ['Privacy', 'Sample data only'], ['Accessibility', 'Clear labels and keyboard-accessible controls'],
          ].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
        <Action href="/welcome">Return to welcome</Action>
      </section>
    </div>
    <ProfileSwitch screen="profile" persona={persona} />
  </>;
}

const screens = {
  home: Home, 'for-you': ForYou, transportation: Transportation, budget: Budget,
  'ai-assistant': Assistant, saved: Saved, emergency: Emergency, profile: Profile,
};

export function Dashboard({ screen, persona = 'ananya' }) {
  const go = (id) => route(id, persona);
  const Screen = screens[screen];
  const label = navigation.find(({ id }) => id === screen).label;
  const isExplore = screen === 'explore';
  return <div className={isExplore ? 'dashboard dashboard-explore' : 'dashboard'}>
    <a className="skip" href="#main">Skip to main content</a>
    {isExplore ? <Explore persona={persona} profile={profiles[persona]} /> : <>
    <aside className="sidebar">
      <Link href={go('home')}><Brand /></Link>
      <p className="eyebrow tagline">Your everyday, reimagined</p>
      <nav aria-label="Main navigation">
        {navigation.map((item) => <NavigationLink key={item.id} {...item} screen={screen} persona={persona} />)}
      </nav>
      <div className="sidebar-callout sage">
        <strong>New city, same you.</strong><p className="small">Let’s make it feel familiar.</p>
        <Link href={go('ai-assistant')}><MessageCircleMore aria-hidden="true" />Ask MoveMate</Link>
      </div>
      <p className="smallprint">Chennai demo · Illustrative</p>
    </aside>
    <main id="main" className="main">
      <Location />
      <div className="screen-content">
        {Screen ? <Screen go={go} persona={persona} profile={profiles[persona]} />
          : <Guide guide={guides[screen]} label={label} go={go} />}
      </div>
      <Footer />
    </main>
    </>}
    <nav className="mobile-nav" aria-label="Main navigation">
      {mobileIds.map((id) => {
        const { Icon } = navigation.find((item) => item.id === id);
        return <NavigationLink key={id} id={id} Icon={Icon} label={mobileLabels[id]} screen={screen} persona={persona} />;
      })}
    </nav>
  </div>;
}
