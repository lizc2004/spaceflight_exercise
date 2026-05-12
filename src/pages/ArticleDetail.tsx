import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router'
import { Container, Row, Col, Card, Badge, Button, Spinner, Alert, ListGroup } from 'react-bootstrap'
import type { IArticle } from '../interfaces/Article'

const API_BASE = 'https://api.spaceflightnewsapi.net/v4'

const formatDate = (dateStr: string): string => {
  return new Date(dateStr).toLocaleDateString('it-IT', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const ArticleDetail = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const [article, setArticle] = useState<IArticle | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const getArticle = (articleId: string) => {
    setLoading(true)
    setError(null)

    fetch(`${API_BASE}/articles/${articleId}/`)
      .then((response) => {
        if (response.ok) {
          return response.json() as Promise<IArticle>
        } else {
          throw new Error(response.status.toString())
        }
      })
      .then((data) => {
        setArticle(data)
        setLoading(false)
      })
      .catch((err: Error) => {
        console.log('Errore nel recupero articolo', err)
        setError(err.message)
        setLoading(false)
      })
  }

  useEffect(() => {
    if (id) {
      getArticle(id)
    }
  }, [id])

  return (
    <Container className="py-4" style={{ maxWidth: '860px' }}>
      {/* Back button */}
      <Button variant="outline-secondary" className="mb-4" onClick={() => navigate(-1)}>
        ← Torna agli articoli
      </Button>

      {/* Loading */}
      {loading && (
        <div className="text-center py-5">
          <Spinner animation="border" variant="primary" style={{ width: '3rem', height: '3rem' }} />
          <p className="mt-3 text-muted">Caricamento articolo...</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <Alert variant="danger">
          <strong>Errore:</strong> {error}
        </Alert>
      )}

      {/* Article content */}
      {article && (
        <>
          {/* Hero image */}
          {article.image_url && (
            <Card.Img
              src={article.image_url}
              alt={article.title}
              className="rounded shadow mb-4 detail-hero-img"
              onError={(e) => {
                ;(e.target as HTMLImageElement).style.display = 'none'
              }}
            />
          )}

          {/* Badges */}
          <div className="mb-3 d-flex flex-wrap gap-2">
            <Badge bg="primary" className="fs-6">{article.news_site}</Badge>
            {article.featured && (
              <Badge bg="warning" text="dark" className="fs-6">⭐ Featured</Badge>
            )}
          </div>

          {/* Title */}
          <h1 className="display-6 fw-bold mb-4">{article.title}</h1>

          {/* Meta info card */}
          <Card className="border-0 bg-light mb-4">
            <Card.Body>
              <Row className="g-3">
                <Col sm={6}>
                  <div className="d-flex align-items-start gap-2">
                    <span className="fs-5">📅</span>
                    <div>
                      <div className="fw-semibold small text-uppercase text-muted">Pubblicato il</div>
                      <div>{formatDate(article.published_at)}</div>
                    </div>
                  </div>
                </Col>

                <Col sm={6}>
                  <div className="d-flex align-items-start gap-2">
                    <span className="fs-5">🔄</span>
                    <div>
                      <div className="fw-semibold small text-uppercase text-muted">Aggiornato il</div>
                      <div>{formatDate(article.updated_at)}</div>
                    </div>
                  </div>
                </Col>

                {article.authors.length > 0 && (
                  <Col sm={6}>
                    <div className="d-flex align-items-start gap-2">
                      <span className="fs-5">✍️</span>
                      <div>
                        <div className="fw-semibold small text-uppercase text-muted">
                          {article.authors.length > 1 ? 'Autori' : 'Autore'}
                        </div>
                        <div>
                          {article.authors.map((a, i) => (
                            <span key={i}>
                              {a.name}
                              {i < article.authors.length - 1 && ', '}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Col>
                )}

                <Col sm={6}>
                  <div className="d-flex align-items-start gap-2">
                    <span className="fs-5">🌐</span>
                    <div>
                      <div className="fw-semibold small text-uppercase text-muted">Fonte</div>
                      <div>{article.news_site}</div>
                    </div>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          {/* Summary */}
          <div className="mb-4">
            <h5 className="fw-bold mb-2">📄 Sommario</h5>
            <p className="lead text-muted">{article.summary}</p>
          </div>

          {/* Launches */}
          {article.launches.length > 0 && (
            <div className="mb-4">
              <h5 className="fw-bold mb-2">🚀 Lanci correlati</h5>
              <ListGroup variant="flush">
                {article.launches.map((launch, i) => (
                  <ListGroup.Item key={i} className="px-0">
                    <Badge bg="success" className="me-2">Launch</Badge>
                    <strong>{launch.provider}</strong>
                    <span className="text-muted ms-2 small">ID: {launch.launch_id}</span>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </div>
          )}

          {/* Events */}
          {article.events.length > 0 && (
            <div className="mb-4">
              <h5 className="fw-bold mb-2">📡 Eventi correlati</h5>
              <ListGroup variant="flush">
                {article.events.map((event, i) => (
                  <ListGroup.Item key={i} className="px-0">
                    <Badge bg="info" text="dark" className="me-2">Evento</Badge>
                    <strong>{event.provider}</strong>
                    <span className="text-muted ms-2 small">ID: {event.event_id}</span>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </div>
          )}

          {/* External link */}
          <div className="mt-4 pt-3 border-top">
            <Button
              variant="primary"
              size="lg"
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Leggi l'articolo completo →
            </Button>
          </div>
        </>
      )}
    </Container>
  )
}

export default ArticleDetail
