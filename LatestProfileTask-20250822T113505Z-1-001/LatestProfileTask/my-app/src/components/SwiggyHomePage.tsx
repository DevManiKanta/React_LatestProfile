import React, { useState } from "react";
import { Box, Paper, Typography } from "@mui/material";
import { SwiggyStyling } from "./SwiggyStyle";
import { SwiggyData } from "../utils/data";
import { Rate } from "../assets/Assets";
import { Filter } from "../assets/Assets";
import Button from "@mui/material/Button";
import Modal from "@mui/material/Modal";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import { filterItems } from "../utils/data";
import Checkbox from "@mui/material/Checkbox";
const SwiggyHomePage = () => {
  const [open, setOpen] = React.useState(false);
  const [Fooditems, setFoodItems] = useState(SwiggyData);
  const [checkBox, setCheckBox] = useState({
    "Rating4.5+": false,
    "Rating4.3+": false,
    Veg: false,
    NonVeg: false,
  });
  const [myFilterItems, setMyFilterItems] = useState(filterItems);
  const label = { inputProps: { "aria-label": "Checkbox demo" } };
  const toggle = (myId: number) => {
    console.log(myId);
    const LatestData = myFilterItems.map((Item) => {
      if (Item.id === myId) {
        return { ...Item, Icon: true };
      } else {
        return { ...Item, Icon: false };
      }
    });
    setMyFilterItems(LatestData);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCheckBox({
      ...checkBox,
      [event.target.name]: event.target.checked,
    });
  };
  const SortbyRating = () => {
    if (checkBox["Rating4.5+"] === true) {
      const HighRate = SwiggyData.filter((Item) => {
        return Item.Rating === "4.5";
      });
      setFoodItems(HighRate);
      handleClose();
    }
    if (checkBox["Rating4.3+"] === true) {
      const Lowrating = SwiggyData.filter((Item) => {
        return Item.Rating === "4.3";
      });
      setFoodItems(Lowrating);
      handleClose();
    }
    if (checkBox.NonVeg === true) {
      const NonVeg = SwiggyData.filter((Item) => {
        return Item.Item === "NonVeg";
      });
      setFoodItems(NonVeg);
      handleClose();
    }
    if (checkBox.Veg === true) {
      const VegItem = SwiggyData.filter((Item) => {
        return Item.Item === "Veg";
      });
      setFoodItems(VegItem);
      handleClose();
    }
  };

  const ClearFilter = () => {
    window.location.reload();
  };
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const PureVeg = () => {
    const VegItem = SwiggyData.filter((Item) => {
      return Item.Item === "Veg";
    });
    setFoodItems(VegItem);
  };
  const SortingItems = () => {
    const Rating4 = Fooditems.filter((Item) => {
      return Item.Rating > "4";
    });

    setFoodItems(Rating4);
  };
  return (
    <Box>
      <Box>
        <Modal
          open={open}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box sx={SwiggyStyling.ModelBox}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                p: 2,
              }}
            >
              <Typography sx={SwiggyStyling.MainFilterFont}>Filter</Typography>
              <Box onClick={handleClose}>
                <CancelOutlinedIcon />
              </Box>
            </Box>
            <Box
              sx={{
                border: "1px solid grey",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: "10px",
                gap: "30%",
                height: "40vh",
                p: 2,
              }}
            >
              <Box
                sx={{
                  width: "30%",
                  display: "flex",
                  justifyContent: "flex-start",
                  flexDirection: "column",
                  gap: "5%",
                  height: "40vh",
                }}
              >
                <Typography sx={SwiggyStyling.Ratingtext}>Sort</Typography>
                {myFilterItems.map((Item) => {
                  return (
                    <Box key={Item.id}>
                      <Typography
                        onClick={() => toggle(Item.id)}
                        sx={SwiggyStyling.Ratingtext}
                      >
                        {Item.HeadingaName}
                      </Typography>
                    </Box>
                  );
                })}
              </Box>
              <Box
                sx={{
                  width: "60%",
                  display: "flex",
                  justifyContent: "flex-start",
                  flexDirection: "column",
                  gap: "5%",
                  height: "40vh",
                }}
              >
                <Typography>FILTER BY</Typography>
                {myFilterItems.map((Item) => (
                  <>
                    {Item.Icon === true && Item.HeadingaName === "Ratings" ? (
                      <Box>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "flex-start",
                            cursor: "pointer",
                          }}
                        >
                          <Checkbox
                            {...label}
                            defaultChecked
                            name="Rating4.5+"
                            checked={checkBox["Rating4.5+"]}
                            onChange={handleChange}
                          />
                          <Typography>Ratings 4.5+</Typography>
                        </Box>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "flex-start",
                          }}
                        >
                          <Checkbox
                            {...label}
                            defaultChecked
                            name="Rating4.3+"
                            checked={checkBox["Rating4.3+"]}
                            onChange={handleChange}
                          />
                          <Typography>Ratings 4.3</Typography>
                        </Box>
                      </Box>
                    ) : (
                      ""
                    )}
                    {Item.Icon && Item.HeadingaName === "Veg/Non-Veg" ? (
                      <Box>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "flex-start",
                          }}
                        >
                          <Checkbox
                            {...label}
                            defaultChecked
                            name="Veg"
                            checked={checkBox.Veg}
                            onChange={handleChange}
                          />
                          <Typography>Veg</Typography>
                        </Box>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "flex-start",
                          }}
                        >
                          <Checkbox
                            {...label}
                            defaultChecked
                            name="NonVeg"
                            checked={checkBox.NonVeg}
                            onChange={handleChange}
                          />
                          <Typography>NonVeg</Typography>
                        </Box>
                      </Box>
                    ) : (
                      ""
                    )}
                  </>
                ))}
              </Box>
            </Box>
            <Paper
              elevation={3}
              sx={{
                width: "100%",
                height: "8vh",
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <Button sx={SwiggyStyling.clearButton} onClick={ClearFilter}>
                Clear Filters
              </Button>
              <Button sx={SwiggyStyling.ApplyBtn} onClick={SortbyRating}>
                Apply
              </Button>
            </Paper>
          </Box>
        </Modal>
      </Box>
      <Box sx={SwiggyStyling.Box1}>
        <Typography sx={SwiggyStyling.RestaurentFont}>
          Restaurants with online food delivery in Hyderabad
        </Typography>
      </Box>
      <Box sx={SwiggyStyling.Box2}>
        <Box sx={SwiggyStyling.FilterBtn} onClick={handleOpen}>
          <Typography>Filter</Typography>
          <Box
            component={"img"}
            src={Filter}
            sx={{ width: "25px", height: "25px", borderRadius: "7px" }}
          />
        </Box>
        <Box sx={SwiggyStyling.FilterBtn}>
          <Typography sx={SwiggyStyling.optionText} onClick={SortingItems}>
            Ratings 4.0+
          </Typography>
        </Box>
        <Box sx={SwiggyStyling.FilterBtn}>
          <Typography sx={SwiggyStyling.optionText} onClick={PureVeg}>
            Pure Veg
          </Typography>
        </Box>
      </Box>
      <Box
        sx={{
          mt: "2%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "7%",
        }}
      >
        {Fooditems.map((EachItem) => {
          return (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                width: { lg: "19%", xs: "90%", sm: "30%", md: "25%" },
                justifyContent: "flex-start",
                alignItems: "centre",
                cursor: "pointer",
                mt: "1%",
                "&:hover": {
                  transform: "scale(1.1)",
                  transition: "all .2s ease-in-out",
                },
              }}
            >
              <Paper elevation={2} sx={SwiggyStyling.PaperStyle}>
                <Box
                  component={"img"}
                  src={EachItem.img}
                  sx={SwiggyStyling.Img}
                />
              </Paper>
              <Typography sx={SwiggyStyling.textStyle}>
                {EachItem.Name}
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Box
                  component={"img"}
                  src={Rate}
                  sx={{ width: "15px", height: "15px", borderRadius: "7px" }}
                />
                <Typography sx={SwiggyStyling.textStyle}>
                  {EachItem.Rating} {EachItem.Time}
                </Typography>
              </Box>
              <Typography sx={SwiggyStyling.optionTextLocation}>
                {EachItem.description}
              </Typography>
              <Typography sx={SwiggyStyling.optionTextLocation}>
                {EachItem.Location}
              </Typography>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default SwiggyHomePage;
