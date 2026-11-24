'use client';

import { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import {
  destination, foodOptions, interestOptions, reasons, recommendationCategories,
  sampleProfile, transportOptions, validateProfile,
} from '../../lib/movemate/profile.mjs';

const initial = {
  originCity: '', destinationCity: destination, reason: '', monthlyBudget: '',
  foodPreferences: [], transportPreferences: [], interests: [],
};

const groups = [
  ['foodPreferences', 'Food preferences', foodOptions],
  ['transportPreferences', 'Preferred transport', transportOptions],
  ['interests', 'Interests', interestOptions],
];

const budgetFormat = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

function FieldError({ name, errors }) {
  return errors[name] ? <p className="plan-field-error" id={name + '-error'}>{errors[name]}</p> : null;
}

function Options({ name, legend, options, values, onChange, errors }) {
  function toggle(value) {
    if (values.includes(value)) onChange(name, values.filter((item) => item !== value));
    else if (value === 'flexible') onChange(name, ['flexible']);
    else onChange(name, [...values.filter((item) => item !== 'flexible'), value]);
  }
  return <fieldset className="plan-option-group" aria-describedby={errors[name] ? name + '-error' : undefined}>
    <legend>{legend}</legend>
    <div className="plan-options">
      {Object.entries(options).map(([key, label]) => <label key={key}>
        <input type="checkbox" name={name} value={key} checked={values.includes(key)} onChange={() => toggle(key)} />
        {label}
      </label>)}
    </div>
    <FieldError name={name} errors={errors} />
  </fieldset>;
}

function PlaceLink({ location }) {
  return <a href={location.mapUrl} target="_blank" rel="noopener noreferrer">Open in Maps</a>;
}

function Guide({ result, profile, onRestart }) {
  const categories = Object.entries(recommendationCategories);
  const results = categories.flatMap(([key]) => result[key]);
  const matches = new Map(results.map((entry) => [entry.id, entry]));
  const locations = results.filter(({ location }) => location);
  const heading = useRef(null);
  useEffect(() => { heading.current?.focus(); }, []);

  return <div className="plan-results">
    <section className="hero">
      <div>
        <h1 ref={heading} tabIndex={-1}>Your Bengaluru guide</h1>
        <p>Moving from {profile.originCity} for {reasons[profile.reason].toLowerCase()}. Monthly budget {budgetFormat.format(profile.monthlyBudget)}.</p>
        <p className="small">{result.personalization.mode === 'gemini'
          ? 'Gemini helped rank these curated recommendations.'
          : result.personalization.fallbackReason === 'provider_unavailable'
            ? 'Gemini was unavailable. These results use your preferences and local sources.'
            : 'Ranked from the curated Bengaluru catalog using your preferences.'}</p>
        <button className="button" type="button" onClick={onRestart}>Edit preferences</button>
      </div>
    </section>
    <nav className="actions plan-jump" aria-label="Guide sections">
      {categories.map(([key, title]) => <a key={key} className="button" href={'#' + key}>{title}</a>)}
      <a className="button" href="#locations">Locations</a>
      <a className="button" href="#settling-plan">Three-day plan</a>
    </nav>
    {categories.map(([key, title]) => <section className="plan-section" key={key} id={key}>
      <h2>{title}</h2>
      {!result[key].length && <p>No matching suggestions are available in the curated catalog.</p>}
      <div className="grid three">
        {result[key].map((entry) => <article id={entry.id} className="panel listing plan-card" key={entry.id}>
          <p className="small">{entry.kind === 'verified_place' ? 'Source-checked place' : 'General guidance'}</p>
          <h3>{entry.name}</h3>
          <p>{entry.description}</p>
          <p>{entry.reason}</p>
          {entry.location && <p className="plan-location"><MapPin aria-hidden="true" />{entry.location.address}</p>}
          <div className="plan-links">
            {entry.location && <PlaceLink location={entry.location} />}
            {entry.source && <a href={entry.source.url} target="_blank" rel="noopener noreferrer"
              title={'Source checked ' + entry.source.checkedOn}>View source</a>}
          </div>
        </article>)}
      </div>
    </section>)}
    <section className="panel sage plan-section" id="locations">
      <h2>Locations</h2>
      <p>Use the listed addresses to find these places. Check local details before visiting.</p>
      {locations.length === 0 ? <p>This guide has no source-checked addresses for the selected preferences.</p>
        : <ul className="plan-location-list">
          {locations.map(({ id, name, location }) => <li key={id}><MapPin aria-hidden="true" /><div>
            <strong>{name}</strong><p>{location.address}</p><PlaceLink location={location} />
          </div></li>)}
        </ul>}
    </section>
    <section className="plan-section" id="settling-plan">
      <h2>Your three-day settling plan</h2>
      <div className="grid three">
        {result.settling_plan.map(({ day, title, tasks }) => <article className="panel listing plan-card" key={day}>
          <p className="small">Day {day}</p>
          <h3>{title}</h3>
          <ul className="plan-tasks">{tasks.map(({ text, recommendationId }) => <li key={text}>{text}
            {recommendationId && <a href={'#' + recommendationId}>{matches.get(recommendationId).name}</a>}
          </li>)}</ul>
        </article>)}
      </div>
    </section>
  </div>;
}

export function Planner() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [failure, setFailure] = useState('');
  const [pending, setPending] = useState(false);
  const [guide, setGuide] = useState(null);
  const inFlight = useRef(false);
  const formHeading = useRef(null);

  function change(name, value) {
    setForm((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: undefined }));
  }

  function fillSample() {
    setForm(sampleProfile);
    setErrors({});
    setFailure('');
  }

  async function submit(event) {
    event.preventDefault();
    if (inFlight.current) return;
    setFailure('');
    const { profile, errors: invalid } = validateProfile({ ...form, monthlyBudget: Number(form.monthlyBudget) });
    if (invalid) {
      setErrors(invalid);
      setFailure('Check the highlighted preferences.');
      return;
    }
    inFlight.current = true;
    setErrors({});
    setPending(true);
    try {
      const response = await fetch('/api/recommendations', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(profile),
        signal: AbortSignal.timeout(15000),
      });
      const payload = await response.json();
      if (response.status === 422) {
        setErrors(payload.fields);
        setFailure(payload.error);
      } else if (response.ok) {
        setGuide({ result: payload, profile });
      } else {
        setFailure('We couldn’t generate your guide. Try again.');
      }
    } catch {
      setFailure('We couldn’t reach the guide service. Try again.');
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  }

  function edit() {
    setGuide(null);
    requestAnimationFrame(() => formHeading.current?.focus());
  }

  if (guide) return <Guide {...guide} onRestart={edit} />;
  const fieldProps = (name) => ({
    name, id: name, value: form[name],
    onChange: (event) => change(name, event.target.value),
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? name + '-error' : undefined,
  });

  return <>
    <div className="page-heading plan-heading">
      <h1 ref={formHeading} tabIndex={-1}>Plan your Bengaluru move</h1>
      <p>Tell us how you like to live. Get local recommendations and a plan for your first three days.</p>
    </div>
    <form className="panel plan-form" onSubmit={submit} aria-busy={pending}>
      <h2>Your move</h2>
      <fieldset className="plan-fields" disabled={pending}>
        <div className="grid two">
          <div className="plan-input">
            <label htmlFor="originCity">Where are you moving from?</label>
            <input {...fieldProps('originCity')} maxLength={80} autoComplete="off" required />
            <FieldError name="originCity" errors={errors} />
          </div>
          <div className="plan-input">
            <label htmlFor="destinationCity">Destination city</label>
            <select {...fieldProps('destinationCity')}><option>{destination}</option></select>
            <FieldError name="destinationCity" errors={errors} />
          </div>
          <div className="plan-input">
            <label htmlFor="reason">Reason for moving</label>
            <select {...fieldProps('reason')} required>
              <option value="">Choose a reason</option>
              {Object.entries(reasons).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
            </select>
            <FieldError name="reason" errors={errors} />
          </div>
          <div className="plan-input">
            <label htmlFor="monthlyBudget">Monthly budget (INR)</label>
            <input {...fieldProps('monthlyBudget')} type="number" inputMode="numeric" min={1} max={10000000} step={1} required />
            <FieldError name="monthlyBudget" errors={errors} />
          </div>
        </div>
        {groups.map(([name, legend, options]) => <Options key={name} name={name} legend={legend}
          options={options} values={form[name]} errors={errors} onChange={change} />)}
      </fieldset>
      <p className="small">If Gemini is enabled, your preference selections and budget are sent to Google to rank the guide. MoveMate keeps your guide on this page.</p>
      {failure && <p className="plan-field-error" role="alert">{failure}</p>}
      <div className="actions">
        <button className="button primary" type="submit" disabled={pending}>{pending ? 'Building your guide…' : 'Generate my guide'}</button>
        <button className="button" type="button" onClick={fillSample} disabled={pending}>Use sample profile</button>
      </div>
      {pending && <p className="small" role="status">Matching places and planning your first three days.</p>}
    </form>
  </>;
}
