import React from "react";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

const EventsPage = async ({ params }: Props) => {
  const { slug } = await params;

  return (
    <React.Fragment>
      <main>EventsPage {slug}</main>
    </React.Fragment>
  );
};

export default EventsPage;
