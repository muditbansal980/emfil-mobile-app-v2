import { Dimensions } from "react-native";
import Svg, { Pattern, Rect, Path } from "react-native-svg";

const { width, height } = Dimensions.get("window");

export default function GridBackground() {
  return (
    <Svg
      width={width}
      height={height}
      style={{
        position: "absolute",
      }}
    >
      <Pattern
        id="grid"
        width="30"
        height="30"
        patternUnits="userSpaceOnUse"
      >
        <Path
          d="M 30 0 L 0 0 0 30"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />
      </Pattern>

      <Rect width="100%" height="100%" fill="url(#grid)" />
    </Svg>
  );
}