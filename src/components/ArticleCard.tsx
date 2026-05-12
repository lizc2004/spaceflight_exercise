import { Col, Card, Badge } from 'react-bootstrap'
import { useNavigate } from 'react-router'
import type { IArticle } from '../interfaces/Article'

interface ArticleCardProps {
  article: IArticle
}

const FALLBACK_IMAGE = 'https://placehold.co/400x220?text=No+Image'

const formatDate = (dateStr: string): string => {
  return new Date(dateStr).toLocaleDateString('it-IT', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

const ArticleCard = function (props: ArticleCardProps) {
  const navigate = useNavigate()

  const handleClick = () => {
    navigate(`/article/${props.article.id}`)
  }

  return (
    <Col>
      <Card
        className="h-100 shadow-sm article-card"
        onClick={handleClick}
        style={{ cursor: 'pointer' }}
      >
        <div className="article-card-img-wrapper">
          <Card.Img
            variant="top"
            src={props.article.image_url || FALLBACK_IMAGE}
            className="article-card-img"
            onError={(e) => {
              ;(e.target as HTMLImageElement).src = FALLBACK_IMAGE
            }}
          />
          <Badge bg="primary" className="news-site-badge">
            {props.article.news_site}
          </Badge>
          {props.article.featured && (
            <Badge bg="warning" text="dark" className="featured-badge">
              ⭐ Featured
            </Badge>
          )}
        </div>

        <Card.Body className="d-flex flex-column">
          <Card.Title className="article-title">{props.article.title}</Card.Title>
          <Card.Text className="text-muted small article-summary">
            {props.article.summary}
          </Card.Text>
          <div className="mt-auto d-flex justify-content-between align-items-center">
            <small className="text-muted">📅 {formatDate(props.article.published_at)}</small>
            {props.article.authors.length > 0 && (
              <small className="text-muted">✍️ {props.article.authors[0].name}</small>
            )}
          </div>
        </Card.Body>
      </Card>
    </Col>
  )
}

export default ArticleCard
