import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Bot,
  FileText,
  LoaderCircle,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react'

const storageKey = 'promptfence.studio.bots'
const apiBase = import.meta.env.VITE_API_URL || ''

function readSavedBots() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]')
    return Array.isArray(saved)
      ? saved.filter((bot) => bot && typeof bot.id === 'string' && typeof bot.accessToken === 'string')
      : []
  } catch {
    return []
  }
}

async function request(path, { token, body, method = 'GET', signal } = {}) {
  const headers = {}
  if (token) headers.Authorization = `Bearer ${token}`
  if (body && !(body instanceof FormData)) headers['Content-Type'] = 'application/json'

  const response = await fetch(`${apiBase}/api${path}`, {
    method,
    headers,
    signal,
    body: body instanceof FormData ? body : body ? JSON.stringify(body) : undefined,
  })
  const result = response.status === 204 ? null : await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(result?.error || 'Request failed. Please try again.')
  }

  return result
}

export default function StudioPage() {
  const [bots, setBots] = useState(readSavedBots)
  const [activeBotId, setActiveBotId] = useState(() => readSavedBots()[0]?.id || '')
  const [activeDetails, setActiveDetails] = useState(null)
  const [messagesByBot, setMessagesByBot] = useState({})
  const [creating, setCreating] = useState(false)
  const [addingKnowledge, setAddingKnowledge] = useState(false)
  const [sending, setSending] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [storageWarning, setStorageWarning] = useState('')
  const chatEndRef = useRef(null)
  const activeBot = useMemo(
    () => bots.find((bot) => bot.id === activeBotId) || null,
    [activeBotId, bots],
  )
  const messages = activeBot ? messagesByBot[activeBot.id] || [] : []

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(bots))
    } catch {
      setStorageWarning('This browser could not save your bot access. Keep this browser data available.')
    }
  }, [bots])

  useEffect(() => {
    setActiveDetails(null)
    if (!activeBot) return undefined

    const controller = new AbortController()
    request(`/bots/${activeBot.id}`, { token: activeBot.accessToken, signal: controller.signal })
      .then(({ bot }) => {
        if (!controller.signal.aborted) setActiveDetails(bot)
      })
      .catch((requestError) => {
        if (requestError.name !== 'AbortError') setError(requestError.message)
      })

    return () => controller.abort()
  }, [activeBot?.id, activeBot?.accessToken])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, sending])

  async function handleCreate(event) {
    event.preventDefault()
    setError('')
    const form = event.currentTarget
    const formData = new FormData(form)
    const files = form.querySelector('input[type="file"]').files

    if (!String(formData.get('knowledge') || '').trim() && !files.length) {
      setError('Add some text or choose a PDF/TXT file as the bot’s knowledge.')
      return
    }

    setCreating(true)

    try {
      const { bot, accessToken } = await request('/bots', { method: 'POST', body: formData })
      const savedBot = { id: bot.id, name: bot.name, accessToken, createdAt: bot.created_at }
      setBots((current) => [savedBot, ...current])
      setActiveBotId(bot.id)
      setActiveDetails(bot)
      setMessagesByBot((current) => ({ ...current, [bot.id]: [] }))
      form.reset()
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setCreating(false)
    }
  }

  async function handleAddKnowledge(event) {
    event.preventDefault()
    if (!activeBot) return

    setError('')
    const form = event.currentTarget
    const formData = new FormData(form)
    const files = form.querySelector('input[type="file"]').files

    if (!String(formData.get('knowledge') || '').trim() && !files.length) {
      setError('Add text or choose a PDF/TXT file first.')
      return
    }

    setAddingKnowledge(true)

    try {
      const result = await request(`/bots/${activeBot.id}/knowledge`, {
        method: 'POST',
        token: activeBot.accessToken,
        body: formData,
      })
      setActiveDetails(result.bot)
      form.reset()
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setAddingKnowledge(false)
    }
  }

  async function handleSend(event) {
    event.preventDefault()
    const question = message.trim()
    if (!question || !activeBot || sending) return

    setError('')
    const previousMessages = messages
    const userMessage = { role: 'user', text: question }
    setMessagesByBot((current) => ({
      ...current,
      [activeBot.id]: [...(current[activeBot.id] || []), userMessage],
    }))
    setMessage('')
    setSending(true)

    try {
      const result = await request(`/bots/${activeBot.id}/chat`, {
        method: 'POST',
        token: activeBot.accessToken,
        body: {
          message: question,
          history: previousMessages
            .filter((item) => item.role === 'user' || item.role === 'model')
            .slice(-8)
            .map(({ role, text }) => ({ role, text })),
        },
      })
      setMessagesByBot((current) => ({
        ...current,
        [activeBot.id]: [
          ...(current[activeBot.id] || []),
          { role: 'model', text: result.answer, sources: result.sources },
        ],
      }))
    } catch (requestError) {
      setMessagesByBot((current) => ({
        ...current,
        [activeBot.id]: [
          ...(current[activeBot.id] || []),
          { role: 'error', text: requestError.message },
        ],
      }))
    } finally {
      setSending(false)
    }
  }

  async function handleDeleteBot() {
    if (!activeBot || !window.confirm(`Delete "${activeBot.name}" and its saved knowledge?`)) return

    setError('')
    try {
      await request(`/bots/${activeBot.id}`, { method: 'DELETE', token: activeBot.accessToken })
      const remaining = bots.filter((bot) => bot.id !== activeBot.id)
      setBots(remaining)
      setActiveBotId(remaining[0]?.id || '')
      setMessagesByBot((current) => {
        const next = { ...current }
        delete next[activeBot.id]
        return next
      })
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  return (
    <main className="studio-page page-shell">
      <header className="studio-heading">
        <span className="eyebrow"><span className="eyebrow-line" /> PROMPTFENCE STUDIO</span>
        <h1>Build an assistant around <span>your knowledge.</span></h1>
        <p>Create a private chatbot, add text or PDF knowledge, and get answers grounded in your sources.</p>
      </header>

      {error && <div className="studio-alert" role="alert">{error}</div>}
      {storageWarning && <div className="studio-alert" role="status">{storageWarning}</div>}

      <div className="studio-layout">
        <aside className="studio-sidebar">
          <details className="studio-card studio-create-card" open={!bots.length}>
            <summary><span><Plus size={16} /> Create a chatbot</span><span className="studio-summary-mark">+</span></summary>
            <form className="studio-form" onSubmit={handleCreate}>
              <label>
                Chatbot name
                <input autoComplete="off" maxLength={80} name="name" placeholder="e.g. Product support" required />
              </label>
              <label>
                Instructions <span className="studio-optional">(optional)</span>
                <textarea maxLength={3000} name="instructions" placeholder="Tell it how to respond, who it helps, and what tone to use." rows={3} />
              </label>
              <label>
                Knowledge text
                <textarea maxLength={80000} name="knowledge" placeholder="Paste FAQs, product details, policies, or other information…" rows={5} />
              </label>
              <label className="studio-file-input">
                <Upload size={15} />
                <span>Choose PDF or TXT files</span>
                <input accept=".pdf,.txt,application/pdf,text/plain" multiple name="files" type="file" />
              </label>
              <p className="studio-form-note">Up to 5 files, 5 MB each. Your files are converted to text for retrieval.</p>
              <button className="button button-primary studio-submit" disabled={creating} type="submit">
                {creating ? <LoaderCircle className="studio-spinner" size={16} /> : <Sparkles size={15} />}
                {creating ? 'Preparing knowledge…' : 'Create chatbot'}
              </button>
            </form>
          </details>

          <section className="studio-card studio-bot-list">
            <div className="studio-card-title">
              <span>Your chatbots</span><span className="studio-count">{bots.length}</span>
            </div>
            {bots.length ? bots.map((bot) => (
              <button
                aria-current={bot.id === activeBotId ? 'page' : undefined}
                className={`studio-bot-item${bot.id === activeBotId ? ' is-active' : ''}`}
                key={bot.id}
                onClick={() => { setActiveBotId(bot.id); setError('') }}
                type="button"
              >
                <span className="studio-bot-icon"><Bot size={17} /></span>
                <span className="studio-bot-name">{bot.name}</span>
              </button>
            )) : <p className="studio-empty-list">Your new chatbot will appear here.</p>}
          </section>

          <div className="studio-privacy-note">
            <ShieldCheck size={16} />
            <span>Bot access is private to this browser. Keep its saved browser data safe.</span>
          </div>
        </aside>

        <section className="studio-card studio-workspace" aria-label="Chatbot workspace">
          {activeBot ? (
            <>
              <header className="studio-workspace-header">
                <div className="studio-active-title">
                  <span className="studio-bot-icon"><Bot size={19} /></span>
                  <div>
                    <h2>{activeDetails?.name || activeBot.name}</h2>
                    <span>{activeDetails ? `${activeDetails.chunkCount} knowledge sections` : 'Loading chatbot…'}</span>
                  </div>
                </div>
                <button aria-label="Delete chatbot" className="studio-icon-button" onClick={handleDeleteBot} title="Delete chatbot" type="button">
                  <Trash2 size={16} />
                </button>
              </header>

              <details className="studio-knowledge-panel">
                <summary><FileText size={15} /> Manage knowledge <span>{activeDetails?.sources?.length || 0} sources</span></summary>
                <div className="studio-knowledge-content">
                  {activeDetails?.sources?.length > 0 && (
                    <ul className="studio-source-list">
                      {activeDetails.sources.map((source) => (
                        <li key={source.id}><FileText size={14} /><span>{source.name}</span></li>
                      ))}
                    </ul>
                  )}
                  <form className="studio-add-knowledge" onSubmit={handleAddKnowledge}>
                    <textarea maxLength={80000} name="knowledge" placeholder="Paste more information to add to this chatbot…" rows={3} />
                    <div className="studio-add-knowledge-actions">
                      <label className="studio-file-input studio-file-compact">
                        <Upload size={14} /><span>Add files</span>
                        <input accept=".pdf,.txt,application/pdf,text/plain" multiple name="files" type="file" />
                      </label>
                      <button className="button button-quiet button-small" disabled={addingKnowledge} type="submit">
                        {addingKnowledge ? <LoaderCircle className="studio-spinner" size={14} /> : <Plus size={14} />}
                        Add knowledge
                      </button>
                    </div>
                  </form>
                </div>
              </details>

              <div className="studio-messages" aria-live="polite">
                {!messages.length && (
                  <div className="studio-welcome">
                    <span className="studio-welcome-icon"><Sparkles size={20} /></span>
                    <h3>Ask your knowledge</h3>
                    <p>Answers are generated with Gemini and grounded in the text or PDF sources you added.</p>
                    <div className="studio-suggestion">“What can you help me with?”</div>
                  </div>
                )}
                {messages.map((item, index) => (
                  <article className={`studio-message studio-message-${item.role}`} key={`${activeBot.id}-${index}`}>
                    {item.role !== 'user' && <span className="studio-message-avatar"><Bot size={15} /></span>}
                    <div className="studio-message-body">
                      <p>{item.text}</p>
                      {item.sources?.length > 0 && (
                        <div className="studio-citations">
                          <span>Sources</span>
                          {item.sources.map((source, sourceIndex) => (
                            <span className="studio-citation" key={`${source.name}-${sourceIndex}`}>{source.name}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                ))}
                {sending && (
                  <div className="studio-typing" role="status"><LoaderCircle className="studio-spinner" size={15} /> Searching sources and drafting a reply…</div>
                )}
                <div ref={chatEndRef} />
              </div>

              <form className="studio-chat-form" onSubmit={handleSend}>
                <textarea
                  aria-label="Message your chatbot"
                  maxLength={4000}
                  onChange={(event) => setMessage(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' && !event.shiftKey) {
                      event.preventDefault()
                      event.currentTarget.form.requestSubmit()
                    }
                  }}
                  placeholder="Ask a question about your sources…"
                  rows={1}
                  value={message}
                />
                <button aria-label="Send message" className="studio-send-button" disabled={!message.trim() || sending} type="submit">
                  {sending ? <LoaderCircle className="studio-spinner" size={17} /> : <Send size={17} />}
                </button>
              </form>
              <p className="studio-disclaimer">Gemini can make mistakes. Check important information against the original sources.</p>
            </>
          ) : (
            <div className="studio-empty-workspace">
              <span className="studio-welcome-icon"><Bot size={22} /></span>
              <h2>Your assistant starts with what you know.</h2>
              <p>Create a chatbot with a name and a text or PDF source to start asking grounded questions.</p>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
