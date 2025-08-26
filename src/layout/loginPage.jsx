import React, {Fragment } from "react";
import { Login } from "../features/auth/login";
import styles from "../css/loginPage.module.css"

export const LoginPage = () => {
    return (
        <Fragment>
            <div className={styles["login-page-div"]}>
                <Login/>
            </div>
        </Fragment>
    );
}