
export default function Main() {
    return (
        <main className="main">

            <div className="timer-heading">
                <h3>Default focus timer</h3>
                <span>Saved as default</span>
            </div>

            <div className="timer">
                <button className="sign-btn">−</button>

                <div className="timer-display">
                    <h1>25:00</h1>
                    <span>minutes</span>
                </div>

                <button className="sign-btn">+</button>
            </div>

            <div className="mins-chip">
                <button>15m</button>
                <button className="active">25m</button>
                <button>45m</button>
                <button>60m</button>
            </div>

            <button id="start-focus">
                ▶ Start focus session
            </button>

        </main>
    )
}
