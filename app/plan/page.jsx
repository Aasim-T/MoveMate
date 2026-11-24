import { Action, Brand } from '../ui';
import { Planner } from './planner';
import './planner.css';

export const metadata = {
  title: 'Plan your Bengaluru move | MoveMate AI',
  description: 'Get a personalized city guide and a three-day settling plan for Bengaluru.',
};

export default function PlanPage() {
  return <main className="welcome plan-page">
    <header className="plan-header"><Brand /><Action href="/welcome">Back to welcome</Action></header>
    <Planner />
  </main>;
}
