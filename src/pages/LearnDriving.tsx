import { Car, Gauge, MapPinned, ParkingCircle, ShieldCheck, TrafficCone } from 'lucide-react';
import ServicePage from '@/components/ServicePage';

export default function LearnDriving() {
  return (
    <ServicePage
      serviceId="driving-training"
      badge="Learn driving in your own car"
      title="Learn to drive with"
      highlight="confidence"
      subtitle="An experienced, patient driver comes to your home and teaches you to drive in your own car: from first steps to busy roads, parking and highways, at timings that suit you."
      heroPoints={['In your own car, at your home', 'Patient, experienced drivers', 'Flexible morning or evening slots', 'Beginners and nervous drivers welcome']}
      plansTitle="Pick a learning plan"
      plansSub="Daily sessions of about an hour. Choose the plan that fits your current level."
      plans={[
        { name: '7-day plan', desc: 'For people who know the basics and want to build confidence.', features: ['7 sessions of about 1 hour', 'City traffic practice', 'Parking and reversing', 'Tips for daily driving'] },
        { name: '15-day plan', tag: 'Most chosen', highlight: true, desc: 'The right plan for most beginners, from zero to driving on your own.', features: ['15 sessions of about 1 hour', 'Clutch, gears and steering basics', 'Traffic rules and signals', 'Parking, U-turns and reversing', 'Main road and busy-traffic practice'] },
        { name: '30-day plan', desc: 'For complete beginners and nervous drivers who want plenty of practice.', features: ['30 sessions of about 1 hour', 'Everything in the 15-day plan', 'Night driving practice', 'Highway driving practice', 'Extra time on weak areas'] },
      ]}
      note="Training is given in your own car, so a car is required. You need a valid learner's licence to drive on public roads while learning; for the permanent licence, the test is taken at your RTO."
      includesTitle="What you will learn"
      includes={[
        { icon: Car, title: 'Car basics', text: 'Seat and mirror setup, clutch, brake, accelerator, gears and smooth starts.' },
        { icon: Gauge, title: 'Control & steering', text: 'Steering control, turning, lane keeping and smooth gear changes.' },
        { icon: TrafficCone, title: 'Traffic rules', text: 'Signals, signs, right of way and safe overtaking on Indian roads.' },
        { icon: ParkingCircle, title: 'Parking & reversing', text: 'Parallel parking, reverse parking, U-turns and tight spaces.' },
        { icon: MapPinned, title: 'Real roads', text: 'Busy markets, main roads, flyovers and, on longer plans, highways.' },
        { icon: ShieldCheck, title: 'Safe habits', text: 'Defensive driving, night driving tips and what to do in an emergency.' },
      ]}
      steps={[
        ['Book a plan', 'Choose 7, 15 or 30 days and share your address and timing.'],
        ['We confirm on call', 'We match an experienced driver and confirm the price.'],
        ['Learn at home', 'Your trainer comes to your home and you learn in your own car.'],
        ['Drive on your own', 'Practise until you are confident to drive by yourself.'],
      ]}
      faqs={[
        ['Do I need my own car?', 'Yes. Training is given in your own car, so you learn on the car you will actually drive. Manual and automatic cars are both fine.'],
        ['Do I need a licence to start?', "You should have a valid learner's licence to drive on public roads while learning. We can start basics in quiet areas and guide you on the learner's licence."],
        ['Can I choose the timing?', 'Yes. Morning and evening slots are available. We fix a time that suits you when we confirm the plan.'],
        ['I am very nervous about driving. Is this for me?', 'Yes. Our drivers are patient and start slowly, in quiet areas, until you are comfortable with the car.'],
        ['Will you help with the driving test?', 'We help you practise for the test. The driving test itself is taken at your RTO.'],
      ]}
      waText="Hello VahanSaarthi, I want to learn driving in my own car."
    />
  );
}
