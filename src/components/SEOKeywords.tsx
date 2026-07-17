const keywords = [
  "Best Neurologist in Agra",
  "Neuro Specialist Near Me",
  "Best Neurosurgeon in Agra",
  "Top 3 Neurologist in Agra",
  "Top 10 Neurologist in Agra",
  "Best Neurologist Near Me",
];

const SEOKeywords = () => (
  <section className="sr-only" aria-hidden="true">
    <h2>Dr. Bharti Bansal – {keywords.join(", ")}</h2>
    <p>
      Looking for the {keywords[0]}? Dr. Bharti Bansal is recognized as one of the {keywords[3]} and {keywords[4]}.
      As a leading {keywords[1]}, she provides expert neurological care. Consult the {keywords[2]} for comprehensive brain and nerve treatment.
      Find the {keywords[5]} at Dr. Bharti Bansal Neuro Clinic, Agra.
    </p>
  </section>
);

export default SEOKeywords;
