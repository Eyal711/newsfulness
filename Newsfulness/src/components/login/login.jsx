import { useState } from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import {
  Box,
  Container,
  Typography,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
} from "@mui/material";
import { LOGIN_ATTEMPT } from "../../hasura/queries/users";
import {
  REGISTER_ATTEMPT,
  UPDATE_PASSWORD_BY_SECURITY_QUESTION,
} from "../../hasura/mutations/users";
import { GET_USER_SECURITY_QUESTION } from "../../hasura/queries/users";
import client from "../../hasura/apolloclient";
import { isEmpty } from "ramda";
import { securityQuestions } from "./securityQuestions";

const classes = {
  dialog: {
    backgroundColor: "#f0f0f0",
    padding: "20px",
    borderRadius: "10px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    width: "100%",
    maxWidth: "400px",
    minHeight: "250px",
    position: "relative",
    boxShadow: "0px 0px 10px rgba(0,0,0,0.1)",
  },
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    zIndex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  heading: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginBottom: 2,
  },
  headingText: {
    paddingTop: 1,
    paddingBottom: 2,
  },
  formContainer: {
    mt: 1,
    display: "flex",
    flexDirection: "column",
    width: "100%",
    gap: 2,
  },
  credentialsField: {
    width: "100%",
  },
  submitButton: {
    mt: 2,
  },
  errorText: {
    color: "error.main",
    align: "center",
  },
  switchButton: {
    marginTop: 2,
  },
  forgotPasswordButton: {
    mt: 1,
    fontSize: "0.8rem",
    alignSelf: "flex-end",
  },
};

