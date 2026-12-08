// import { useState, useEffect } from "react";

// // External Library
// import axios from "axios";

// // MATERIAL UI COMPONENTS
// import Box from "@mui/material/Box";
// import Typography from "@mui/material/Typography";
// import Button from "@mui/material/Button";
// import Container from "@mui/material/Container";
// import { TextField, InputAdornment, IconButton } from "@mui/material";
// import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
// import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
// import Stack from "@mui/material/Stack";
// import Checkbox from "@mui/material/Checkbox";
// import FormControlLabel from "@mui/material/FormControlLabel";
// import Link from "@mui/material/Link";
// import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
// import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
// import Alert from "@mui/material/Alert";
// import AlertTitle from "@mui/material/AlertTitle";

// export default function SignIn() {
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//     rememberMe: false,
//   });
//   const [showPassword, setShowPassword] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [errorMessage, setErrorMessage] = useState("");
//   const [activeTab, setActiveTab] = useState("signIn");

//   useEffect(() => {
//     if (!errorMessage) {
//       return;
//     }
//     const timer = setTimeout(() => {
//       setErrorMessage("");
//     }, 4000);
//     return () => clearTimeout(timer);
//   }, [errorMessage]);

//   // HANDLEING
//   function handleChangeFormData(e) {
//     setFormData((prev) => ({
//       ...prev,
//       [e.target.name]:
//         e.target.type === "checkbox" ? e.target.checked : e.target.value,
//     }));
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();
//     if (formData.password.trim().length < 8) {
//       setErrorMessage("Password must be at least 8 characters.");
//       setIsSubmitting(false);
//       return;
//     }
//     setIsSubmitting(true);
//     console.log(formData);
//     try {
//       const response = await axios.post(
//         "https://jsonplaceholder.typicode.com/posts",
//         {
//           title: "foo",
//           body: "bar",
//           userId: 1,
//         },
//       );
//       console.log(response.data);
//       setFormData({ email: "", password: "", rememberMe: false });
//     } catch (error) {
//       console.error(error);
//       setErrorMessage(
//         "Unable to connect to the server. please check your connection and try again.",
//       );
//     } finally {
//       console.log("Request completed");
//       setIsSubmitting(false);
//     }
//   }

