import { Armchair, CalendarClock, Droplets, Gauge, Sparkles, SprayCan } from 'lucide-react';
import ServicePage from '@/components/ServicePage';

export default function CarCleaning() {
  return (
    <ServicePage
      serviceId="car-cleaning"
      badge="Doorstep car cleaning across Uttar Pradesh"
      title="A spotless car,"
      highlight="every single day"
      subtitle="A trained car cleaner comes to your home or office parking and keeps your car clean on a daily, weekly or monthly plan. No trips to the car wash, no waiting."
      heroPoints={['Daily, weekly or monthly plans', 'At your home or office parking', 'Verified, regular cleaner', 'Pause or change plan anytime']}
      plansTitle="Choose how often"
      plansSub="Every plan can be adjusted to your car, your parking and your schedule."
      plans={[
        { name: 'Daily', desc: 'Your car cleaned every morning before you leave.', features: ['Exterior wipe-down every day', 'Glass and mirror cleaning', 'Interior dusting', 'Weekly interior vacuum'] },
        { name: 'Weekly', tag: 'Most chosen', highlight: true, desc: 'A thorough clean once or twice a week, the best balance of shine and value.', features: ['Full exterior wash', 'Interior vacuum and dusting', 'Dashboard and door polish', 'Tyre and rim cleaning', 'Glass cleaning inside and out'] },
        { name: 'Monthly', desc: 'A complete deep clean once a month, or a one-time clean before an occasion.', features: ['Foam wash and wipe', 'Deep interior vacuum', 'Seat and mat cleaning', 'Dashboard, console and boot', 'Tyre dressing'] },
      ]}
      note="Plans are monthly subscriptions; a one-time clean is also available. The exact price depends on your city, the size of your car and how often you choose. We confirm it on call before starting."
      includesTitle="What our cleaners take care of"
      includes={[
        { icon: Droplets, title: 'Exterior wash', text: 'Body, roof, bonnet and boot washed and wiped dry without scratches.' },
        { icon: Armchair, title: 'Interior vacuum', text: 'Seats, floor mats and corners vacuumed; dust removed from every surface.' },
        { icon: Gauge, title: 'Dashboard & doors', text: 'Dashboard, console and door panels cleaned and polished.' },
        { icon: Sparkles, title: 'Glass & mirrors', text: 'Windshield, windows and mirrors cleaned inside and out for clear visibility.' },
        { icon: SprayCan, title: 'Tyres & rims', text: 'Tyres and alloys scrubbed, with tyre dressing on deep-clean plans.' },
        { icon: CalendarClock, title: 'Fixed schedule', text: 'Same cleaner at a fixed time, so your car is ready when you need it.' },
      ]}
      steps={[
        ['Choose a plan', 'Pick daily, weekly or monthly and share your address.'],
        ['Confirm on call', 'We confirm the timing, your car type and the price.'],
        ['Cleaner arrives', 'A verified cleaner comes to your parking on schedule.'],
        ['Shine, every time', 'Your car stays clean; pause or change the plan anytime.'],
      ]}
      faqs={[
        ['Do I need to provide water or supplies?', 'Our cleaner brings the cleaning cloths and products. For a full wash we may need access to a water tap; waterless cleaning is used where water is not available.'],
        ['What time does the cleaner come?', 'Usually early morning, so the car is ready before you leave. We fix a time that suits you when we confirm the plan.'],
        ['Can I pause the plan when I am travelling?', 'Yes. Tell us on WhatsApp and we will pause or adjust your plan.'],
        ['Do you clean more than one car?', 'Yes. Choose "More than one car" in the form and we will plan a package for all your cars.'],
        ['Is it available in my city?', 'We take bookings across Uttar Pradesh. Share your city in the form and we will confirm availability.'],
      ]}
      waText="Hello VahanSaarthi, I want a car cleaning plan for my car."
    />
  );
}