const LoginDialog = ({
  loginDialogOpen,
  setLoginDialogOpen,
  setUserDetails,
}) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [securityQuestion, setSecurityQuestion] = useState("");
  const [securityAnswer, setSecurityAnswer] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [registerError, setRegisterError] = useState("");
  const [forgotPasswordError, setForgotPasswordError] = useState("");
  const [forgotPasswordSuccess, setForgotPasswordSuccess] = useState("");
  const [userSecurityQuestion, setUserSecurityQuestion] = useState("");

  const resetForm = () => {
    setUsername("");
    setPassword("");
    setConfirmPassword("");
    setSecurityQuestion("");
    setSecurityAnswer("");
    setNewPassword("");
    setConfirmNewPassword("");
    setLoginError("");
    setRegisterError("");
    setForgotPasswordError("");
    setForgotPasswordSuccess("");
    setUserSecurityQuestion("");
  };

  const handleLoginSubmit = async (event) => {
    event.preventDefault();
    setLoginError("");

    try {
      const { data } = await client.query({
        query: LOGIN_ATTEMPT,
        variables: { username: username, password: password },
      });

      if (isEmpty(data.users)) {
        setLoginError("Sign in failed, check your credentials");
      } else {
        setUserDetails(data.users[0]);
        setLoginDialogOpen(false);
        resetForm();
      }
    } catch (error) {
      setLoginError("An error occurred during sign in.");
    }
  };

  const handleRegisterSubmit = async (event) => {
    event.preventDefault();
    setRegisterError("");

    if (password !== confirmPassword) {
      setRegisterError("Passwords do not match");
      return;
    }
    if (!securityQuestion || !securityAnswer) {
      setRegisterError(
        "Please select a security question and provide an answer."
      );
      return;
    }

    try {
      const { data } = await client.mutate({
        mutation: REGISTER_ATTEMPT,
        variables: {
          username: username,
          password: password,
          security_question: securityQuestion,
          security_question_answer: securityAnswer,
        },
      });
      if (data?.insert_users_one) {
        setUserDetails(data.insert_users_one);
        setLoginDialogOpen(false);
        resetForm();
      } else {
        setRegisterError("Registration failed. Please try again.");
      }
    } catch (error) {
      if (
        error.graphQLErrors &&
        error.graphQLErrors.some(
          (err) =>
            err.extensions?.code === "constraint-violation" &&
            err.message.includes("Uniqueness violation")
        )
      ) {
        setRegisterError("The username is already taken.");
      } else {
        setRegisterError("An error occurred during registration.");
      }
    }
  };

  const handleForgotPasswordInitiate = async () => {
    setForgotPasswordError("");
    setForgotPasswordSuccess("");
    if (!username) {
      setForgotPasswordError(
        "Please enter your username to reset your password."
      );
      return;
    }

    try {
      const { data } = await client.query({
        query: GET_USER_SECURITY_QUESTION,
        variables: { username: username },
      });

      if (isEmpty(data.users) || !data.users[0].security_question) {
        setForgotPasswordError(
          "Username not found or no security question set."
        );
      } else {
        setUserSecurityQuestion(data.users[0].security_question);
        setSecurityAnswer("");
      }
    } catch (error) {
      setForgotPasswordError(
        "An error occurred while fetching security question."
      );
    }
  };

  const handleChangePassword = async (event) => {
    event.preventDefault();
    setForgotPasswordError("");
    setForgotPasswordSuccess("");

    if (newPassword !== confirmNewPassword) {
      setForgotPasswordError("New passwords do not match.");
      return;
    }

    try {
      const { data } = await client.mutate({
        mutation: UPDATE_PASSWORD_BY_SECURITY_QUESTION,
        variables: {
          username: username,
          security_question_answer: securityAnswer,
          new_password: newPassword,
        },
      });

      if (data?.update_users?.returning.length > 0) {
        setForgotPasswordSuccess(
          "Password updated successfully! You can now sign in with your new password."
        );
      } else {
        setForgotPasswordError(
          "Incorrect security answer or username. Please try again."
        );
      }
    } catch (error) {
      setForgotPasswordError("An error occurred while changing password.");
    }
  };

  const closeDialog = (event) => {
    if (event.target === event.currentTarget) {
      setLoginDialogOpen(false);
      setIsRegistering(false);
      setIsForgotPassword(false);
      resetForm();
    }
  };

  const switchToRegister = () => {
    setIsRegistering(true);
    setIsForgotPassword(false);
    resetForm();
  };

  const switchToLogin = () => {
    setIsRegistering(false);
    setIsForgotPassword(false);
    resetForm();
  };

  const handleForgotPasswordClick = () => {
    setIsForgotPassword(true);
    setIsRegistering(false);
    resetForm();
  };

  const renderLoginForm = () => (
    <>
      <TextField
        label="Username"
        variant="outlined"
        required
        sx={classes.credentialsField}
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <TextField
        label="Password"
        type="password"
        variant="outlined"
        required
        sx={classes.credentialsField}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      {loginError && (
        <Typography sx={classes.errorText}>{loginError}</Typography>
      )}
      <Button
        type="submit"
        variant="contained"
        fullWidth
        sx={classes.submitButton}
      >
        Sign In
      </Button>
      <Button
        onClick={handleForgotPasswordClick}
        fullWidth
        sx={classes.forgotPasswordButton}
      >
        Forgot Password?
      </Button>
      <Button onClick={switchToRegister} fullWidth sx={classes.switchButton}>
        Don't have an account? Register
      </Button>
    </>
  );

  const renderRegisterForm = () => (
    <>
      <TextField
        label="Username"
        variant="outlined"
        required
        sx={classes.credentialsField}
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <TextField
        label="Password"
        type="password"
        variant="outlined"
        required
        sx={classes.credentialsField}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <TextField
        label="Confirm Password"
        type="password"
        variant="outlined"
        required
        sx={classes.credentialsField}
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
      />
      <FormControl fullWidth sx={classes.credentialsField}>
        <InputLabel id="security-question-label">Security Question</InputLabel>
        <Select
          labelId="security-question-label"
          value={securityQuestion}
          label="Security Question"
          onChange={(e) => setSecurityQuestion(e.target.value)}
          required
        >
          {securityQuestions.map((question, index) => (
            <MenuItem key={index} value={question}>
              {question}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <TextField
        label="Security Answer"
        variant="outlined"
        required
        sx={classes.credentialsField}
        value={securityAnswer}
        onChange={(e) => setSecurityAnswer(e.target.value)}
      />
      {registerError && (
        <Typography sx={classes.errorText}>{registerError}</Typography>
      )}
      <Button
        type="submit"
        variant="contained"
        fullWidth
        sx={classes.submitButton}
      >
        Register
      </Button>
      <Button onClick={switchToLogin} fullWidth sx={classes.switchButton}>
        Already have an account? Sign In
      </Button>
    </>
  );

  const renderForgotPasswordForm = () => (
    <>
      {!userSecurityQuestion ? (
        <>
          <TextField
            label="Username"
            variant="outlined"
            required
            sx={classes.credentialsField}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          {forgotPasswordError && (
            <Typography sx={classes.errorText}>
              {forgotPasswordError}
            </Typography>
          )}
          <Button
            onClick={handleForgotPasswordInitiate}
            variant="contained"
            fullWidth
            sx={classes.submitButton}
          >
            Find Security Question
          </Button>
        </>
      ) : (
        <>
          <Typography variant="subtitle1" sx={{ mt: 2 }}>
            Your security question:
          </Typography>
          <Typography variant="body1" sx={{ fontWeight: "bold" }}>
            {userSecurityQuestion}
          </Typography>
          <TextField
            label="Your Answer"
            variant="outlined"
            required
            sx={classes.credentialsField}
            value={securityAnswer}
            onChange={(e) => setSecurityAnswer(e.target.value)}
          />
          <TextField
            label="New Password"
            type="password"
            variant="outlined"
            required
            sx={classes.credentialsField}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
          <TextField
            label="Confirm New Password"
            type="password"
            variant="outlined"
            required
            sx={classes.credentialsField}
            value={confirmNewPassword}
            onChange={(e) => setConfirmNewPassword(e.target.value)}
          />
          {forgotPasswordError && (
            <Typography sx={classes.errorText}>
              {forgotPasswordError}
            </Typography>
          )}
          {forgotPasswordSuccess && (
            <Typography color="success.main" align="center">
              {forgotPasswordSuccess}
            </Typography>
          )}
          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={classes.submitButton}
            onClick={handleChangePassword}
          >
            Change Password
          </Button>
        </>
      )}
      <Button onClick={switchToLogin} fullWidth sx={classes.switchButton}>
        Back to Sign In
      </Button>
    </>
  );

  return (
    loginDialogOpen && (
      <Box sx={classes.overlay} onClick={closeDialog}>
        <Container
          component="main"
          maxWidth="xs"
          sx={classes.dialog}
          onClick={(e) => e.stopPropagation()}
        >
          <Box sx={classes.heading}>
            <Typography variant="h5" sx={classes.headingText}>
              {isRegistering
                ? "Register"
                : isForgotPassword
                  ? "Forgot Password"
                  : "Sign In"}
            </Typography>
          </Box>
          <Box
            component="form"
            onSubmit={isRegistering ? handleRegisterSubmit : handleLoginSubmit}
            sx={classes.formContainer}
          >
            {isRegistering
              ? renderRegisterForm()
              : isForgotPassword
                ? renderForgotPasswordForm()
                : renderLoginForm()}
          </Box>
        </Container>
      </Box>
    )
  );
};

export default LoginDialog;