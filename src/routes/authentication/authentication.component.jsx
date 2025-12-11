// import {
//   signInWithGooglePopup,
//   createUserDocumentFromAuth,
// } from "../../utils/firebase/firebase.utils.js";

import SignUpForm from "../../components/sign-up-form/sign-up-form.component.jsx";
import SignInForm from "../../components/sign-in-form/sign-in-form.component.jsx";
import Button from "../../components/button/button.component.jsx";
import './authentication.styles.scss'

const Authentication = () => {
  // const logGoogleUser = async () => {
  //   const { user } = await signInWithGooglePopup();
  //   console.log(user);
  //   const userDocRef = await createUserDocumentFromAuth(user);
  // };

  return (
    <>
      <div className="authentication-container">
        {/* <h1>Sign In Page</h1> */}
        {/* <Button onClick={logGoogleUser}>Sign In with Google Popup</Button> */}
        <SignInForm />
        <SignUpForm />
      </div>
    </>
  );
};

export default Authentication;
