import React from "react";

import Form from '../src';

// A page to look at the rating with: open it with ?show=<name>.
const shows = {
  stars: { title: "How was your visit?", input: { required: true, labels: { low: "Poor", high: "Excellent" } } },
  hearts: { title: "How much did you like the cake?", input: { shape: "heart", max: 3 } },
  ten: { title: "How would you rate the service?", description: "Ten is the best.", input: { max: 10 } }
};

export default function App() {
  const name = new URLSearchParams(window.location.search).get("show") || "stars";
  const [answer, setAnswer] = React.useState();
  const [sent, setSent] = React.useState(false);

  if (sent) {
    return <Form key="sent" title="Thank you" description={`The answer was ${JSON.stringify(answer)}.`} input={{ value: answer }} controls={[{ title: "Again", action: () => setSent(false) }]} />;
  }

  return <Form key={name} {...(shows[name] || shows.stars)} actionAnswer={(value) => { setAnswer(value); setSent(true); }} />;
}