//   // END HANDLEING
//   return (
//     <Box
//       sx={(theme) => ({ backgroundImage: theme.custom.authBackgroundImage })}
//       className=" min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 gap-20 items-center py-10 px-20  "
//     >
//       <Container maxWidth="xl">
//         <Box
//           sx={{
//             alignItems: "center",
//           }}
//         >
//           {" "}
//           <Box sx={{ width: "100%", maxWidth: 640 }}>
//             <Typography
//               variant="h2"
//               sx={{
//                 color: "#FFFFFF",
//                 fontWeight: 600,
//                 fontSize: { xs: "1.25rem", sm: "3rem", lg: "4.8rem" },
//                 lineHeight: 1.12,
//                 letterSpacing: "-0.02em",
//                 mb: 2.5,
//               }}
//             >
//               Pick up where the last scan left off.
//             </Typography>
//             <Typography
//               variant="body1"
//               sx={{
//                 color: "rgba(255, 255, 255, 0.82)",
//                 fontSize: { xs: "1rem", sm: "1.5rem" },
//                 lineHeight: 1.6,
//                 maxWidth: 520,
//                 mb: 5,
//               }}
//             >
//               Your targets, scans and asset changes stay organized and ready for
//               your next review.
//             </Typography>
//           </Box>
//           <Box
//             sx={{
//               padding: "0 15px",
//               width: 900,
//               maxWidth: "100%",
//               minHeight: 144,
//               borderRadius: 3,
//               bgcolor: "rgba(255, 255, 255, 0.05)",
//               border: "1px solid rgba(255, 255, 255, 0.12)",
//               backdropFilter: "blur(20px)",
//               overflow: "hidden",
//               display: "flex",
//               flexDirection: "column",
//               justifyContent: "space-evenly",
//               color: "#D1C5C8",
//               fontSize: {
//                 xs: "0.875rem",
//                 sm: "1rem",
//                 md: "1.125rem",
//                 lg: "1.25rem",
//               },
//             }}
//           >
//             <p className="py-4">
//               <span className="inline-flex justify-center items-center bg-[#3F3F46] rounded-lg w-11 h-8 sm:w-14 sm:h-10 text-xs sm:text-sm mr-2.5 sm:mr-4 shrink-0">
//                 +52
//               </span>
//               new assets on orvane.example since scan #47
//             </p>
//             <hr style={{ color: "rgba(255, 255, 255, 0.09)" }} />
//             <p className="py-4">
//               <span className="inline-flex justify-center items-center bg-[#592B32] rounded-lg w-11 h-8 sm:w-14 sm:h-10 text-xs sm:text-sm mr-2.5 sm:mr-4 shrink-0">
//                 +9
//               </span>
//               critical assets to review
//             </p>
//           </Box>
//         </Box>
//       </Container>
//       {/* end right */}
//       <Container
//         maxWidth={false}
//         sx={{
//           margin: "0 auto",
//           padding: "40px 30px",
//           width: "100%",
//           maxWidth: 800,
//           borderRadius: 3,
//           bgcolor: (theme) => theme.custom.cardGlass,
//           border: "1px solid rgba(255, 255, 255, 0.12)",
//           backdropFilter: "blur(20px)",
//           color: "white",
//         }}
//       >
//         {/* 1. شريط التبديل العلوي */}
//         <Box
//           sx={{
//             display: "flex",
//             gap: 1,
//             p: 0.5,
//             mb: 3,
//             borderRadius: 2,
//             bgcolor: "rgba(36, 38, 48, 0.62)",
//             padding: "10px 15px",
//           }}
//         >
//           <Button
//             fullWidth
//             onClick={() => setActiveTab("signIn")}
//             sx={{
//               color: "#FFFFFF",
//               bgcolor:
//                 activeTab === "signIn"
//                   ? "rgba(255, 255, 255, 0.14)"
//                   : "transparent",
//               textTransform: "none",
//               padding: "10px",
//               borderRadius: 2,
//               fontSize: {
//                 xs: "0.875rem",
//                 sm: "1rem",
//                 md: "1.125rem",
//                 lg: "1.25rem",
//               },
//             }}
//           >
//             Sign in
//           </Button>

//           <Button
//             fullWidth
//             onClick={() => setActiveTab("signUp")}
//             sx={{
//               color: "#FFFFFF",
//               bgcolor:
//                 activeTab === "signUp"
//                   ? "rgba(255, 255, 255, 0.14)"
//                   : "transparent",
//               textTransform: "none",
//               padding: "10px",
//               borderRadius: 2,
//               fontSize: {
//                 xs: "0.875rem",
//                 sm: "1rem",
//                 md: "1.125rem",
//                 lg: "1.25rem",
//               },
//             }}
//           >
//             Create account
//           </Button>
//         </Box>

//         {/* 2. عنوان النموذج ووصفه */}
//         <Typography
//           variant="h5"
//           fontWeight={700}
//           sx={{
//             mb: 2,
//             fontSize: {
//               xs: "0.875rem",
//               sm: "1rem",
//               md: "1.125rem",
//               lg: "3.25rem",
//             },
//           }}
//         >
//           Welcome back
//         </Typography>

//         <Typography
//           variant="body2"
//           sx={{
//             color: "rgba(255, 255, 255, 0.65)",
//             mb: 3,
//             fontSize: {
//               xs: "0.875rem",
//               sm: "1rem",
//               md: "1.125rem",
//               lg: "1.25rem",
//             },
//           }}
//         >
//           Sign in to manage your targets and scans.
//         </Typography>

