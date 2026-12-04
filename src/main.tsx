import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { money, monthlyFee, monthlyRepayment, proposedRate, proposedTerms } from './mortgage';
import './styles.css';

function Calculator() {
  const [amount, setAmount] = useState('600000');
  const [rate, setRate] = useState('6');
  const [term, setTerm] = useState<(typeof proposedTerms)[number]>(20);
  const principal = Number(amount);
  const baselineRate = Number(rate);
  const valid = amount !== '' && rate !== '' && principal > 0 && principal <= 10000000 && baselineRate >= 0 && baselineRate <= 30;
  const baseline = monthlyRepayment(principal, baselineRate, 30);
  const proposal = monthlyRepayment(principal, proposedRate, term) + monthlyFee;
  const difference = baseline - proposal;
  const totalDifference = baseline * 360 - proposal * term * 12;

  return <section className="section calculator-section" id="calculator">
    <div className="section-heading">
      <h2>See what a shorter loan could cost.</h2>
      <p>Compare a 30-year loan with our proposed 1% home loan.</p>
    </div>
    <div className="calculator">
      <div className="controls">
        <label>Loan amount (AUD)
          <input type="number" min="1" max="10000000" step="any" value={amount} onChange={(event) => setAmount(event.target.value)} />
        </label>
        <label>30-year loan interest rate (%)
          <input type="number" min="0" max="30" step="any" value={rate} onChange={(event) => setRate(event.target.value)} />
        </label>
        <fieldset>
          <legend>Proposed loan term</legend>
          <div className="terms">
            {proposedTerms.map((years) => <label key={years}>
              <input type="radio" name="calculator-term" checked={years === term} onChange={() => setTerm(years)} />
              <span>{years} years</span>
            </label>)}
          </div>
        </fieldset>
      </div>
      <div className="results" aria-live="polite">
        {valid ? <>
          <div className="comparison">
            <div><span>30-year comparison</span><strong>{money(baseline)}<small>/mo</small></strong><span>{baselineRate}% illustrative interest</span></div>
            <div><span>Proposed {term}-year loan</span><strong>{money(proposal)}<small>/mo</small></strong><span>Includes the {money(monthlyFee)} monthly fee</span></div>
          </div>
          <div className="outcomes">
            <div><strong>{money(difference)}</strong><span>{difference >= 0 ? 'Less per month' : 'More per month'}</span></div>
            <div><strong>{money(totalDifference)}</strong><span>{totalDifference >= 0 ? 'Less paid over the loan' : 'More paid over the loan'}</span></div>
            <div><strong>{30 - term} years</strong><span>Mortgage-free sooner</span></div>
          </div>
        </> : <p>Enter a loan amount from $1 to $10 million and a rate from 0% to 30%.</p>}
      </div>
    </div>
    <p className="fine-print">Illustrative principal-and-interest repayments in AUD. Rates stay constant. The proposed loan includes a $200 fee each month while active. The examples assume no other charges.</p>
  </section>;
}

function FormPreview() {
  const [interest, setInterest] = useState('borrow');
  const [complete, setComplete] = useState(false);
  return <section className="section form-section" id="interest">
    <div className="section-heading">
      <h2>Help shape what comes next.</h2>
      <p>This preview shows how Australians could express interest in a home loan, investing in the proposed fund, or supporting the initiative.</p>
    </div>
    <form autoComplete="off" onSubmit={(event) => { event.preventDefault(); setComplete(true); }}>
      <p className="demo-note" id="preview-note">Demo form. Use example details. Nothing is sent or stored.</p>
      <label>How would you like to participate?
        <select value={interest} onChange={(event) => { setInterest(event.target.value); setComplete(false); }}>
          <option value="borrow">I’m interested in a home loan</option>
          <option value="invest">I’m interested in potentially investing</option>
          <option value="both">I’m interested in both</option>
          <option value="support">I support the initiative</option>
        </select>
      </label>
      {(interest === 'borrow' || interest === 'both') && <>
        <label>Approximately how much do you owe on your current mortgage? (AUD, optional)
          <input type="number" min="0" step="0.01" inputMode="decimal" placeholder="e.g. 350000" />
        </label>
        <label>What loan term would you prefer? (optional)
          <input type="text" placeholder="e.g. 12 years" />
        </label>
      </>}
      {interest !== 'borrow' && <label>
        {interest === 'support'
          ? 'How much might you contribute to support the initiative? (AUD, optional)'
          : 'How much might you invest in the proposed fund? (AUD, optional)'}
        <input type="number" min="0" step="0.01" inputMode="decimal" placeholder="e.g. 2500" />
      </label>}
      <div className="form-row">
        <label>Example first name<input required placeholder="Alex" /></label>
        <label>Example email<input required type="email" placeholder="alex@example.com" /></label>
      </div>
      <label className="check"><input type="checkbox" /> I’d like to receive updates about the initiative.</label>
      <button className="button primary" type="submit" aria-describedby="preview-note">Try demo submission</button>
      <p className="status" role="status">{complete ? 'Demo complete. Your answers were not sent or saved.' : ''}</p>
    </form>
  </section>;
}

