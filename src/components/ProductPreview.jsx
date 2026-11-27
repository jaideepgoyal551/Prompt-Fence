import { useState } from 'react'
import { Activity, ArrowUpRight, Boxes, Check, ChevronDown, CircleDot, FileText, LockKeyhole, Search, ShieldCheck, Sparkles } from 'lucide-react'

function BotPreview() {
  const [selected, setSelected] = useState('Review request')
  return (
    <div className="preview-panel bot-preview">
      <div className="preview-window-bar"><span className="window-dots"><i /><i /><i /></span><span>SECURE ASSISTANT</span><span className="preview-live"><i /> LOCAL PREVIEW</span></div>
      <div className="bot-preview-inner">
        <div className="preview-side-rail"><span className="rail-brand"><ShieldCheck size={17} /></span><span className="rail-active"><Activity size={17} /></span><span><FileText size={17} /></span></div>
        <div className="preview-conversation">
          <div className="assistant-intro"><span className="assistant-avatar"><Sparkles size={16} /></span><div><strong>PromptFence assistant</strong><small>Protected conversation preview</small></div></div>
          <div className="chat-bubble chat-user">Can you summarize the access policy for our team?</div>
          <div className="security-check"><span><ShieldCheck size={15} /> SECURITY CHECK</span><b>Low risk <i /></b></div>
          <div className="chat-bubble chat-assistant">I can help with that. For this preview, imagine an answer grounded in your approved policy documents.</div>
          <div className="preview-input"><span>Ask a question...</span><span className="send-button"><ArrowUpRight size={15} /></span></div>
        </div>
        <div className="preview-inspector"><span className="inspector-label">REQUEST STATUS</span><strong><span /> Protected</strong><div className="inspector-rule" /><span className="inspector-label">RISK SIGNAL</span><div className="risk-meter"><i /><i /><i /><i /><i /></div><small>Sample status · not live</small></div>
      </div>
      <div className="preview-demo-actions">
        {['Review request', 'View policy'].map((option) => (
          <button className={selected === option ? 'demo-action-active' : ''} key={option} onClick={() => setSelected(option)} type="button">
            {option === 'Review request' ? <ShieldCheck size={14} /> : <FileText size={14} />} {option}
          </button>
        ))}
        <span>{selected === 'Review request' ? 'Sample request is protected' : 'Policy preview is illustrative'}</span>
      </div>
    </div>
  )
}

function CustomAiPreview() {
  const [active, setActive] = useState('Knowledge')
  return (
    <div className="preview-panel custom-preview">
      <div className="preview-window-bar"><span className="window-dots"><i /><i /><i /></span><span>WORKSPACE BUILDER</span><span className="preview-live"><i /> CONCEPT</span></div>
      <div className="builder-layout">
        <aside className="builder-sidebar"><div className="builder-avatar">N</div><strong>Northstar Co.</strong><small>Workspace preview</small><span className="builder-nav-active"><Boxes size={14} /> Knowledge</span><span><Sparkles size={14} /> Instructions</span><span><LockKeyhole size={14} /> Access</span><div className="builder-sidebar-bottom"><CircleDot size={13} /> Draft workspace</div></aside>
        <div className="builder-content">
          <div className="builder-heading"><div><span className="inspector-label">YOUR AI WORKSPACE</span><h3>Make it yours.</h3></div><button type="button" className="builder-save" onClick={() => setActive('Saved')}><Check size={14} /> {active === 'Saved' ? 'Draft saved' : 'Save draft'}</button></div>
          <div className="builder-tabs">
            {['Knowledge', 'Instructions', 'Access'].map((tab) => <button className={active === tab ? 'builder-tab-active' : ''} key={tab} onClick={() => setActive(tab)} type="button">{tab}</button>)}
          </div>
          {active === 'Instructions' ? (
            <div className="instruction-card"><span className="inspector-label">CUSTOM INSTRUCTIONS</span><p>“Be clear, cite trusted sources, and say when you don’t know.”</p><span className="instruction-edit">Editable concept preview</span></div>
          ) : active === 'Access' ? (
            <div className="instruction-card"><span className="inspector-label">WORKSPACE ACCESS</span><p>Company-only knowledge boundaries, designed into the experience.</p><span className="instruction-edit">Access controls not connected</span></div>
          ) : (
            <div className="knowledge-card"><div className="knowledge-card-top"><span className="file-icon"><FileText size={16} /></span><div><strong>Getting started guide.pdf</strong><small>Knowledge source · illustrative</small></div><span className="file-check"><Check size={13} /></span></div><div className="knowledge-card-top"><span className="file-icon file-icon-violet"><FileText size={16} /></span><div><strong>Product handbook.docx</strong><small>Knowledge source · illustrative</small></div><span className="file-check"><Check size={13} /></span></div><button className="add-source" type="button" onClick={() => setActive('Instructions')}>+ Add a knowledge source</button></div>
          )}
          <div className="builder-footnote"><LockKeyhole size={12} /> A product concept — no files are uploaded or processed.</div>
        </div>
      </div>
    </div>
  )
}