//         {/* 3. حقول الإدخال (كل حقل بعنوانه المستقل) */}
//         <form onSubmit={handleSubmit}>
//           <Stack spacing={2}>
//             <Box>
//               <Typography
//                 component="label"
//                 htmlFor="email-input"
//                 variant="caption"
//                 sx={{
//                   display: "block",
//                   mb: 0.75,
//                   color: "rgba(255, 255, 255, 0.8)",
//                   fontWeight: 500,
//                   fontSize: {
//                     xs: "0.875rem",
//                     sm: "1rem",
//                     md: "1.125rem",
//                     lg: "1.25rem",
//                   },
//                 }}
//               >
//                 Email
//               </Typography>
//               <TextField
//                 value={formData.email}
//                 onChange={handleChangeFormData}
//                 name="email"
//                 required
//                 id="email-input"
//                 type="email"
//                 placeholder="name@company.com"
//                 fullWidth
//                 size="medium"
//                 slotProps={{
//                   input: {
//                     startAdornment: (
//                       <InputAdornment
//                         position="start"
//                         sx={{ color: "#FFFFFF29" }}
//                       >
//                         <EmailOutlinedIcon
//                           fontSize="medium"
//                           sx={{ color: "#FFFFFF29" }}
//                         />
//                       </InputAdornment>
//                     ),
//                   },
//                 }}
//                 sx={{
//                   "& .MuiOutlinedInput-root": {
//                     bgcolor: "rgba(36, 38, 48, 0.62)",
//                     color: "#fff",
//                   },
//                   "& .MuiInputBase-input": {
//                     fontSize: "20px",
//                   },
//                   "& .MuiInputBase-input::placeholder": {
//                     fontSize: "18px",
//                     opacity: 0.7,
//                   },
//                 }}
//               />
//             </Box>
//             {/* Password */}
//             <Box>
//               <Typography
//                 component="label"
//                 htmlFor="password-input"
//                 variant="caption"
//                 sx={{
//                   display: "block",
//                   mb: 0.75,
//                   color: "rgba(255, 255, 255, 0.8)",
//                   fontWeight: 500,
//                   fontSize: {
//                     xs: "0.875rem",
//                     sm: "1rem",
//                     md: "1.125rem",
//                     lg: "1.25rem",
//                   },
//                 }}
//               >
//                 Password
//               </Typography>
//               {errorMessage !== "" ? (
//                 <Alert severity="error">
//                   <AlertTitle>Error</AlertTitle>
//                   {errorMessage}
//                 </Alert>
//               ) : (
//                 ""
//               )}

//               <TextField
//                 value={formData.password}
//                 onChange={handleChangeFormData}
//                 name="password"
//                 required
//                 id="password-input"
//                 type={showPassword ? "text" : "password"}
//                 placeholder="Enter your password"
//                 fullWidth
//                 size="medium"
//                 slotProps={{
//                   input: {
//                     startAdornment: (
//                       <InputAdornment
//                         position="start"
//                         sx={{ color: "#FFFFFF29" }}
//                       >
//                         <LockOutlinedIcon
//                           fontSize="medium"
//                           sx={{ color: "#FFFFFF29" }}
//                         />
//                       </InputAdornment>
//                     ),
//                     endAdornment: (
//                       <InputAdornment position="end">
//                         <IconButton
//                           aria-label={
//                             showPassword ? "Hide password" : "Show password"
//                           }
//                           onClick={() => setShowPassword((prev) => !prev)}
//                           onMouseDown={(e) => e.preventDefault()}
//                           edge="end"
//                           sx={{ color: "#AAA5B0" }}
//                         >
//                           {showPassword ? (
//                             <VisibilityOutlinedIcon
//                               fontSize="medium"
//                               sx={{ color: "inherit" }}
//                             />
//                           ) : (
//                             <VisibilityOffOutlinedIcon
//                               fontSize="medium"
//                               sx={{ color: "inherit" }}
//                             />
//                           )}
//                         </IconButton>
//                       </InputAdornment>
//                     ),
//                   },
//                 }}
//                 sx={{
//                   "& .MuiOutlinedInput-root": {
//                     bgcolor: "rgba(36, 38, 48, 0.62)",
//                     color: "#fff",
//                   },
//                   "& .MuiInputBase-input": {
//                     fontSize: "20px",
//                   },
//                   "& .MuiInputBase-input::placeholder": {
//                     fontSize: "18px",
//                     opacity: 0.7,
//                   },
//                 }}
//               />
//             </Box>
//           </Stack>
//           <Stack
//             sx={{
//               flexDirection: "row",
//               alignItems: "center",
//               justifyContent: "space-between",
//               margin: "20px 0",
//             }}
//           >
//             <FormControlLabel
//               sx={{ m: 0, alignItems: "center", p: 0, gap: 1 }}
//               control={
//                 <Checkbox
//                   sx={{ p: 0 }}
//                   size="medium"
//                   name="rememberMe"
//                   checked={formData.rememberMe}
//                   onChange={handleChangeFormData}
//                 />
//               }
//               label={
//                 <Typography
//                   variant="body2"
//                   sx={{
//                     lineHeight: 1.2,
//                     color: "rgba(255, 255, 255, 0.8)",
//                     fontSize: {
//                       xs: "0.875rem",
//                       sm: "1rem",
//                       md: "1.125rem",
//                       lg: "1.25rem",
//                     },
//                   }}
//                 >
//                   Remember me
//                 </Typography>
//               }
//             />

