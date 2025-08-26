import { Fragment, useState } from 'react';
import styles from "../../css/loginPage.module.css";
import logo from "../../assets/vsh_logo.png";
import { useLoginMutation } from '../../app/apiSlices/authApiSlices.js';
import { useDispatch } from 'react-redux';
import { setCredentials } from './authSlice.js'; 
import { useNavigate } from 'react-router-dom';

export const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const [login, { isLoading, isError, error }] = useLoginMutation();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const userData = await login({ username, password }).unwrap();
            console.log("Login success:", userData);

            dispatch(setCredentials({ accessToken: userData.accessToken }));
            navigate('/dashboard');
        } catch (err) {
            console.error("Login failed:", err);
        }
    };

    return (
        <Fragment>
            <img src={logo} alt="logo" style={{ maxWidth: "200px" }} />
            <h4 style={{ marginTop: "10px" }}>VSH TaskManager</h4>

            {isError && (
                <p className={styles["error-msg"]}>
                    {error?.data?.error || "Login failed"}
                </p>
            )}

            <form className={styles["login-form"]} onSubmit={handleSubmit}>
                <fieldset className={styles["login-fieldset"]}>
                    <label htmlFor="username">Username:</label>
                    <input
                        id="username"
                        name="username"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />

                    <label htmlFor="password">Password:</label>
                    <div className={styles["button-container"]}>
                        <input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <button
                            type="button"
                            onMouseDown={() => setShowPassword(true)}
                            onMouseUp={() => setShowPassword(false)}
                            onMouseLeave={() => setShowPassword(false)}
                        >
                            Show
                        </button>
                    </div>
                </fieldset>
                <button type="submit" value="Login" disabled={isLoading}>
                    {isLoading ? "Logging in..." : "Login"}
                </button>
            </form>
        </Fragment>
    );
};
