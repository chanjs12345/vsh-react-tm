import logo from '../../assets/VSH logo white.png';
import styles from '../../css/dashboard.module.css';
import { ThemeSwitcher } from '../theme/themeSwitcher';
import { useSendLogoutMutation } from '../../app/apiSlices/authApiSlices';

export const DashboardHeader = () => {
    const [sendLogout, { isLoading }] = useSendLogoutMutation();

    const handleLogout = async () => {
        try {
            await sendLogout().unwrap();
            // If using localStorage, clear it too:
            // localStorage.removeItem("token");
        } catch (err) {
            console.error("Logout failed:", err);
        }
    };

    return (
        <div className={styles["dashboard-header"]}>
            <img src={logo} alt="logo" className="dashboard-logo" style={{ maxWidth: "100px" }} />
            <div style={{ display: 'flex', flexDirection: 'row', gap: '10px'}}>
                {/* <ThemeSwitcher /> */}
                <button 
                    className="logout-button" 
                    onClick={handleLogout} 
                    disabled={isLoading}
                >
                    {isLoading ? "Logging out..." : "Logout"}
                </button>
            </div>
        </div>
    );
};
