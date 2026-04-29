import * as React from "react";
import * as Types from "./webflow_modules/types";

declare function ImageRightTextLeft(props: {
  image?: Types.Asset.Image;
  link?: Types.Basic.Link;
  switchProp?: Types.Boolean.Boolean;
  text1?: React.ReactNode;
  text2?: React.ReactNode;
  title?: React.ReactNode;
}): React.JSX.Element;
