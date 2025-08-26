import {Fragment} from 'react'
import styles from "../../css/loginPage.module.css"
import logo from "../../assets/vsh_logo.png"

export const Login = () =>{
    
    
    const content = (
        <Fragment>
        <img src={logo} alt="logo" style={{ maxWidth: "200px" }} />
        <h4 style={{marginTop:"10px"}}>VSH TaskManager</h4>
            <p className={styles["error-msg"]}></p>
            <form className={styles["login-form"]}>
                <fieldset  className={styles["login-fieldset"]}>
                    <label htmlFor="username">
                        Username:
                    </label>
                    <input
                            id="username"
                            name="username"
                            type="text"
                            required
                        />
                        
                    <label htmlFor="password">
                        Password:
                    </label>
                    <div className={styles["button-container"]}>
                            <input type='password'
                            />
                            <button>
                                show
                            </button>
                        </div>
                </fieldset>
                <button type="submit" value="Login" >Login</button>
            </form>
       </Fragment> 
    )

    return content;

}