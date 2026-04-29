"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import Grid from "./webflow_modules/Layout/components/Grid";
import Heading from "./webflow_modules/Basic/components/Heading";
import Image from "./webflow_modules/Basic/components/Image";
import Paragraph from "./webflow_modules/Basic/components/Paragraph";

export function ImageRightTextLeftNoButton({
  image = "https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e5f641dc40b6b8696972eb_placeholder-image.svg",
  text = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.",
  title = "Medium length section heading goes here",
}) {
  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <Block className="section_layout1" tag="section">
        <Block className="padding-global" tag="div">
          <Block className="container-large" tag="div">
            <Block className="padding-section-medium" tag="div">
              <Block className="layout1_component" tag="div">
                <Grid className="layout1_content" tag="div">
                  <Block className="layout1_content-left" tag="div">
                    <Block className="margin-bottom margin-small" tag="div">
                      <Heading tag="h2">{title}</Heading>
                    </Block>
                    <Paragraph>{text}</Paragraph>
                  </Block>
                  <Block className="layout1_image-wrapper" tag="div">
                    <Image
                      alt=""
                      className="imagenozoom_image"
                      height="auto"
                      loading="lazy"
                      src={image}
                      width="auto"
                    />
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
