type ClaimSheetProps = { step: number; linked: boolean; onLink?: () => void }

function Box({ label, value, on, className = '' }: { label: string; value: string; on: boolean; className?: string }) {
  return (
    <div className={`box ${className}`}>
      <span className="box-label">{label}</span>
      <span className={`entry ${on ? 'is-on' : ''}`}>{value}</span>
    </div>
  )
}

function Entry({ on, className = '', children }: { on: boolean; className?: string; children: string }) {
  return <span className={on ? className : ''}><span className={`entry ${on ? 'is-on' : ''}`}>{children}</span></span>
}

/** A sample claim that fills in, gets checked and gets paid. All values are invented. */
export default function ClaimSheet({ step, linked, onLink }: ClaimSheetProps) {
  const coded = step >= 1
  const flagged = step === 2 && !linked

  return (
    <div className="claim" data-step={step}>
      <div className="remit" aria-hidden={step < 4}>
        <span className="remit-title">Payer remittance</span>
        <dl>
          <div><dt>Billed</dt><dd>$255.00</dd></div>
          <div><dt>Contract adjustment (CO-45)</dt><dd>$106.80</dd></div>
          <div><dt>Payer paid</dt><dd>$118.56</dd></div>
          <div><dt>Patient owes</dt><dd>$29.64</dd></div>
        </dl>
      </div>
      <div className="sheet">
        <div className="sheet-head"><strong>Health insurance claim</strong><span>Sample data</span></div>
        <div className="boxes">
          <Box className="w3" label="Patient" value="Sample, Pat" on />
          <Box className="w3" label="Date of service" value="12 / 04 / 2026" on />
          <Box className="w6 note" label="Visit note" value="Diabetes and BP follow-up. ECG in office." on />
          <Box className="w3" label="Diagnosis A" value="E11.9  Diabetes" on={coded} />
          <Box className="w3" label="Diagnosis B" value="I10  Hypertension" on={coded} />
        </div>
        <div className="lines">
          <div className="line line-head"><span>Procedure</span><span>Diagnosis</span><span>Charge</span></div>
          <div className="line">
            <Entry on={coded}>99214  Office visit</Entry>
            <Entry on={coded}>A, B</Entry>
            <Entry on={coded}>210.00</Entry>
          </div>
          <div className="line">
            <Entry on={coded}>93000  ECG</Entry>
            {flagged ? (
              <button className="flag" type="button" onClick={onLink}>Add B</button>
            ) : (
              <Entry on={linked && step >= 2} className="is-fixed">B</Entry>
            )}
            <Entry on={coded}>45.00</Entry>
          </div>
        </div>
        <div className="sheet-foot">
          <Box className="w3" label="Total charge" value="$255.00" on={coded} />
          <Box className="w3" label="Claim status" value={step >= 5 ? 'Closed' : step >= 3 ? 'Sent' : 'Not sent'} on />
        </div>
        {step >= 3 && <span key={step >= 5 ? 'paid' : 'sent'} className="stamp">{step >= 5 ? 'Posted' : 'Submitted'}</span>}
        {step === 2 && linked && <span className="scan" />}
      </div>
    </div>
  )
}
