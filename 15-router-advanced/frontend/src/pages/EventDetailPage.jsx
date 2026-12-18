import { redirect, useRouteLoaderData } from 'react-router-dom';
import EventItem from '../components/EventItem';

export default function EventDetailPage() {

  const data = useRouteLoaderData('event-id') // this hook is used to get Specific route data 
  // useLoaderData() => Current route data

  return (
    <EventItem event={data.event} />
  )
}

export async function loader({ request, params }) {
  const id = params?.id;
  const response = await fetch('http://localhost:8080/events/' + id);
  if (!response.ok) {
    throw new Response(JSON.stringify({ message: "Could not fetch events." }), { status: 500 });
  }
  return response;
}

export async function action({ params }) {
  console.log("params==>>", params); // this params wille automaticaly available from url
  const id = params.id;
  const response = await fetch('http://localhost:8080/events/' + id, {
    method: 'DELETE'
  });
  if (!response.ok) {
    throw new Response(JSON.stringify({ message: "Could not delete events." }), { status: 500 });
  }

  return redirect('/events');
}