import React, { useEffect, useState } from "react";
import { PageStyling } from "./EntryPageStyle";
import {
  Box,
  Button,
  LinearProgress,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { SwiggyLogo } from "../assets/Assets";
import { TextDetails } from "../utils/data";
import Tooltip, { TooltipProps, tooltipClasses } from "@mui/material/Tooltip";
import { styled } from "@mui/material/styles";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import { Line } from "../assets/Assets";
const BootstrapTooltip = styled(({ className, ...props }: TooltipProps) => (
  <Tooltip {...props} arrow classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.arrow}`]: {
    color: "rgb(61,64,81)",
    width: "120%",
    marginLeft: "93%",
  },
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: "rgb(61,64,81)",
    borderRadius: "5px",
    minWidth: "250px",
    minHeight: "130px",
    padding: "15px",
    display: "flex",
    alignItems: "center",
    flexDirection: "column",
    right: "100%",
    marginRight: "30%",
    position: "absolute",
    transform: "scale(1)",
    translateY: "10px",
    translateX: "-1px",
    transitionDelay: "500ms",
  },
}));
const SwiggyEntryPage = () => {
  const [data, setData] = useState(TextDetails);
  const [toggle, setToggle] = useState(false);
  const [swiggyId, setSwiggyId] = useState("");
  const [index, setIndex] = useState(0);
  const [progress1, setProgress1] = useState(0);
  const [progress2, setProgress2] = useState(0);
  const [progress3, setProgress3] = useState(0);
  useEffect(() => {
    const myInterval = setInterval(() => {
      if (index === 2) {
        setIndex(0);
      } else {
        setIndex(index + 1);
      }
      lineprogression();
    }, 1500);
    return () => clearInterval(myInterval);
  }, [index]);

  const lineprogression = () => {
    if (index === 0) {
      setProgress3(0);
      setProgress1(100);
    } else if (index === 1) {
      setProgress1(0);
      setProgress2(100);
    } else if (index === 2) {
      setProgress2(0);
      setProgress3(100);
    }
  };

  const handleChange = (event: any) => {
    setSwiggyId(event.target.value);
  };
  const Showpopoup = () => {
    setToggle(!toggle);
  };
  return (
    <Box sx={{ ...PageStyling.parent }}>
      <Box
        sx={{
          width: "22%",
          height: "30vh",
          marginTop: "4%",
          marginRight: "1%",
        }}
      >
        <Box
          component={"img"}
          src={SwiggyLogo}
          sx={{ width: "60px", height: "60px", marginLeft: "-3%" }}
        />
        <Typography
          sx={{ color: "white", fontSize: "11px", letterSpacing: "3px" }}
        >
          PARTNER WITH SWIGGY
        </Typography>
        <Box
          component={"img"}
          src={Line}
          sx={{ backgroundColor: "rgb(13,7,9)" }}
        />
        <Typography
          sx={{ color: "white", fontWeight: "bold", fontSize: "36px" }}
        >
          {data[index]}
        </Typography>
        <Box sx={{ display: "flex", mt: 1 }}>
          <LinearProgress
            variant="determinate"
            value={progress1}
            sx={{
              width: "6%",
              borderRadius: "5px",
              backgroundColor: "grey!important",
              "& .MuiLinearProgress-bar": {
                backgroundColor: "white",
              },
            }}
          />
          <LinearProgress
            variant="determinate"
            value={progress2}
            sx={{
              width: "6%",
              borderRadius: "5px",
              backgroundColor: "grey!important",
              "& .MuiLinearProgress-bar": {
                backgroundColor: "white",
              },
            }}
          />
          <LinearProgress
            variant="determinate"
            value={progress3}
            sx={{
              width: "6%",
              borderRadius: "5px",
              backgroundColor: "grey!important",
              "& .MuiLinearProgress-bar": {
                backgroundColor: "white",
              },
            }}
          />
        </Box>
      </Box>
      <Paper
        elevation={3}
        sx={{
          width: "18%",
          height: "31vh",
          display: "flex",
          justifyContent: "center",
          gap: "4%",
          flexDirection: "column",
          position: "relative",
          borderRadius: "20px",
          paddingLeft: "2rem",
          marginLeft: "1.5%",
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: "bold" }}>
          Get Started
        </Typography>
        <Box sx={{ display: "flex", mt: 1 }}>
          <Typography sx={{ color: "grey", fontSize: "13px" }}>
            Enter a mobile number or restaurant ID to continue
          </Typography>
          <BootstrapTooltip
            sx={{
              ...(toggle
                ? { display: "block", transform: "scale3d(5)" }
                : { display: "none" }),
            }}
            title={
              <Box>
                <Typography color="inherit" sx={{ fontSize: "12px"}}>
                  .use registered mobile number for login if you want to track
                  business
                </Typography>
                <Typography color="inherit" sx={{ fontSize: "12px",pt:1}}>
                  .use registered mobile number for login if you want to track
                  business
                </Typography>
                <Typography color="inherit" sx={{ fontSize: "12px",pt:1 }}>
                  .use registered mobile number for login{" "}
                </Typography>
                <Typography color="inherit" sx={{ fontSize: "12px",pt:1}}>
                  .use registered mobile number for login{" "}
                </Typography>
              </Box>
            }
          >
            <ErrorOutlineIcon
              sx={{ cursor: "pointer", mr: 4, fontSize: "18px" }}
              onClick={Showpopoup}
            />
          </BootstrapTooltip>
        </Box>
        <TextField
          label="Enter Restaurent ID/Mobile number"
          variant="filled"
          type="number"
          value={swiggyId}
          onChange={handleChange}
          sx={{
            width: "90%",
            border: "1px solid rgba(0,0,0,0.25)",
            borderRadius: "2px",
            backgroundColor: "white",
            "& .MuiFilledInput-root": {
              background: "#fff",
              "&:hover": {
                background: "#fff",
              },
            },
            "& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button":
              {
                display: "none",
              },
          }}
          InputProps={{ disableUnderline: true }}
          InputLabelProps={{
            style: { color: "grey", fontSize: "15px" },
          }}
        />
        <Button
          sx={{
            ...(swiggyId.length <= 1
              ? {
                  backgroundColor: "rgb(212,213,217)",
                  textTransform: "none",
                  width: "90%",
                  color: "white !important",
                  fontWeight: "bold",
                  fontSize: "15px",
                  mt: 1,
                  "&:hover": {
                    backgroundColor: "rgb(212,213,217)",
                  },
                }
              : {
                  backgroundColor: "rgb(233,143,113)",
                  textTransform: "none",
                  width: "90%",
                  color: "white",
                  fontWeight: "bold",
                  mt: 1,
                  fontSize: "15px",
                  "&:hover": {
                    backgroundColor: "rgb(233,143,113)",
                  },
                }),
          }}
          disabled={swiggyId.length <= 1}
        >
          Continue
        </Button>
        <Box sx={{ p: 1 }}>
          <Typography component="span" sx={{ color: "grey", fontSize: "12px" }}>
            By logging in, I agree to Swiggy’s
          </Typography>
          <Typography
            component="span"
            sx={{
              textDecoration: "underline",
              cursor: "pointer",
              color: "black",
              fontSize: "12px",
              pl: 1,
              "&:hover": {
                color: "grey",
                textDecoration: "underline 1px solid black",
              },
            }}
          >
            terms & conditions
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};
export default SwiggyEntryPage;
