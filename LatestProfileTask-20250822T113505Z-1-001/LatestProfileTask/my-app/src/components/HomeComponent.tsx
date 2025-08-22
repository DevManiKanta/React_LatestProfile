import React, { useState } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import { HomeStyiling } from "./HomeStyle";
import { profileImage } from "../assets/Assets";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import EditIcon from "@mui/icons-material/Edit";
import { Fielddata } from "../utils/data";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import { Formik, Form } from "formik";
import { phoneRegExp } from "../assets/regex/regex";
import { SingleField } from "../utils/data";
import DeleteIcon from "@mui/icons-material/Delete";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import Alert from "@mui/material/Alert";
import * as Yup from "yup";
const validationSchema = Yup.object().shape({
  First: Yup.string().required("First Name is required"),
  Last: Yup.string().required("Last Name is required"),
  phone: Yup.string()
    .required("Mobile number is required")
    .matches(phoneRegExp, "Phone number is not valid")
    .min(10, "too short")
    .max(10, "too long"),
  Email: Yup.string()
    .email("Enter a valid email")
    .required("Email is required"),
  DateofBirth: Yup.string().required("Date of birth is required"),
  NationalInsuranceNumber: Yup.string().required(
    "National insurance number is required"
  ),
  DrivingLicenseNumber: Yup.string().required(
    "Driving license number is required"
  ),
  DrivingLicenseExpirydate: Yup.string().required(
    "Driving license expiry date is required"
  ),
});
const HomeComponent = () => {
  const [icon, setIcon] = useState(true);
  const [DataAdd, setDataAdd] = useState(false);
  const [data, setData] = useState([
    { id: 1, text: "My Profile", active: true },
    { id: 2, text: "Change Password", active: false },
  ]);
  const [imagevalue, setImageValue] = useState({
    profileImage: "",
    FirstImage: "",
    SecondImage: "",
    ThirdImage: "",
  });
  const [badgesector, setBadgeSector] = React.useState({
    badgeColor: "",
    sector: "",
  });
  const ChangeIcon = () => {
    setIcon(!icon);
  };
  const handleChange = (event: SelectChangeEvent) => {
    setBadgeSector({ ...badgesector, [event.target.name]: event.target.value });
  };
  const uploadImage = (event: any) => {
    const myFile = URL.createObjectURL(event.target.files[0]);
    setImageValue({ ...imagevalue, [event.target.name]: myFile });
  };
  const toggle = (myId: number) => {
    const LatestData = data.map((Item) => {
      if (Item.id === myId) {
        return { ...Item, active: true };
      } else {
        return { ...Item, active: false };
      }
    });
    setData(LatestData);
  };
  const DeleteImage = (myId:number) => {
       switch (myId) {
         case 0:
           setImageValue({ ...imagevalue, FirstImage: "" });
           break;
         case 1:
           setImageValue({ ...imagevalue, SecondImage: "" });
           break;
         case 2:
           setImageValue({ ...imagevalue, ThirdImage: "" });
           break;
         default:
           break;
       }
  };
  const Canceldata = () => {
    window.location.reload();
  };
  const cancelProfile = () => {
    setImageValue({ ...imagevalue, profileImage: "" });
  };
  return (
    <Formik
      initialValues={{
        First: "",
        Last: "",
        phone: "",
        Email: "",
        DateofBirth: "",
        NationalInsuranceNumber: "",
        DrivingLicenseNumber: "",
        DrivingLicenseExpirydate: "",
      }}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        setDataAdd(true);
        setTimeout(() => {
          window.location.reload();
        }, 1500);
      }}
    >
      {({ errors, touched, setFieldValue }: any) => (
        <Form>
          <Box sx={HomeStyiling.parent}>
            <Box sx={HomeStyiling.Box1}>
              {data.map((Item) => {
                return (
                  <Typography
                    key={Item.id}
                    sx={
                      !Item.active
                        ? { ...HomeStyiling.text,color:"grey" }
                        : {
                            ...HomeStyiling.text,
                            textDecoration: "underline rgb(67,74,126) 12%",
                            textUnderlineOffset: {
                              lg: "39px",
                              sm: "38px",
                              md: "39px",
                              xs: "38px",
                            },
                          }
                    }
                    onClick={() => toggle(Item.id)}
                  >
                    {Item.text}
                  </Typography>
                );
              })}
              {DataAdd && (
                <Alert
                  sx={HomeStyiling.alert}
                  variant="filled"
                  severity="success"
                >
                  Data Added sucessfully
                </Alert>
              )}
            </Box>
            {data.map((Item) => (
              <>
                {Item.active && Item.text === "My Profile" ? (
                  <Box sx={HomeStyiling.ProfileBox}>
                    <Box sx={HomeStyiling.Imageuploadcontainer}>
                      <Box sx={HomeStyiling.ImageuploadBox}>
                        {icon ? (
                          <Box
                            id="4"
                            component={"img"}
                            src={profileImage}
                            sx={HomeStyiling.LoadProfileImg}
                          />
                        ) : (
                          <>
                            {imagevalue.profileImage.length > 0 ? (
                              <Box
                                id="4"
                                component={"img"}
                                src={imagevalue.profileImage}
                                sx={HomeStyiling.LoadProfileImg}
                              />
                            ) : (
                              <Box
                            id="4"
                            component={"img"}
                            src={profileImage}
                            sx={HomeStyiling.LoadProfileImg}
                          />
                            )}
                          </>
                        )}
                      </Box>
                      <Box sx={HomeStyiling.MarkBox}>
                        {icon ? (
                          <CheckCircleOutlineIcon />
                        ) : (
                          <Button
                            variant="contained"
                            component="label"
                            sx={HomeStyiling.Profileupload}
                          >
                            {<EditIcon />}
                            <input
                              type="file"
                              hidden
                              name="profileImage"
                              onChange={uploadImage}
                            />
                          </Button>
                        )}
                      </Box>
                      {icon ? (
                        <Button
                          variant="outlined"
                          sx={HomeStyiling.Button}
                          onClick={ChangeIcon}
                        >
                          Edit profile
                        </Button>
                      ) : (
                        <Button
                          variant="outlined"
                          sx={HomeStyiling.Button}
                          onClick={cancelProfile}
                        >
                          Cancel Image
                        </Button>
                      )}
                    </Box>
                    <Box sx={HomeStyiling.FieldsMainBox}>
                      <Box sx={HomeStyiling.MapedBox}>
                        {Fielddata.map((EachItem) => {
                          return (
                            <Box
                              key={EachItem.id}
                              sx={HomeStyiling.IndividualBox}
                            >
                              <Typography sx={HomeStyiling.Name}>
                                {EachItem.Name}
                              </Typography>
                              <TextField
                                sx={HomeStyiling.textField}
                                type={EachItem.Icon ? "date" : "text"}
                                name={String(EachItem.fieldName)}
                                onChange={(e) => {
                                  const { name, value } = e.target;
                                  setFieldValue(name, value);
                                }}
                                error={
                                  errors[EachItem.fieldName] &&
                                  touched[EachItem.fieldName]
                                }
                                helperText={
                                  errors[EachItem.fieldName] &&
                                  touched[EachItem.fieldName]
                                    ? errors[EachItem.fieldName]
                                    : ""
                                }
                                InputLabelProps={{
                                  style: {
                                    fontWeight:"bold"
                                  },
                                }}

                              />
                            </Box>
                          );
                        })}
                      </Box>
                      <Box sx={HomeStyiling.MainSelectBox}>
                        <Box sx={HomeStyiling.SelectBox}>
                          <FormControl fullWidth>
                            <Typography sx={HomeStyiling.Name}>
                              Badge color
                            </Typography>
                            <Select
                              sx={HomeStyiling.Select}
                              labelId="demo-simple-select-label"
                              name={"badgeColor"}
                              id="demo-simple-select"
                              value={badgesector.badgeColor}
                              onChange={handleChange}
                            >
                              <MenuItem value={"None"}>None</MenuItem>
                              <MenuItem value={"red"}>Red</MenuItem>
                              <MenuItem value={"Blue"}>Blue</MenuItem>
                              <MenuItem value={"Green"}>Green</MenuItem>
                            </Select>
                          </FormControl>
                        </Box>
                        <Box sx={HomeStyiling.secondfIndividualBox}>
                          {SingleField.map((singleItem) => {
                            return (
                              <>
                                <Typography sx={HomeStyiling.Name}>
                                  {singleItem.Name}
                                </Typography>
                                <TextField
                                  sx={HomeStyiling.textField}
                                  name={String(singleItem.fieldName)}
                                />
                              </>
                            );
                          })}
                        </Box>
                        <Box sx={HomeStyiling.SelectBox}>
                          <FormControl fullWidth>
                            <Typography sx={HomeStyiling.Name}>
                              Sector
                            </Typography>
                            <Select
                              sx={HomeStyiling.Select}
                              labelId="demo-simple-select-label"
                              id="demo-simple-select"
                              name={"sector"}
                              value={badgesector.sector}
                              onChange={handleChange}
                            >
                              <MenuItem value={"None"}>None</MenuItem>
                              <MenuItem value={"Sector1"}>Sector 1</MenuItem>
                              <MenuItem value={"Sector2"}>Sector 2</MenuItem>
                              <MenuItem value={"Sector3"}>Sector 3</MenuItem>
                            </Select>
                          </FormControl>
                        </Box>
                      </Box>
                      <Box>
                        <Typography sx={HomeStyiling.Driving}>
                          Driving license
                        </Typography>
                        <Box sx={HomeStyiling.CardParentBox}>
                          <Box sx={HomeStyiling.EachCardBox}>
                            <Typography sx={HomeStyiling.Front}>
                              Front Side
                            </Typography>
                            <Box sx={HomeStyiling.EachCard}>
                              {imagevalue.FirstImage.length > 0 && (
                                <Box
                                  sx={HomeStyiling.DeleteIconBox}
                                  onClick={() => DeleteImage(0)}
                                >
                                  <DeleteIcon />
                                </Box>
                              )}
                              {imagevalue.FirstImage.length > 0 ? (
                                <Box
                                  component={"img"}
                                  sx={HomeStyiling.LoadImg}
                                  src={imagevalue.FirstImage}
                                />
                              ) : (
                                <Button
                                  variant="contained"
                                  component="label"
                                  startIcon={<CloudUploadIcon />}
                                  sx={HomeStyiling.ProfileuploadCard}
                                >
                                  <input
                                    type="file"
                                    hidden
                                    name="FirstImage"
                                    value={imagevalue.FirstImage}
                                    onChange={uploadImage}
                                  />
                                        upload Image
                                </Button>
                              )}
                            </Box>
                          </Box>
                          <Box sx={HomeStyiling.EachCardBox}>
                            <Typography sx={HomeStyiling.Front}>
                              Back Side
                            </Typography>
                            <Box sx={HomeStyiling.EachCard}>
                              {imagevalue.SecondImage.length > 0 && (
                                <Box sx={HomeStyiling.DeleteIconBox}>
                                  <DeleteIcon onClick={() => DeleteImage(1)} />
                                </Box>
                              )}
                              {imagevalue.SecondImage.length > 0 ? (
                                <Box
                                  component={"img"}
                                  sx={HomeStyiling.LoadImg}
                                  src={imagevalue.SecondImage}
                                />
                              ) : (
                                <Button
                                  variant="contained"
                                  component="label"
                                  startIcon={<CloudUploadIcon />}
                                  sx={HomeStyiling.ProfileuploadCard}
                                >
                                        upload Image
                                  <input
                                    type="file"
                                    hidden
                                    name="SecondImage"
                                    value={imagevalue.SecondImage}
                                    onChange={uploadImage}
                                  />
                                </Button>
                              )}
                            </Box>
                          </Box>
                        </Box>
                        <Box sx={HomeStyiling.BillParent}>
                          <Typography sx={HomeStyiling.Bill}>
                            Bill/Badge
                          </Typography>
                          <Box sx={HomeStyiling.EachCard}>
                            {imagevalue.ThirdImage.length > 0 && (
                              <Box sx={HomeStyiling.DeleteIconBox}>
                                <DeleteIcon onClick={() => DeleteImage(2)} />
                              </Box>
                            )}
                            {imagevalue.ThirdImage.length > 0 ? (
                              <Box
                                id="3"
                                component={"img"}
                                src={imagevalue.ThirdImage}
                                sx={HomeStyiling.LoadImg}
                              />
                            ) : (
                              <Button
                                variant="contained"
                                component="label"
                                startIcon={<CloudUploadIcon />}
                                sx={HomeStyiling.ProfileuploadCardBadge}
                              >
                                upload Image
                                <input
                                  type="file"
                                  hidden
                                  name="ThirdImage"
                                  value={imagevalue.ThirdImage}
                                  onChange={uploadImage}
                                />
                              </Button>
                            )}
                          </Box>
                        </Box>
                      </Box>
                      <Box sx={HomeStyiling.MainbtnBox}>
                        <Button
                          sx={HomeStyiling.CancelBtn}
                          onClick={Canceldata}
                        >
                          Cancel
                        </Button>
                        <Button sx={HomeStyiling.saveBtn} type="submit">
                          Save
                        </Button>
                      </Box>
                    </Box>
                  </Box>
                ) : (
                  <Box></Box>
                )}
              </>
            ))}
          </Box>
        </Form>
      )}
    </Formik>
  );
};

export default HomeComponent;
