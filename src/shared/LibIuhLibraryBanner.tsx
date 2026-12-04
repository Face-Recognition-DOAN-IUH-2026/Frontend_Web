"use client";
import { styled } from "@mui/material/styles";
import { LibIuhBox, LibIuhStack, LibIuhTypography } from "./primitives";
import { LIB_IUH_ASSETS } from "@/constants/figma-assets";
import { LIB_IUH_COLORS as C } from "@/constants/colors";

const LibIuhBannerRoot = styled(LibIuhBox)(({ theme }) => ({
  display: "flex", alignItems: "center", gap: 32, padding: 32,
  minHeight: 314, borderRadius: 4, backgroundColor: C.primary, color: C.white,
  [theme.breakpoints.down("sm")]: { padding: 24, minHeight: 0 },
}));
const LibIuhIllustration = styled("div")(({ theme }) => ({
  position: "relative", width: 233.847, height: 250, flexShrink: 0,
  [theme.breakpoints.down("md")]: { display: "none" },
}));
const LibIuhBannerCopy = styled(LibIuhStack)({ flex: 1 });
const LibIuhBannerText = styled(LibIuhTypography)({ color: "inherit" }) as typeof LibIuhTypography;
const LibIuhBannerTitle = styled(LibIuhBannerText)({ fontWeight: 700 }) as typeof LibIuhTypography;
const LibIuhIllustrationLayer = styled("span", { shouldForwardProp: (prop) => prop !== "bounds" })<{
  bounds: { left: number; top: number; width: number; height: number };
}>(({ bounds }) => ({
  position: "absolute",
  ...bounds,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));
const LibIuhIllustrationTransform = styled("span", { shouldForwardProp: (prop) => prop !== "layerTransform" })<{ layerTransform: string }>(({ layerTransform }) => ({
  display: "block",
  transformOrigin: "center",
  transform: layerTransform,
}));
const LibIuhIllustrationImage = styled("img")({ display: "block", maxWidth: "none" });

const layers = [["imgGroup11",166.49,58.03],["imgIllustrations3",121.48,183.84],["imgVector",123.53,182.35,0.06128125,0.7659375],["imgVector1",18.63,158.82],["imgVector2",28.43,110.78],["imgVector3",100.98,154.9],["imgVector4",124.51,145.1],["imgVector4",156.86,124.51],["imgVector5",124.51,185.29],["imgGroup12",42.3,84.6],["imgVector6",85.29,74.51],["imgVector7",132.35,80.39,-1,1],["imgVector8",147.06,103.92,-1,1],["imgVector9",117.65,115.69],["imgGroup1",93.82,227.22],["imgGroup4",95.99,210.95],["imgGroup3",81.34,219.09],["imgGroup2",69.96,214.21],["imgGroup7",74.3,227.77],["imgGroup8",88.94,243.49],["imgGroup6",102.49,219.63],["imgGroup9",26.57,233.73],["imgGroup13",121.48,0,1,1,1.83],["imgGroup5",36.33,5.97,1,-1,177.41],["imgGroup15",0,173.54]] as const;

const sizes = {"imgGroup1": [4.22172, 2.27066], "imgGroup11": [64.5337, 141.252], "imgGroup12": [49.5931, 121.519], "imgGroup13": [64.5335, 49.3318], "imgGroup15": [65.8894, 71.5833], "imgGroup2": [4.22199, 2.27159], "imgGroup3": [4.22194, 2.27189], "imgGroup4": [4.22157, 2.2718], "imgGroup5": [40.4369, 52.2256], "imgGroup6": [6.02052, 3.25368], "imgGroup7": [7.93845, 4.26742], "imgGroup8": [11.9306, 6.41318], "imgGroup9": [10.3037, 5.56839], "imgIllustrations3": [112.372, 66.1601], "imgVector": [32.0, 32.0], "imgVector1": [2.94118, 19.6079], "imgVector2": [2.94118, 30.3922], "imgVector3": [1.96078, 26.4706], "imgVector4": [0.980392, 31.3726], "imgVector5": [0.980392, 21.5686], "imgVector6": [10.7843, 9.80393], "imgVector7": [8.82353, 7.84314], "imgVector8": [7.84313, 5.88236], "imgVector9": [6.86274, 6.86275]} as const;

export default function LibIuhLibraryBanner() {
  return <LibIuhBannerRoot>
    <LibIuhBannerCopy spacing={2}>
      <LibIuhBannerTitle variant="h5" component="h1">
        Khơi nguồn tri thức, lan tỏa đam mê đọc sách và đồng hành cùng hành trình học tập suốt đời
      </LibIuhBannerTitle>
      <LibIuhBannerText variant="body1">
        Mỗi cuốn sách là một cánh cửa mở ra thế giới mới. Thư viện mang đến nguồn tài liệu phong phú, không gian học tập yên tĩnh và công cụ quản lý tiện lợi, giúp độc giả chủ động khám phá kiến thức, phát triển tư duy và nuôi dưỡng niềm yêu thích đọc sách mỗi ngày.
      </LibIuhBannerText>
    </LibIuhBannerCopy>
    <LibIuhIllustration aria-hidden="true" data-figma-node="2010:580">
      {layers.map((layer, index) => {
        const [asset, left, top] = layer;
        const sx = layer[3] ?? 1;
        const sy = layer[4] ?? 1;
        const rotate = layer[5] ?? 0;
        const [width, height] = sizes[asset];
        const boxWidth = asset === "imgGroup13" ? 66.08 : asset === "imgGroup5" ? 42.757 : width * Math.abs(sx);
        const boxHeight = asset === "imgGroup13" ? 51.372 : asset === "imgGroup5" ? 54.001 : height * Math.abs(sy);
        return (
          <LibIuhIllustrationLayer key={index} data-figma-asset={asset} bounds={{ left, top, width: boxWidth, height: boxHeight }}>
            <LibIuhIllustrationTransform layerTransform={`rotate(${rotate}deg) scale(${sx}, ${sy})`}>
              <LibIuhIllustrationImage src={LIB_IUH_ASSETS[asset]} alt="" />
            </LibIuhIllustrationTransform>
          </LibIuhIllustrationLayer>
        );
      })}
    </LibIuhIllustration>
  </LibIuhBannerRoot>;
}
