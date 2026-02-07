import EventCard from '@/components/EventCard';
import ExploreBtn from '@/components/ExploreBtn'
import events from '@/lib/constants';


const page = () => {
  return (
    <section>
      <h1 className='text-center'>Don’t Just Watch. <br /> Join In.</h1>
      <p className='text-center mt-5'>From meetups and workshops to conferences and social gatherings <br />JoinIn helps you find your people and show up where it matters.</p>
      <ExploreBtn />
 
      <div className='mt-20 space-y-7'>
        <h3>Happening Now</h3>
        <p>Trending events people are joining right now.</p>

        <ul className='events'>
          {events.map((event) => (
            <li key={event.title}>
              <EventCard {...event} />
            </li>
          ))}
        </ul>
      </div>

    </section>
  )
}

export default page