import { CORE_CONCEPTS } from "../data";
import CoreConcepts from "./coreConcepts";
import Section from "./section";

export default function ConceptsSection() {
  return (
    <Section title="Core Concepts" id="core-concepts">
      <ul>
        {CORE_CONCEPTS.map((item) => (
          <CoreConcepts key={item.title} {...item}></CoreConcepts>
        ))}
      </ul>
    </Section>
  );
}