//             <Link
//               href="#forgot-password"
//               underline="hover"
//               variant="body2"
//               sx={{
//                 color: "rgba(255, 255, 255, 0.65)",
//                 fontSize: {
//                   xs: "0.875rem",
//                   sm: "1rem",
//                   md: "1.125rem",
//                   lg: "1.25rem",
//                 },
//               }}
//             >
//               Forgot password?
//             </Link>
//           </Stack>

//           {/* 4. زر Sign in */}
//           <Button
//             type="submit"
//             disabled={isSubmitting}
//             variant="contained"
//             fullWidth
//             sx={{
//               py: 1.2,
//               fontWeight: 600,
//               fontSize: {
//                 xs: "0.875rem",
//                 sm: "1rem",
//                 md: "1.125rem",
//                 lg: "1.25rem",
//               },
//               borderRadius: 2.5,
//               mb: "40px",
//               textTransform: "none",
//               bgcolor: "#B52D34",
//               "&:hover": { bgcolor: "#B91C2C" },
//             }}
//           >
//             Sign in
//           </Button>
//         </form>

//         {/* 5. السطر السفلي للتبديل إلى إنشاء حساب */}
//         <Typography
//           variant="body2"
//           align="center"
//           sx={{
//             color: "rgba(255, 255, 255, 0.65)",
//             pt: 0.5,
//             fontSize: {
//               xs: "0.875rem",
//               sm: "1rem",
//               md: "1.125rem",
//               lg: "1.25rem",
//             },
//           }}
//         >
//           Don&apos;t have an account?{" "}
//           <Link
//           // onClick={activeTab === "signUp" ? }
//             component="button"
//             type="button"
//             // onClick={onSwitchToSignup}
//             underline="hover"
//             sx={{
//               color: "#EF4444",
//               fontWeight: 600,
//               verticalAlign: "baseline",
//             }}
//           >
//             Create account
//           </Link>
//         </Typography>
//       </Container>
//     </Box>
//   );
// }
//*********************************************************************************************************** */

import { useState, useEffect } from "react";

// External Library
import axios from "axios";

// MATERIAL UI COMPONENTS
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { TextField, InputAdornment, IconButton } from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import Stack from "@mui/material/Stack";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Link from "@mui/material/Link";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutlined";
import PersonAddAlt1OutlinedIcon from "@mui/icons-material/PersonAddAlt1Outlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";

// Background & Theme
import AppBackground from "./AppBackground";
import "../index.css";

