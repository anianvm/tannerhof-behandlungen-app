"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import Grid from "./webflow_modules/Layout/components/Grid";
import Image from "./webflow_modules/Basic/components/Image";
import RichText from "./webflow_modules/Basic/components/RichText";

export function ImageLeftTexRightNoButtonNoHeadline({
  image = "https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e6410897bf69382cb82934_Hu%CC%88ttenturm%20Zimmer%20Bett%20Blick.JPG",
  switchProp = false,
  textContent = "",
}) {
  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <Block className="section_layout192" tag="section">
        {switchProp ? (
          <Block className="background-color-white" tag="div" />
        ) : null}
        <Block className="padding-global" tag="div">
          <Block className="container-large" tag="div">
            <Block className="padding-section-medium" tag="div">
              <Block className="layout192_component" tag="div">
                <Grid className="layout192_content" tag="div">
                  <Block className="layout192_image-wrapper" tag="div">
                    <Image
                      alt=""
                      className="imagenozoom_image"
                      height="auto"
                      loading="lazy"
                      src={image}
                      width="auto"
                    />
                  </Block>
                  <Block
                    className="layout192_content-right"
                    id="w-node-_6037b980-ba65-2632-d661-dff843d1be69-43d1be60"
                    tag="div"
                  >
                    <RichText className="text-rich-text" slot="" tag="div">
                      {textContent}
                    </RichText>
                  </Block>
                </Grid>
              </Block>
            </Block>
          </Block>
        </Block>
      </Block>
    </div>
  );
}
