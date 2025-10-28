import EventDownButton from "@/components/event/EventDownButton";
import React from "react";
import { events } from "@/lib/constants";
import EventCard from "@/components/event/EventCard";
const HomePage = async () => {
  return (
    <React.Fragment>
      <main>
        <h1 className="text-center p-2">Home </h1>
        <h4 className="my-3">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsum
          tempora harum laborum laboriosam quae, qui placeat facilis. Nulla,
          itaque odit, nam, minima modi reiciendis voluptas dolorum deleniti
          maxime excepturi rem.
        </h4>
        <EventDownButton />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-20">
          {events?.map((event) => (
            <EventCard key={event?.slug} {...event} />
          ))}
        </div>
      </main>
    </React.Fragment>
  );
};

export default HomePage;
