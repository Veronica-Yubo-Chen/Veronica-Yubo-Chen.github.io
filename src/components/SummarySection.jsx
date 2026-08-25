export default function SummarySection() {
  return (
    <section className="section" id="summary" aria-labelledby="summary-heading" role="region">
      <h2 id="summary-heading">Professional Summary</h2>
      <div className="summary-card">
        <p>
          <strong>AI &amp; Data Engineer</strong> at <strong>Rio Tinto</strong> with{' '}
          <strong>4 delivered rotations</strong> across software engineering, optimisation R&amp;D,
          applied ML / AI engineering, and data &amp; AI platform engineering. Built and productionised{' '}
          <strong>3 internal LLM products</strong> across <strong>Azure</strong> and <strong>AWS</strong> —
          spanning <span className="hl">retrieval-grounded Q&amp;A</span>,{' '}
          <span className="hl">document summarisation</span>, and{' '}
          <span className="hl">agentic workflows</span> — with evaluation, observability, and CI/CD.
        </p>
        <p>
          Current work spans <span className="hl">AWS &amp; Azure platform automation</span>,{' '}
          cloud networking, AI-agent development, CI/CD, and{' '}
          <span className="hl">AI cost observability (FinOps)</span>. Backed by an{' '}
          <strong>MPhil</strong> in uncertainty-aware medical imaging AI, 3 published papers, and a
          First Class Honours software engineering degree, I combine{' '}
          <span className="hl">research rigour with delivery discipline</span> to build systems that are
          measurable, traceable, and maintainable.
        </p>
      </div>
    </section>
  );
}
