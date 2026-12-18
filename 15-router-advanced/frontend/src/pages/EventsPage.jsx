import EventsList from "../components/EventsList";
import { useLoaderData } from "react-router-dom";

export default function EventsPage() {
  const data = useLoaderData(); // it always return the data
  return (
    <>
      <EventsList events={data.events} />
    </>
  );
}


//--- hooks does not work in loader funcitons, becoz it is a normal js function not react component
export async function loader() {
  const response = await fetch('http://localhost:8080/events');
  if (!response.ok) {
    // this error will be available in the global / root level error page 
   
     throw new Response(JSON.stringify({ message: "Could not fetch events." }), {
      status: 500
    }) ;
  }
  else {
    return response // we can directley return response useLoader will handle this extract data field
    /*  const resData = await response.json();
    return resData; */
  }
}