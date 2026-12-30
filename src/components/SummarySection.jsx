export default function SummarySection() {
  return (
    <section className="section" id="summary" aria-labelledby="summary-heading" role="region">
      <h2 id="summary-heading">Professional Summary</h2>
      <div className="summary-card">
        <p>
          <strong>Senior Analyst, Data &amp; AI Engineering</strong> at <strong>Rio Tinto</strong>{' '}
          (promoted August 2026 from Graduate Software Engineer). I build enterprise AI systems
          teams can trust: <span className="hl">retrieval and agents people actually use</span>,
          with the <span className="hl">evaluation, tracing, guardrails and cost attribution</span>{' '}
          that make them safe to run.
        </p>
        <p>
          Recent work includes the organisation-level <strong>Bedrock Guardrails baseline</strong>{' '}
          (170/173 validation tests passing), <span className="hl">AI cost and TCO mapping across
          40 AWS accounts</span>, cross-account infrastructure templates, and AgentCore migration
          agents — backed by an <strong>MPhil</strong> in trustworthy, uncertainty-aware medical
          imaging AI, 3 research publications, and a First Class Honours software engineering
          degree from QUT.
        </p>
      </div>
    </section>
  );
}
