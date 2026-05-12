import { useState, useEffect } from 'react'
import { Container, Row, Spinner, Alert, Pagination } from 'react-bootstrap'
import ArticleCard from '../components/ArticleCard'
import type { IArticle, IArticleListResponse } from '../interfaces/Article'

const API_BASE = 'https://api.spaceflightnewsapi.net/v4'
const PAGE_SIZE = 12

const HomePage = () => {
  const [articles, setArticles] = useState<IArticle[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [count, setCount] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.ceil(count / PAGE_SIZE)

  const getArticles = (page: number) => {
    const offset = (page - 1) * PAGE_SIZE
    setLoading(true)
    setError(null)

    fetch(`${API_BASE}/articles/?limit=${PAGE_SIZE}&offset=${offset}`)
      .then((response) => {
        if (response.ok) {
          return response.json() as Promise<IArticleListResponse>
        } else {
          throw new Error(response.status.toString())
        }
      })
      .then((data) => {
        setArticles(data.results)
        setCount(data.count)
        setLoading(false)
        window.scrollTo({ top: 0, behavior: 'smooth' })
      })
      .catch((err: Error) => {
        console.log('Errore nel recupero articoli', err)
        setError(err.message)
        setLoading(false)
      })
  }

  useEffect(() => {
    getArticles(currentPage)
  }, [currentPage])

  const getPageNumbers = (): (number | '...')[] => {
    const pages: (number | '...')[] = []
    const delta = 2
    const left = currentPage - delta
    const right = currentPage + delta + 1

    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= left && i < right)) {
        pages.push(i)
      } else if (pages[pages.length - 1] !== '...') {
        pages.push('...')
      }
    }
    return pages
  }

  return (
    <Container fluid className="px-4 py-4">
      {/* Header */}
      <header className="homepage-header text-center mb-5">
        <div className="d-flex align-items-center justify-content-center gap-3 mb-2">
          <span className="header-rocket">🚀</span>
          <h1 className="display-4 fw-bold mb-0">Spaceflight News</h1>
        </div>
        <p className="lead text-muted">Le ultime notizie dal mondo dello spazio</p>
        {!loading && count > 0 && (
          <span className="badge bg-secondary fs-6">
            {count.toLocaleString('it-IT')} articoli disponibili
          </span>
        )}
      </header>

      {/* Error */}
      {error && (
        <Alert variant="danger">
          <strong>Errore:</strong> {error}
        </Alert>
      )}

      {/* Loading */}
      {loading && (
        <div className="text-center py-5">
          <Spinner animation="border" variant="primary" style={{ width: '3rem', height: '3rem' }} />
          <p className="mt-3 text-muted">Caricamento articoli...</p>
        </div>
      )}

      {/* Articles Grid */}
      {!loading && !error && (
        <>
          <Row xs={1} sm={2} md={3} xl={4} className="g-4 mb-5">
            {articles.map((article) => (
              <ArticleCard article={article} key={article.id} />
            ))}
          </Row>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="d-flex justify-content-center flex-column align-items-center">
              <Pagination size="lg" className="flex-wrap justify-content-center">
                <Pagination.Prev
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => p - 1)}
                />

                {getPageNumbers().map((page, idx) =>
                  page === '...' ? (
                    <Pagination.Ellipsis key={`ellipsis-${idx}`} disabled />
                  ) : (
                    <Pagination.Item
                      key={page}
                      active={currentPage === page}
                      onClick={() => setCurrentPage(page as number)}
                    >
                      {page}
                    </Pagination.Item>
                  )
                )}

                <Pagination.Next
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => p + 1)}
                />
              </Pagination>

              <p className="text-muted">
                Pagina {currentPage} di {totalPages}
              </p>
            </div>
          )}
        </>
      )}
    </Container>
  )
}

export default HomePage
