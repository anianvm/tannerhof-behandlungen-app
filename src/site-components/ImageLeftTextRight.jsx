"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import Grid from "./webflow_modules/Layout/components/Grid";
import Heading from "./webflow_modules/Basic/components/Heading";
import Image from "./webflow_modules/Basic/components/Image";
import Link from "./webflow_modules/Basic/components/Link";
import Paragraph from "./webflow_modules/Basic/components/Paragraph";

export function ImageLeftTextRight({
  image = "https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e5f641dc40b6b8696972eb_placeholder-image.svg",

  link = {
    href: "#",
  },

  switchProp = false,
  text1 = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.",
  text2 = "Anfragen",
  title = "Medium length section heading goes here",
}) {
  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <Block className="section_layout192" tag="section">
        <Block className="padding-global" tag="div">
          <Block className="container-large" tag="div">
            <Block className="padding-section-medium" tag="div">
              <Block className="layout192_component" tag="div">
                <Grid className="layout192_content" tag="div">
                  <Link
                    block="inline"
                    button={false}
                    className="layout192_image-wrapper"
                    options={link}
                  >
                    <Image
                      alt=""
                      className="layout192_image"
                      height="auto"
                      loading="lazy"
                      src={image}
                      width="auto"
                    />
                  </Link>
                  <Block
                    className="layout192_content-right"
                    id="w-node-_50f00866-e9c7-7482-3b3d-20787a7bf96f-7a7bf967"
                    tag="div"
                  >
                    <Block className="margin-bottom margin-small" tag="div">
                      <Heading tag="h2">{title}</Heading>
                    </Block>
                    <Paragraph>{text1}</Paragraph>
                    <Block className="margin-top margin-medium" tag="div">
                      <Block className="button-group" tag="div">
                        <Link
                          block=""
                          button={true}
                          className="button is-secondary is-small"
                          id="w-node-_50f00866-e9c7-7482-3b3d-20787a7bf977-7a7bf967"
                          options={link}
                        >
                          {text2}
                        </Link>
                      </Block>
                    </Block>
                  </Block>
                </Grid>
              </Block>
            </Block>
          </Block>
        </Block>
        {switchProp ? (
          <Block className="background-color-white" tag="div" />
        ) : null}
      </Block>
    </div>
  );
}
