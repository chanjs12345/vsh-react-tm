import logo from '../../assets/VSH logo white.png';
import styles from '../../css/dashboard.module.css';
import { ThemeSwitcher } from '../theme/themeSwitcher';

export const DashboardHeader = () => {

    return (
        <>
            <div className={styles["dashboard-header"]}>
                <img src={logo} alt="logo" className="dashboard-logo" style={{ maxWidth: "100px" }} />
                <div style={{ display: 'flex', flexDirection: 'row', gap: '10px'}}>
                    <ThemeSwitcher />
                    <button className="logout-button">
                        Logout
                    </button>
                </div>

            </div>
        </>
    );
};