import React, { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import './EducationArticle.scss'
import { getArticle } from '../../static'

const EducationArticle = () => {
    const { categoryId, articleId } = useParams()
    const found = getArticle(categoryId, articleId)

    const [openKey, setOpenKey] = useState(null)

    useEffect(() => {
        window.scrollTo({ top: 0 })
        setOpenKey(null)
    }, [categoryId, articleId])

    if (!found) return <Navigate to="/education" replace />

    const { category, article } = found

    return (
        <main className="edu-shell">
            <div className="container" key={`${categoryId}/${articleId}`}>
                <nav className="edu-breadcrumb" aria-label="Breadcrumb">
                    <Link to="/">Home</Link>
                    <span className="edu-breadcrumb__sep" aria-hidden="true">›</span>
                    <Link to="/education">Education</Link>
                    <span className="edu-breadcrumb__sep" aria-hidden="true">›</span>
                    <Link to={`/education/${category.id}`}>
                        {category.crumb || category.title}
                    </Link>
                    <span className="edu-breadcrumb__sep" aria-hidden="true">›</span>
                    <span aria-current="page">{article.title}</span>
                </nav>

                <h1 className="edu-article__title">{article.title}</h1>

                {article.intro && <p className="edu-article__intro">{article.intro}</p>}

                {article.content?.map((paragraph, i) => (
                    <p className="edu-article__text" key={i}>
                        {paragraph}
                    </p>
                ))}

                {article.sections?.map((section, si) => (
                    <section className="edu-article__section" key={section.title}>
                        <h2 className="edu-article__section-title">{section.title}</h2>

                        <div className="edu-article__faqs">
                            {section.faqs.map((faq, fi) => {
                                const key = `${si}-${fi}`
                                const isOpen = openKey === key

                                return (
                                    <div
                                        key={key}
                                        className={`edu-faq${isOpen ? ' is-open' : ''}`}
                                        style={{ '--i': fi }}
                                    >
                                        <button
                                            type="button"
                                            className="edu-faq__head"
                                            aria-expanded={isOpen}
                                            aria-controls={`faq-${key}`}
                                            onClick={() => setOpenKey(isOpen ? null : key)}
                                        >
                                            <span>{faq.question}</span>
                                            <span className="edu-faq__icon">
                                                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                                                    <path
                                                        d="m6 9 6 6 6-6"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2.2"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    />
                                                </svg>
                                            </span>
                                        </button>

                                        <div className="edu-faq__panel" id={`faq-${key}`} role="region">
                                            <div className="edu-faq__inner">
                                                <p>{faq.answer}</p>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </section>
                ))}

                <Link className="edu-article__back" to={`/education/${category.id}`}>
                    <span aria-hidden="true">←</span> Back to {category.crumb || category.title}
                </Link>
            </div>
        </main>
    )
}

export default EducationArticle