import React from 'react'
import './education.scss'

const HERO_IMAGE = '/images/education-hero.jpg'

const CATEGORIES = [
    {
        id: 1,
        title: "Motor Oil FAQ's & Viscosity Guide",
        text: "FAQ's, viscosities & engine oil guide",
        image: '/images/education-faq.jpg',
        href: '/education/faq',
    },
    {
        id: 2,
        title: 'Oil Change & Maintenance (DIY & Service)',
        text: 'Intervals, filters & maintenance tips',
        image: '/images/education-maintenance.jpg',
        href: '/education/maintenance',
    },
    {
        id: 3,
        title: 'Oil Experts, Tests & Compliance',
        text: 'Industry standards and expert insights',
        image: '/images/education-experts.jpg',
        href: '/education/experts',
    },
]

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

const Education = () => {
    return (
        <main className="education">
            <div className="education__container">
                <nav className="education__breadcrumb" aria-label="Breadcrumb">
                    <a href="/">United States</a>
                    <span className="education__breadcrumb-sep" aria-hidden="true">
                        ›
                    </span>
                    <span aria-current="page">Education</span>
                </nav>

                <section className="education__hero">
                    <img className="education__hero-img" src={HERO_IMAGE} alt="" />
                    <div className="education__hero-title">
                        <h1>Education &amp; Knowledge Hub</h1>
                    </div>
                </section>

                <section className="education__intro">
                    <h2>Everything a car owner should know</h2>

                    <p>
                        Click through these categories for clear, trustworthy and
                        practical information.
                    </p>
                </section>

                <section className="education__grid">
                    {CATEGORIES.map((item, index) => (
                        <a
                            key={item.id}
                            href={item.href}
                            className="card"
                            style={{ '--i': index }}
                        >
                            <div className="card__media">
                                <img src={item.image} alt="" loading="lazy" />
                            </div>

                            <div className="card__body">
                                <h3 className="card__title">{item.title}</h3>
                                <p className="card__text">{item.text}</p>
                                <span className="card__link">
                                    <span className="card__link-label">Read more</span>
                                    <span className="card__arrow">
                                        <ArrowIcon />
                                    </span>
                                </span>
                            </div>
                        </a>
                    ))}
                </section>
            </div>
        </main>
    )
}

export default Education