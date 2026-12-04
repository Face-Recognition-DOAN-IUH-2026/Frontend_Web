"use client";

import { styled } from "@mui/material/styles";
import DatePicker from "antd/es/date-picker";

const LibIuhDateRangePicker = styled(DatePicker.RangePicker)(({ theme }) => ({
  "&&": {
    width: "100%",
    height: 36,
    borderRadius: 8,
    borderColor: theme.palette.divider,
    backgroundColor: theme.palette.mode === "dark" ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)",
  },
}));

export default LibIuhDateRangePicker;