function ProductIntelligencePreview() {
  const [active, setActive] = useState('Overview')
  return (
    <div className="preview-panel product-preview">
      <div className="preview-window-bar"><span className="window-dots"><i /><i /><i /></span><span>PRODUCT INTELLIGENCE</span><span className="preview-live"><i /> SAMPLE DATA</span></div>
      <div className="product-preview-inner">
        <div className="product-preview-head"><div className="device-render"><div className="device-screen"><span /><i /><b /></div><div className="device-base" /></div><div className="product-details"><span className="inspector-label">FEATURED PRODUCT</span><h3>Studio One</h3><span className="product-tag">Wireless audio · sample item</span><p>A considered listening experience, made to fit into the way your day moves.</p><button className="product-option" onClick={() => setActive(active === 'Overview' ? 'Specifications' : 'Overview')} type="button">{active === 'Overview' ? 'View specifications' : 'Back to overview'} <ArrowUpRight size={14} /></button></div></div>
        <div className="product-insight"><span className="insight-icon"><Sparkles size={15} /></span><div><span className="inspector-label">PRODUCT ASSISTANT · CONCEPT</span><p>{active === 'Overview' ? '“What makes this product different?”' : '“Battery life and connectivity details would appear here.”'}</p></div><ChevronDown size={15} className="insight-chevron" /></div>
        <div className="product-preview-footer"><span><i /> GROUNDED IN PRODUCT DETAILS</span><span>Illustrative interface</span></div>
      </div>
    </div>
  )
}

function ThreatPreview() {
  const [filter, setFilter] = useState('All events')
  const events = [
    ['10:42:18', 'Unusual instruction pattern', 'Medium', 'violet'],
    ['10:38:04', 'Sensitive data signal', 'Review', 'orange'],
    ['10:31:52', 'Request safely completed', 'Clear', 'green'],
  ]
  return (
    <div className="preview-panel threat-preview">
      <div className="preview-window-bar"><span className="window-dots"><i /><i /><i /></span><span>SECURITY OBSERVATORY</span><span className="preview-live"><i /> SAMPLE VIEW</span></div>
      <div className="threat-preview-inner">
        <div className="threat-topline"><div><span className="inspector-label">SECURITY OVERVIEW · CONCEPT</span><h3>Signals, in context.</h3></div><button className="filter-button" onClick={() => setFilter(filter === 'All events' ? 'Needs review' : 'All events')} type="button">{filter}<ChevronDown size={14} /></button></div>
        <div className="threat-metrics"><div><span>REQUESTS</span><strong>1,284</strong><small>Illustrative</small></div><div><span>REVIEW QUEUE</span><strong className="metric-orange">03</strong><small>Sample events</small></div><div><span>RISK SIGNALS</span><strong className="metric-violet">08</strong><small>Not live data</small></div></div>
        <div className="event-chart"><div className="chart-label"><span>ACTIVITY OVERVIEW</span><span>LAST 24 HOURS</span></div><div className="chart-bars">{[29, 42, 34, 58, 45, 70, 53, 87, 60, 74, 48, 94, 68, 80, 57, 72, 43, 62, 86, 54, 72, 48, 65, 36].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div><div className="chart-axis"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>NOW</span></div></div>
        <div className="event-table"><div className="event-table-heading"><span>RECENT SIGNALS</span><span>PREVIEW DATA</span></div>{events.filter((event) => filter !== 'Needs review' || event[2] !== 'Clear').map((event) => <div className="event-row" key={event[0]}><span className="event-time">{event[0]}</span><span className={`event-marker event-${event[3]}`} /><span className="event-name">{event[1]}</span><span className={`event-status event-status-${event[3]}`}>{event[2]}</span></div>)}</div>
        <div className="threat-preview-disclaimer"><Search size={12} /> Sample activity only — no monitoring is connected.</div>
      </div>
    </div>
  )
}

export default function ProductPreview({ slug }) {
  if (slug === 'create-custom-ai') return <CustomAiPreview />
  if (slug === 'product-ai') return <ProductIntelligencePreview />
  if (slug === 'theft-detection') return <ThreatPreview />
  return <BotPreview />
}
