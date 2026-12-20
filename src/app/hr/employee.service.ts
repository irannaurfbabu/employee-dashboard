import { Injectable } from '@angular/core';
import { Employee } from './employee.model';

const EMPLOYEES: readonly Employee[] = [
  {
    id: 101, name: 'Priya Raman', department: 'Engineering', designation: 'Staff Engineer', rating: 4.8,
    email: 'priya.raman@example.com', phone: '+1 555 0101', location: 'Austin, TX', joinedOn: '2016-03-14',
    manager: 'Daniel Okafor', skills: ['Architecture', 'TypeScript', 'Mentoring'],
    summary: 'Leads the platform rewrite and mentors three engineers across two teams.',
  },
  {
    id: 102, name: 'Daniel Okafor', department: 'Engineering', designation: 'Engineering Manager', rating: 4.5,
    email: 'daniel.okafor@example.com', phone: '+1 555 0102', location: 'Austin, TX', joinedOn: '2014-09-01',
    manager: 'Helena Brandt', skills: ['Hiring', 'Roadmapping', 'Delivery'],
    summary: 'Runs a team of nine and has kept delivery steady through two reorganisations.',
  },
  {
    id: 103, name: 'Meera Nair', department: 'Design', designation: 'Product Designer', rating: 4.2,
    email: 'meera.nair@example.com', phone: '+1 555 0103', location: 'Seattle, WA', joinedOn: '2019-06-24',
    manager: 'Tomas Lindqvist', skills: ['Prototyping', 'Research', 'Accessibility'],
    summary: 'Owns the onboarding flow and runs monthly usability sessions with customers.',
  },
  {
    id: 104, name: 'Tomas Lindqvist', department: 'Design', designation: 'Design Director', rating: 4.7,
    email: 'tomas.lindqvist@example.com', phone: '+1 555 0104', location: 'Seattle, WA', joinedOn: '2013-01-21',
    manager: 'Helena Brandt', skills: ['Brand', 'Design systems', 'Strategy'],
    summary: 'Introduced the shared design system now used by every product team.',
  },
  {
    id: 105, name: 'Aisha Khan', department: 'Sales', designation: 'Account Executive', rating: 3.9,
    email: 'aisha.khan@example.com', phone: '+1 555 0105', location: 'Chicago, IL', joinedOn: '2021-02-08',
    manager: 'Marcus Webb', skills: ['Negotiation', 'CRM', 'Forecasting'],
    summary: 'Closing steadily in the mid-market segment and building a larger pipeline.',
  },
  {
    id: 106, name: 'Marcus Webb', department: 'Sales', designation: 'Sales Lead', rating: 4.6,
    email: 'marcus.webb@example.com', phone: '+1 555 0106', location: 'Chicago, IL', joinedOn: '2015-11-30',
    manager: 'Helena Brandt', skills: ['Coaching', 'Enterprise sales', 'Partnerships'],
    summary: 'Exceeded the annual target for the third year in a row.',
  },
  {
    id: 107, name: 'Sofia Alvarez', department: 'Finance', designation: 'Financial Analyst', rating: 4.5,
    email: 'sofia.alvarez@example.com', phone: '+1 555 0107', location: 'Denver, CO', joinedOn: '2020-08-17',
    manager: 'Grace Liu', skills: ['Modelling', 'Budgeting', 'SQL'],
    summary: 'Delivers the quarterly forecast and the monthly variance reports on time.',
  },
  {
    id: 108, name: 'Kevin Brooks', department: 'Support', designation: 'Support Specialist', rating: 3.6,
    email: 'kevin.brooks@example.com', phone: '+1 555 0108', location: 'Remote', joinedOn: '2022-05-09',
    manager: 'Nora Fischer', skills: ['Troubleshooting', 'Documentation', 'Empathy'],
    summary: 'Handling a growing queue and working on faster first replies.',
  },
  {
    id: 109, name: 'Grace Liu', department: 'Finance', designation: 'Finance Manager', rating: 4.9,
    email: 'grace.liu@example.com', phone: '+1 555 0109', location: 'Denver, CO', joinedOn: '2012-04-02',
    manager: 'Helena Brandt', skills: ['Audit', 'Planning', 'Leadership'],
    summary: 'Led the move to a new billing system with no missed month-end closes.',
  },
  {
    id: 110, name: 'Nora Fischer', department: 'Support', designation: 'Support Manager', rating: 4.1,
    email: 'nora.fischer@example.com', phone: '+1 555 0110', location: 'Remote', joinedOn: '2017-10-23',
    manager: 'Helena Brandt', skills: ['Process design', 'Training', 'Analytics'],
    summary: 'Rebuilt the escalation process and cut average resolution time.',
  },
];

/** Mock data source. Provided in root so any component can receive it through dependency injection. */
@Injectable({ providedIn: 'root' })
export class EmployeeService {
  getEmployees(): Employee[] {
    return EMPLOYEES.map((employee) => ({ ...employee, skills: [...employee.skills] }));
  }

  getEmployeeById(id: number): Employee | undefined {
    return this.getEmployees().find((employee) => employee.id === id);
  }
}
