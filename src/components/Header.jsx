
import FocusImage from '../assets/FocusImage.jpg'
import ScheduleImage from '../assets/Schedule.png'

export default function Header() {
    return (
        <header className="header">

            <div className="brand">
                <img
                    src={FocusImage}
                    alt="FocusGuard logo"
                    className="logo"
                />

                <div className="brand-info">
                    <h2>FocusGuard</h2>
                </div>
            </div>

            <div className="status">
                <img src={ScheduleImage} alt="" />
                <span>Ready</span>
            </div>

        </header>
    )
}
