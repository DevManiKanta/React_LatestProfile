export const HomeStyiling = {
  parent: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "column",
  },
  Box1: {
    display: "flex",
    width: "99.5%",
    height: "10vh",
    alignItems: "center",
    justifyContent: { lg: "flex-start", xs: "center" },
    boxShadow:
      "rgba(0, 0, 0, 0.12) 0px 1px 3px, rgba(0, 0, 0, 0.24) 0px 1px 2px",
  },
  text: {
    fontFamily: "poppins",
    cursor: "pointer",
    fontSize: { lg: "25px", xs: "15px" },
    fontWeight: "bold",
    paddingLeft: "7%",
  },
  changePassword: {
    fontFamily: "poppins",
    fontSize: { lg: "25px", xs: "15px" },
    fontWeight: "bold",
    paddingLeft: "3%",
  },
  ProfileBox: {
    p:{lg:6,sm:2,xs:0,md:3},
    display: "flex",
    alignItems: { lg: "flex-start", sm: "flex-start", xs: "center" },
    justifyContent: "center",
    flexDirection: { lg: "row", sm: "row", md: "row", xs: "column" },
    width: { lg: "88%", sm: "95%", xs: "97%" },
    mt: "2%",
    borderRadius: "15px",
    boxShadow:
      "rgba(0, 0, 0, 0.12) 0px 1px 3px, rgba(0, 0, 0, 0.24) 0px 1px 2px",
  },
  ImageuploadBox: {
    display:"flex",
    alignItems:"center",
    justifyContent: "center",
    mt: "4%",
    borderRadius: "100px",
    border: "3px solid rgb(0,190,92)",
    width: "200px",
    height: "200px",
  },
  Button: {
    border: "1px solid black",
    textTransform: "none",
    color: "black",
    width: "190px",
    height: "50px",
    borderRadius: "10px",
    "&:hover": {
      border: "1px solid black",
    },
  },
  Imageuploadcontainer: {
    position: "relative",
    marginLeft: {lg:"1rem",xs:"0rem"},
    display: "flex",
    justifyContent: { lg: "flex-start", xs: "center" },
    flexDirection: "column",
    gap: "1.5rem",
    width: { lg: "30%", sm: "45%" },
  },
  MarkBox: {
    top: "10rem",
    left: "8.5rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    position: "absolute",
    width: "60px",
    height: "60px",
    border: "1px solid rgb(0,190,92)",
    borderRadius: "30px",
    backgroundColor: "rgb(0,190,92)",
  },
  MapedBox: {
    mt: { lg: "0%", sm: "0%", md: "0%", xs: "3%" },
    display: "flex",
    flexDirection: { lg: "row", sm: "row", md: "row", xs: "column" },
    flexWrap: "wrap",
    width: "90%",
  },
  textField: {
    width: { lg: "80%", sm: "100%", md: "90%", xs: "100%" },
    "& .MuiOutlinedInput-root": {
      "& fieldset": {
        border: "2px solid grey",   
      },
      "&.MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
        border: "2px solid grey",
      },
    },
    "&.Mui-focused": {
      borderColor: 'transparent',
      outline:'none',
    },
  
  
  },
  IndividualBox: {
    height:"12vh",
    width: { lg: "45%", sm: "44%", md: "40%", xs: "100%" },
    m: { lg: "1%", xs: "3%" },
  },
  Name: {
    fontSize: { lg: "15px", sm: "13px", md: "15px", xs: "15px" },
    fontWeight: "bold",
  },
  secondfIndividualBox: {
    m: { lg: "1%", md: "3%", sm: "3%" },
    width: { lg: "41%", sm: "40%", md: "36%", xs: "90%" },
    ml: { lg: "9%", sm: "2%", md: "5%", xs: "3%" },
  },
  Driving: {
    fontSize: "20px",
    fontWeight: "bold",
    m: "1%",
  },
  Front: {
    m: "1%",
    fontSize: "20px",
    fontWeight: "bold",
    color: "rgb(0,190,92)",
  },
  EachCard: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexDirection:"column",
    objectFit: "fit",
    width: { lg: "90%",sm:"95%",md:"95%", xs: "100%" },
    height: "25vh",
    borderRadius: "10px",
    boxShadow:
      "rgba(14, 30, 37, 0.12) 0px 2px 4px 0px, rgba(14, 30, 37, 0.32) 0px 2px 16px 0px",
    m: "1%",
  },
  Bill: {
    m: "1%",
    fontSize: "20px",
    fontWeight: "bold",
  },
  CancelBtn: {
    width: { lg: "18%", xs: "39%" },
    height: "5vh",
    border: "1px solid grey",
    backgroundColor: "grey",
    borderRadius: "5px",
    color: "white",
    fontSize: "20px",
    fontWeight: "bold",
    textTransform: "none",
    "&:hover": {
      border: "1px solid grey",
      backgroundColor: "grey",
      borderRadius: "5px",
      color: "white",
      fontSize: "20px",
      fontWeight: "bold",
      textTransform: "none",
    },
  },
  saveBtn: {
    width: { lg: "18%", xs: "39%" },
    height: "5vh",
    border: "1px solid rgb(9,14,103)",
    backgroundColor: "rgb(9,14,103)",
    color: "white",
    fontSize: "20px",
    borderRadius: "5px",
    fontWeight: "bold",
    textTransform: "none",
    "&:hover": {
      backgroundColor: "rgb(9,14,103)",
      color: "white",
      fontSize: "20px",
      borderRadius: "5px",
      fontWeight: "bold",
      textTransform: "none",
    },
  },
  MainbtnBox: {
    ml:{lg:"0%",sm:"0%",xs:"0%",md:"5%"},
    width: { lg: "75%", xs: "100%",md:"75%",sm:"100%" },
    display: "flex",
    alignItems: "center",
    justifyContent: { lg: "flex-end",sm:"center", xs: "center",md:"flex-start" },
    gap: "1.5rem",
  },
  MainSelectBox: {
    display: "flex",
    flexWrap: "wrap",
    flexDirection: { lg: "row", sm: "row", md: "row", xs: "column" },
  },
  SelectBox: {
    width: { lg: "32%", sm: "40%", md: "33%", xs: "90%" },
    m: { lg: "1%", xs: "3%" },
  },
  EachCardBox: {
    display: "flex",
    flexDirection: "column",
    width: { lg: "30%",sm:"50%",md:"35%", xs: "100%" },
    m: { lg: "1%", xs: "2%", sm: "0%" },
  },
  CardParentBox: {
    flexWrap:"wrap",
    display: "flex",
    flexDirection: { lg: "row", sm: "row", md: "row", xs: "column" },
  },
  BillParent: {
    display: "flex",
    flexDirection: "column",
    width: { lg: "30%",sm:"100%",md:"70%", xs: "100%" },
    m: { lg: "1%", xs: "2%" },
  },
  LoadImg: {
    width: "90%",
    height: "20vh",
  },
  LoadProfileImg:{
    width: "200px",
    height: "200px",
    borderRadius:"100px"
  },
  DeleteIconBox:{
    marginLeft:"85%",
    color:"red"
  },
  Profileupload:{
  width:"60px",
  height:"60px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius:"30px",
  backgroundColor:"rgb(0,190,92)",
  "&:hover":{
    backgroundColor:"rgb(0,190,92)",

  }
},
ProfileuploadCard:{
  backgroundColor:"rgb(0,190,92)",
  "&:hover":{
    backgroundColor:"rgb(0,190,92)",

  }
},
ProfileuploadCardBadge:{
  backgroundColor:"grey",
  "&:hover":{
    backgroundColor:"grey",

  }

},
alert:{marginLeft:"10%"},
FieldsMainBox:{display:"flex",flexDirection:"column"},
Select:{  "&.MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
  border: "2px solid grey",
},
".MuiOutlinedInput-notchedOutline": {
  border: "2px solid grey",
  borderRadius: 1,
},
},
};
