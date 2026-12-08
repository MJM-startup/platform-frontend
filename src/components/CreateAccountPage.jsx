import { useState } from "react";
import {
  Box,
  Stack,
  Typography,
  TextField,
  Button,
  Checkbox,
  IconButton,
  InputAdornment,
  Link,
} from "@mui/material";
import PersonOutlineIcon from "@mui/icons-material/PersonOutlined";
import PersonAddAlt1OutlinedIcon from "@mui/icons-material/PersonAddAlt1Outlined";
import MailOutlineIcon from "@mui/icons-material/MailOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import AppBackground from "./AppBackground";
import "../index.css";

export default function CreateAccountPage({ onSwitchToSignin, brandIcon }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const steps = [
    {
      num: "01",
      icon: <LocationOnOutlinedIcon sx={{ fontSize: 18, color: "#E8EEF5" }} />,
      title: "Map your attack surface",
      desc: "Discover and organize exposed assets",
    },
    {
      num: "02",
      icon: <BarChartOutlinedIcon sx={{ fontSize: 18, color: "#E8EEF5" }} />,
      title: "Track every scan",
      desc: "Compare changes across scan history",
    },
    {
      num: "03",
      icon: (
        <VerifiedUserOutlinedIcon sx={{ fontSize: 18, color: "#E8EEF5" }} />
      ),
      title: "Review what matters",
      desc: "Prioritize critical assets and findings",
    },
  ];

  function handleBackToSignIn() {
    if (onSwitchToSignin) {
      onSwitchToSignin();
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
          className="w-full max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 xl:gap-32 items-center my-auto py-6"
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
              Create your{" "}
              <Box component="span" sx={{ color: "#63B8E8", display: "block" }}>
                account
              </Box>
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
              Join your workspace and keep every target, scan, and asset change
              organized in one place.
            </Typography>

            <Stack spacing={1.5} sx={{ maxWidth: 475 }}>
              {steps.map((step) => (
                <Box
                  key={step.num}
                  className="theme-pill flex items-center gap-3.5 px-4 py-3.5"
                >
                  <Box className="pill-number-box">{step.num}</Box>
                  <Box className="w-8 h-8 rounded-lg bg-[#1D2D42]/80 flex items-center justify-center shrink-0">
                    {step.icon}
                  </Box>
                  <Box>
                    <Typography
                      variant="subtitle2"
                      sx={{
                        color: "#E8EEF5",
                        fontWeight: 600,
                        fontSize: "0.9rem",
                      }}
                    >
                      {step.title}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{ color: "#CBD5E1", fontSize: "0.78rem" }}
                    >
                      {step.desc}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Stack>
          </Box>

          {/* القسم الأيمن: بطاقة إنشاء الحساب */}
          <Box
            className="theme-card w-full lg:justify-self-end"
            sx={{
              padding: { xs: "24px 20px", sm: "32px 30px" },
              maxWidth: 460,
              color: "#E8EEF5",
            }}
          >
            {/* شريط التبديل العلوي */}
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
                onClick={handleBackToSignIn}
                startIcon={
                  <PersonOutlineIcon sx={{ fontSize: 16, color: "#E8EEF5" }} />
                }
                sx={{
                  color: "#E8EEF5",
                  bgcolor: "transparent",
                  fontWeight: 500,
                  textTransform: "none",
                  py: 0.9,
                  borderRadius: 2,
                  fontSize: "0.82rem",
                  "&:hover": {
                    color: "#E8EEF5",
                    bgcolor: "rgba(255,255,255,0.05)",
                  },
                }}
              >
                Sign in
              </Button>

              <Button
                fullWidth
                type="button"
                startIcon={
                  <PersonAddAlt1OutlinedIcon
                    sx={{ fontSize: 16, color: "#E8EEF5" }}
                  />
                }
                sx={{
                  color: "#E8EEF5",
                  bgcolor: "#3485C5",
                  fontWeight: 600,
                  textTransform: "none",
                  py: 0.9,
                  borderRadius: 2,
                  fontSize: "0.82rem",
                  "&:hover": { bgcolor: "#3485C5" },
                }}
              >
                Create account
              </Button>
            </Box>

            {/* الخط الأزرق أسفل حقول التنقل مباشرة */}
            <Box className="nav-underline-track">
              <Box className="nav-underline-indicator is-right" />
            </Box>

            <Typography
              variant="h5"
              fontWeight={700}
              sx={{ color: "#E8EEF5", mb: 0.4, fontSize: "1.35rem" }}
            >
              Create your account
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "#CBD5E1", mb: 2, fontSize: "0.8rem" }}
            >
              Set up your account to start managing your targets.
            </Typography>

            <form onSubmit={(e) => e.preventDefault()}>
              <Stack spacing={1.5}>
                <Box>
                  <Typography
                    component="label"
                    variant="caption"
                    sx={{
                      display: "block",
                      mb: 0.5,
                      color: "#E8EEF5",
                      fontWeight: 500,
                      fontSize: "0.78rem",
                    }}
                  >
                    Full name
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Enter your full name"
                    className="theme-input"
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <PersonOutlineIcon
                              sx={{ color: "#CBD5E1", fontSize: 17 }}
                            />
                          </InputAdornment>
                        ),
                      },
                    }}
                  />
                </Box>

                <Box>
                  <Typography
                    component="label"
                    variant="caption"
                    sx={{
                      display: "block",
                      mb: 0.5,
                      color: "#E8EEF5",
                      fontWeight: 500,
                      fontSize: "0.78rem",
                    }}
                  >
                    Email
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    type="email"
                    placeholder="name@company.com"
                    className="theme-input"
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <MailOutlineIcon
                              sx={{ color: "#CBD5E1", fontSize: 17 }}
                            />
                          </InputAdornment>
                        ),
                      },
                    }}
                  />
                </Box>

                <Box>
                  <Typography
                    component="label"
                    variant="caption"
                    sx={{
                      display: "block",
                      mb: 0.5,
                      color: "#E8EEF5",
                      fontWeight: 500,
                      fontSize: "0.78rem",
                    }}
                  >
                    Password
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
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
                              onClick={() => setShowPassword((prev) => !prev)}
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

                <Box>
                  <Typography
                    component="label"
                    variant="caption"
                    sx={{
                      display: "block",
                      mb: 0.5,
                      color: "#E8EEF5",
                      fontWeight: 500,
                      fontSize: "0.78rem",
                    }}
                  >
                    Confirm password
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Re-enter your password"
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
                              onClick={() =>
                                setShowConfirmPassword((prev) => !prev)
                              }
                              edge="end"
                              size="small"
                              sx={{ color: "#CBD5E1" }}
                            >
                              {showConfirmPassword ? (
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

              <Box className="flex items-center gap-1.5 mt-2.5 mb-3.5">
                <Checkbox
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  size="small"
                  sx={{
                    p: 0.25,
                    color: "#CBD5E1",
                    "&.Mui-checked": { color: "#3485C5" },
                  }}
                />
                <Typography
                  variant="caption"
                  sx={{ color: "#CBD5E1", fontSize: "0.76rem" }}
                >
                  I agree to the{" "}
                  <Link
                    href="#terms"
                    underline="hover"
                    sx={{ color: "#63B8E8" }}
                  >
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="#privacy"
                    underline="hover"
                    sx={{ color: "#63B8E8" }}
                  >
                    Privacy Policy
                  </Link>
                </Typography>
              </Box>

              <Button
                type="submit"
                fullWidth
                variant="contained"
                endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
                className="theme-btn"
                sx={{
                  py: 1.15,
                  fontWeight: 600,
                  fontSize: "0.88rem",
                  borderRadius: 2.2,
                  textTransform: "none",
                }}
              >
                Create account
              </Button>
            </form>

            <Typography
              variant="body2"
              align="center"
              sx={{ color: "#CBD5E1", mt: 2.2, fontSize: "0.78rem" }}
            >
              Already have an account?{" "}
              <Link
                component="button"
                type="button"
                onClick={handleBackToSignIn}
                underline="hover"
                sx={{
                  color: "#63B8E8",
                  fontWeight: 600,
                  verticalAlign: "baseline",
                }}
              >
                Sign in
              </Link>
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