export default function SignIn({ onSwitchToSignup, brandIcon }) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [activeTab, setActiveTab] = useState("signIn");

  useEffect(() => {
    if (!errorMessage) {
      return;
    }
    const timer = setTimeout(() => {
      setErrorMessage("");
    }, 4000);
    return () => clearTimeout(timer);
  }, [errorMessage]);

  // HANDLEING
  function handleChangeFormData(e) {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]:
        e.target.type === "checkbox" ? e.target.checked : e.target.value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (formData.password.trim().length < 8) {
      setErrorMessage("Password must be at least 8 characters.");
      setIsSubmitting(false);
      return;
    }
    setIsSubmitting(true);
    console.log(formData);
    try {
      const response = await axios.post(
        "https://jsonplaceholder.typicode.com/posts",
        {
          title: "foo",
          body: "bar",
          userId: 1,
        },
      );
      console.log(response.data);
      setFormData({ email: "", password: "", rememberMe: false });
    } catch (error) {
      console.error(error);
      setErrorMessage(
        "Unable to connect to the server. please check your connection and try again.",
      );
    } finally {
      console.log("Request completed");
      setIsSubmitting(false);
    }
  }
  // END HANDLEING

  function goToSignUp() {
    setActiveTab("signUp");
    if (onSwitchToSignup) {
      onSwitchToSignup();
    }
  }

  return (
    <Box className="backup min-h-screen w-full flex flex-col justify-between">
      <AppBackground />

      <Box className="relative z-10 w-full px-8 sm:px-14 lg:px-20 xl:px-24 py-6 flex-1 flex flex-col justify-between">
        {/* الشعار العلوي: أيقونة + نصوص بمحاذاة متقاربة داخل نفس الملف */}
        <Box
          component="header"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            height: 36,
          }}
        >
          <Box
            sx={{
              width: 28,
              height: 30,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {brandIcon || (
              <svg viewBox="0 0 28 32" className="w-7 h-7" fill="none">
                <path
                  d="M14 2L3.5 6.6V14.8C3.5 21.6 7.9 27.6 14 29.8C20.1 27.6 24.5 21.6 24.5 14.8V6.6L14 2Z"
                  stroke="#F8FAFC"
                  strokeWidth="2.3"
                  strokeLinejoin="round"
                />
                <rect
                  x="8.8"
                  y="16.5"
                  width="2.3"
                  height="5"
                  rx="0.6"
                  fill="#F8FAFC"
                />
                <rect
                  x="12.85"
                  y="13.2"
                  width="2.3"
                  height="8.3"
                  rx="0.6"
                  fill="#F8FAFC"
                />
                <rect
                  x="16.9"
                  y="10"
                  width="2.3"
                  height="11.5"
                  rx="0.6"
                  fill="#F8FAFC"
                />
              </svg>
            )}
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              lineHeight: 1.12,
            }}
          >
            <Typography
              component="span"
              sx={{
                color: "#F8FAFC",
                fontWeight: 700,
                fontSize: "13px",
                letterSpacing: "-0.01em",
              }}
            >
              Recon &amp; Performance
            </Typography>
            <Typography
              component="span"
              sx={{
                color: "#CBD5E1",
                fontWeight: 400,
                fontSize: "11.5px",
                mt: "1px",
              }}
            >
              Intelligence
            </Typography>
          </Box>
        </Box>

        {/* المحتوى الأوسط */}
        <Box
          component="main"
          className="w-full max-w-345 mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 xl:gap-32 items-center my-auto py-6"
        >
          {/* القسم الأيسر */}
          <Box className="w-full lg:justify-self-start" sx={{ maxWidth: 530 }}>
            <Typography
              variant="h2"
              sx={{
                color: "#E8EEF5",
                fontWeight: 700,
                fontSize: { xs: "2.1rem", sm: "2.8rem", lg: "3.25rem" },
                lineHeight: 1.12,
                letterSpacing: "-0.02em",
                mb: 2,
              }}
            >
              Pick up where the{" "}
              <Box component="span" sx={{ color: "#63B8E8" }}>
                last scan
              </Box>{" "}
              left off.
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: "#9BAFC3",
                fontSize: { xs: "0.95rem", sm: "1.02rem" },
                lineHeight: 1.6,
                maxWidth: 460,
                mb: 3.5,
              }}
            >
              Your targets, scans and asset changes stay organized and ready for
              your next review.
            </Typography>

            <Box
              className="theme-pill"
              sx={{
                padding: "8px 18px",
                width: "100%",
                maxWidth: 475,
                borderRadius: "15px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-evenly",
                color: "#E8EEF5",
                fontSize: "0.9rem",
              }}
            >
              <p className="py-3 flex items-center">
                <span className="pill-number-box mr-3">+52</span>
                new assets on orvane.example since scan #47
              </p>
              <hr style={{ borderColor: "rgba(125, 211, 252, 0.14)" }} />
              <p className="py-3 flex items-center">
                <span className="pill-number-box mr-3">9</span>
                critical assets to review
              </p>
            </Box>
          </Box>

          {/* القسم الأيمن: بطاقة تسجيل الدخول */}
          <Box
            className="theme-card w-full lg:justify-self-end"
            sx={{
              padding: { xs: "24px 20px", sm: "32px 30px" },
              maxWidth: 460,
              color: "#E8EEF5",
            }}
          >
            {/* 1. شريط التبديل العلوي */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 0.75,
                mb: 1.25,
                borderRadius: 2.5,
                bgcolor: "rgba(13, 24, 40, 0.85)",
                border: "1px solid rgba(125, 211, 252, 0.24)",
                padding: "4px",
              }}
            >
              <Button
                fullWidth
                type="button"
                onClick={() => setActiveTab("signIn")}
                startIcon={
                  <PersonOutlineIcon sx={{ fontSize: 16, color: "#E8EEF5" }} />
                }
                sx={{
                  color: "#E8EEF5",
                  bgcolor: activeTab === "signIn" ? "#3485C5" : "transparent",
                  fontWeight: activeTab === "signIn" ? 600 : 500,
                  textTransform: "none",
                  py: 0.9,
                  borderRadius: 2,
                  fontSize: "0.82rem",
                  "&:hover": {
                    bgcolor:
                      activeTab === "signIn"
                        ? "#3485C5"
                        : "rgba(255,255,255,0.05)",
                  },
                }}
              >
                Sign in
              </Button>

              <Button
                fullWidth
                type="button"
                onClick={goToSignUp}
                startIcon={
                  <PersonAddAlt1OutlinedIcon
                    sx={{ fontSize: 16, color: "#E8EEF5" }}
                  />
                }
                sx={{
                  color: "#E8EEF5",
                  bgcolor: activeTab === "signUp" ? "#3485C5" : "transparent",
                  fontWeight: activeTab === "signUp" ? 600 : 500,
                  textTransform: "none",
                  py: 0.9,
                  borderRadius: 2,
                  fontSize: "0.82rem",
                  "&:hover": {
                    bgcolor:
                      activeTab === "signUp"
                        ? "#3485C5"
                        : "rgba(255,255,255,0.05)",
                  },
                }}
              >
                Create account
              </Button>
            </Box>

            {/* الخط الأزرق أسفل حقول التنقل مباشرة */}
            <Box className="nav-underline-track">
              <Box
                className={`nav-underline-indicator ${
                  activeTab === "signIn" ? "is-left" : "is-right"
                }`}
              />
            </Box>

            {/* 2. عنوان النموذج ووصفه */}
            <Typography
              variant="h5"
              fontWeight={700}
              sx={{ color: "#E8EEF5", mb: 0.5, fontSize: "1.35rem" }}
            >
              Welcome back
            </Typography>

            <Typography
              variant="body2"
              sx={{ color: "#9BAFC3", mb: 2.5, fontSize: "0.82rem" }}
            >
              Sign in to manage your targets and scans.
            </Typography>

            {/* 3. حقول الإدخال */}
            <form onSubmit={handleSubmit}>
              <Stack spacing={1.75}>
                <Box>
                  <Typography
                    component="label"
                    htmlFor="email-input"
                    variant="caption"
                    sx={{
                      display: "block",
                      mb: 0.6,
                      color: "#E8EEF5",
                      fontWeight: 500,
                      fontSize: "0.8rem",
                    }}
                  >
                    Email
                  </Typography>
                  <TextField
                    value={formData.email}
                    onChange={handleChangeFormData}
                    name="email"
                    required
                    id="email-input"
                    type="email"
                    placeholder="name@company.com"
                    fullWidth
                    size="small"
                    className="theme-input"
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <EmailOutlinedIcon
                              sx={{ color: "#CBD5E1", fontSize: 17 }}
                            />
                          </InputAdornment>
                        ),
                      },
                    }}
                  />
                </Box>

                {/* Password */}
                <Box>
                  <Typography
                    component="label"
                    htmlFor="password-input"
                    variant="caption"
                    sx={{
                      display: "block",
                      mb: 0.6,
                      color: "#E8EEF5",
                      fontWeight: 500,
                      fontSize: "0.8rem",
                    }}
                  >
                    Password
                  </Typography>
                  {errorMessage !== "" && (
                    <Alert severity="error" sx={{ mb: 1.5, py: 0.25 }}>
                      <AlertTitle sx={{ fontSize: "0.82rem", mb: 0 }}>
                        Error
                      </AlertTitle>
                      <Typography
                        variant="caption"
                        sx={{ fontSize: "0.76rem" }}
                      >
                        {errorMessage}
                      </Typography>
                    </Alert>
                  )}

                  <TextField
                    value={formData.password}
                    onChange={handleChangeFormData}
                    name="password"
                    required
                    id="password-input"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    fullWidth
                    size="small"
                    className="theme-input"
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <LockOutlinedIcon
                              sx={{ color: "#CBD5E1", fontSize: 17 }}
                            />
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              aria-label={
                                showPassword ? "Hide password" : "Show password"
                              }
                              onClick={() => setShowPassword((prev) => !prev)}
                              onMouseDown={(e) => e.preventDefault()}
                              edge="end"
                              size="small"
                              sx={{ color: "#CBD5E1" }}
                            >
                              {showPassword ? (
                                <VisibilityOutlinedIcon sx={{ fontSize: 17 }} />
                              ) : (
                                <VisibilityOffOutlinedIcon
                                  sx={{ fontSize: 17 }}
                                />
                              )}
                            </IconButton>
                          </InputAdornment>
                        ),
                      },
                    }}
                  />
                </Box>
              </Stack>

              <Stack
                sx={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  margin: "14px 0 18px",
                }}
              >
                <FormControlLabel
                  sx={{ m: 0, alignItems: "center", p: 0, gap: 0.75 }}
                  control={
                    <Checkbox
                      sx={{
                        p: 0.25,
                        color: "#CBD5E1",
                        "&.Mui-checked": { color: "#3485C5" },
                      }}
                      size="small"
                      name="rememberMe"
                      checked={formData.rememberMe}
                      onChange={handleChangeFormData}
                    />
                  }
                  label={
                    <Typography
                      variant="body2"
                      sx={{
                        lineHeight: 1.2,
                        color: "#CBD5E1",
                        fontSize: "0.78rem",
                      }}
                    >
                      Remember me
                    </Typography>
                  }
                />

                <Link
                  href="#forgot-password"
                  underline="hover"
                  variant="body2"
                  sx={{ color: "#63B8E8", fontSize: "0.78rem" }}
                >
                  Forgot password?
                </Link>
              </Stack>

              <Button
                type="submit"
                disabled={isSubmitting}
                variant="contained"
                fullWidth
                endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
                className="theme-btn"
                sx={{
                  py: 1.2,
                  fontWeight: 600,
                  fontSize: "0.88rem",
                  borderRadius: 2.2,
                  textTransform: "none",
                }}
              >
                Sign in
              </Button>
            </form>

            <Box className="my-4 flex items-center gap-3">
              <Box className="h-[1px] flex-1 bg-[#293B50]" />
              <Typography
                variant="caption"
                sx={{ color: "#CBD5E1", fontSize: "0.74rem" }}
              >
                or continue with
              </Typography>
              <Box className="h-[1px] flex-1 bg-[#293B50]" />
            </Box>

            <Button
              type="button"
              fullWidth
              sx={{
                py: 1,
                borderRadius: 2.2,
                bgcolor: "rgba(18, 32, 50, 0.85)",
                border: "1px solid rgba(125, 211, 252, 0.24)",
                color: "#E8EEF5",
                textTransform: "none",
                fontSize: "0.82rem",
                gap: 1.2,
                "&:hover": {
                  bgcolor: "rgba(25, 42, 64, 0.95)",
                  borderColor: "#63B8E8",
                },
              }}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                />
              </svg>
              <span>Continue with Google</span>
            </Button>

            <Typography
              variant="body2"
              align="center"
              sx={{ color: "#CBD5E1", mt: 2.2, fontSize: "0.78rem" }}
            >
              Don&apos;t have an account?{" "}
              <Link
                component="button"
                type="button"
                onClick={goToSignUp}
                underline="hover"
                sx={{
                  color: "#63B8E8",
                  fontWeight: 600,
                  verticalAlign: "baseline",
                }}
              >
                Create account
              </Link>
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