function App() {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="header">
      <a className="brand" href="#"><span className="brand-mark" aria-hidden="true">⌂</span><span>People’s Housing<br />Australia</span></a>
      <nav aria-label="Main navigation">
        <a href="#vision">Why change?</a>
        <a href="#how-it-works">How it could work</a>
        <a href="#calculator">Calculator</a>
        <a href="#interest">Form preview</a>
      </nav>
    </header>
    <main id="main">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">People’s Housing Australia</p>
          <h1>Pay less interest.<br />Own your home sooner.</h1>
          <p>Imagine what Australians could build together with community-funded home loans and a target interest rate of 1%.</p>
          <a className="button primary" href="#calculator">Compare loan terms</a>
        </div>
        <div className="hero-image" role="img" aria-label="Illustration of a suburban Australian home surrounded by native greenery" />
      </section>
      <section className="section vision" id="vision">
        <div>
          <h2>Let’s break the cycle of high mortgage interest.</h2>
          <p>Australian households work hard to pay off their homes, while major banks report billions in profits. Commonwealth Bank alone reported $11 billion in cash net profit after tax across its business in the 2026 financial year. <a href="https://www.commbank.com.au/articles/newsroom/2026/10/agm-chair-address.html">CommBank’s 2026 results</a></p>
        </div>
        <div className="vision-statement">
          <h3>More of what we earn could go towards owning our homes.</h3>
          <p>We’re exploring an Australian-owned, member-controlled, not-for-profit lender. Any surplus would go back into the organisation to help more Australians access home loans.</p>
        </div>
      </section>
      <section className="section vision" id="how-it-works">
        <div>
          <h2>How community-funded home loans could work.</h2>
          <p>Australians could put some of their savings to work helping other Australians buy or refinance a home.</p>
          <div className="funding-note">
            <h3>More investment could fund more home loans.</h3>
            <p>Investments of different sizes could add up to a larger pool of capital. The amount available to lend would depend on how much investors commit and how much the fund needs for costs and reserves.</p>
          </div>
        </div>
        <ol className="model">
          <li><strong>Australians pool their investments</strong><p>A proposed regulated housing fund would bring together investments of different sizes. Investors could earn a modest return, and their capital would be at risk.</p></li>
          <li><strong>The fund finances eligible home loans</strong><p>We’re exploring 10-, 15- and 20-year terms, with a target 1% interest rate and a $200 monthly fee while the loan is active.</p></li>
          <li><strong>Interest and fees help cover costs</strong><p>Interest and fees would help cover operations, build reserves and support any investor returns.</p></li>
          <li><strong>Principal can fund the next loan</strong><p>As borrowers repay the amount they borrowed, the fund could reuse available capital for new loans.</p></li>
        </ol>
      </section>
      <Calculator />
      <FormPreview />
    </main>
    <footer>
      <strong>People’s Housing Australia</strong>
      <p>Feasibility project. No loans or investments are currently available. Proposed rates, fees and terms are subject to funding, legal and regulatory assessment.</p>
    </footer>
  </>;
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
