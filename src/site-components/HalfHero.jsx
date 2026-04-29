"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import Heading from "./webflow_modules/Basic/components/Heading";
import Image from "./webflow_modules/Basic/components/Image";
import Paragraph from "./webflow_modules/Basic/components/Paragraph";

export function HalfHero({
  image = "https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e5f641dc40b6b8696972eb_placeholder-image.svg",
  text = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. ",
  title = "Short heading here",
}) {
  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <Block className="section_header65 text-color-white" tag="header">
        <Block className="padding-global" tag="div">
          <Block className="container-large" tag="div">
            <Block className="padding-section-medium" tag="div">
              <Block className="header65_component" tag="div">
                <Block className="tannerhof_star_wrapper-small" tag="div" />
                <Block className="text-align-center" tag="div">
                  <Block className="max-width-large align-center" tag="div">
                    <Block className="margin-bottom margin-small" tag="div">
                      <Heading tag="h1">{title}</Heading>
                    </Block>
                    <Paragraph className="text-weight-bold">{text}</Paragraph>
                  </Block>
                </Block>
              </Block>
            </Block>
          </Block>
        </Block>
        <Block className="header65_background-image-wrapper" tag="div">
          <Block className="image-overlay-layer" tag="div" />
          <Image
            alt=""
            className="header65_background-image"
            height="auto"
            loading="eager"
            src={image}
            width="auto"
          />
        </Block>
      </Block>
    </div>
  );
}
