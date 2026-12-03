import React, { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import './EducationCategory.scss'
import { getCategory } from '../../static'

const ArrowIcon = () => (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path
            d="M5 12h14m0 0-6-6m6 6-6 6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

const EducationCategory = () => {
    const { categoryId } = useParams()
    const category = getCategory(categoryId)

    useEffect(() => {
        window.scrollTo({ top: 0 })
    }, [categoryId])

    if (!category) return <Navigate to="/education" replace />

    const { hero, heroTitle, title, intro, articles } = category

    return (
        <main className="edu-shell">
            <div className="container" key={categoryId}>
                <nav className="edu-breadcrumb" aria-label="Breadcrumb">
                    <Link to="/">Home</Link>
                    <span className="edu-breadcrumb__sep" aria-hidden="true">›</span>
                    <Link to="/education">Education</Link>
                    <span className="edu-breadcrumb__sep" aria-hidden="true">›</span>
                    <span aria-current="page">{category.crumb || title}</span>
                </nav>

                <section className="edu-hero">
                    <img
                        className="edu-hero__img"
                        src={hero}
                        alt=""
                        onError={(e) => (e.currentTarget.style.display = 'none')}
                    />
                    <div className="edu-hero__title">
                        <h1>{heroTitle || title}</h1>
                    </div>
                </section>

                <p className="edu-category__intro">{intro}</p>

                <section
                    className="edu-grid"
                    style={{ '--cols': Math.min(articles.length, 4) }}
                >
                    {articles.map((article, index) => (
                        <Link
                            key={article.id}
                            to={`/education/${categoryId}/${article.id}`}
                            className="edu-card"
                            style={{ '--i': index }}
                        >
                            <div className="edu-card__media">
                                <img
                                    src={article.image}
                                    alt=""
                                    loading="lazy"
                                    onError={(e) => (e.currentTarget.style.display = 'none')}
                                />
                            </div>
                            <div className="edu-card__body">
                                <h3 className="edu-card__title">{article.title}</h3>
                                <p className="edu-card__text">{article.text}</p>
                                <span className="edu-card__link">
                                    <span className="edu-card__link-label">Read more</span>
                                    <span className="edu-card__arrow">
                                        <ArrowIcon />
                                    </span>
                                </span>
                            </div>
                        </Link>
                    ))}
                </section>
            </div>
        </main>
    )
}

export default EducationCategory