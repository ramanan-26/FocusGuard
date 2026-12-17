
export default function BlockedWebsites() {
    const websites = [
        'x.com',
        'reddit.com',
        'youtube.com',
        'news.ycombinator.com'
    ]

    return (
        <section className="blocked-section">

            <div className="blocked-heading">
                <h3>Blocked websites</h3>
                <span>4 sites</span>
            </div>

            <div className="add-website">
                <input
                    type="text"
                    placeholder="🌐 Add domain (e.g. instagram)"
                />

                <button>Add site</button>
            </div>

            <div className="website-list">
                {websites.map((site) => (
                    <div className="website-item" key={site}>

                        <span className="website-icon">
                            {site.charAt(0).toUpperCase()}
                        </span>

                        <span className="website-name">
                            {site}
                        </span>

                        <button className="remove-btn">
                            ×
                        </button>

                    </div>
                ))}
            </div>

            <p className="blocked-description">
                Listed websites are blocked across all Chrome
                tabs until your focus session completes.
            </p>

        </section>
    )
}
