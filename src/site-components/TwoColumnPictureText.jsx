"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import Grid from "./webflow_modules/Layout/components/Grid";
import Heading from "./webflow_modules/Basic/components/Heading";
import Image from "./webflow_modules/Basic/components/Image";
import Paragraph from "./webflow_modules/Basic/components/Paragraph";

export function TwoColumnPictureText({
  backgroundColorWhite = false,
  image1 = "https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e5f641dc40b6b8696972f3_Placeholder%20Image%20-%20Landscape.svg",
  image2 = "https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e5f641dc40b6b8696972f3_Placeholder%20Image%20-%20Landscape.svg",
  text1 = "Küche",
  text2 = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.",
  text3 = "Pool Restaurant",
  text4 = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.",
  title1 = "Unsere Genussteams",
  title2 = "Elias Lang & Team",
  title3 = "Eduard Bergmann & Team",
}) {
  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <Block className="section_layout131" tag="section">
        <Block className="padding-global" tag="div">
          <Block className="container-large" tag="div">
            <Block className="padding-section-large" tag="div">
              <Block className="layout131_component" tag="div">
                <Block className="margin-bottom margin-xxlarge" tag="div">
                  <Block className="text-align-center" tag="div">
                    <Block className="max-width-large align-center" tag="div">
                      <Heading tag="h1">{title1}</Heading>
                    </Block>
                  </Block>
                </Block>
                <Grid className="layout131_content" tag="div">
                  <Block className="layout131_item" tag="div">
                    <Block className="margin-bottom margin-medium" tag="div">
                      <Block className="layout131_image-wrapper" tag="div">
                        <Image
                          alt=""
                          className="layout131_image"
                          height="auto"
                          loading="lazy"
                          src={image1}
                          width="auto"
                        />
                      </Block>
                    </Block>
                    <Block className="margin-bottom margin-xsmall" tag="div">
                      <Block className="text-style-tagline" tag="div">
                        {text1}
                      </Block>
                    </Block>
                    <Block className="margin-bottom margin-small" tag="div">
                      <Heading className="heading-style-h2" tag="h3">
                        {title2}
                      </Heading>
                    </Block>
                    <Paragraph>{text2}</Paragraph>
                  </Block>
                  <Block className="layout131_item" tag="div">
                    <Block className="margin-bottom margin-medium" tag="div">
                      <Block className="layout131_image-wrapper" tag="div">
                        <Image
                          alt=""
                          className="layout131_image"
                          height="auto"
                          loading="lazy"
                          src={image2}
                          width="auto"
                        />
                      </Block>
                    </Block>
                    <Block className="margin-bottom margin-xsmall" tag="div">
                      <Block className="text-style-tagline" tag="div">
                        {text3}
                      </Block>
                    </Block>
                    <Block className="margin-bottom margin-small" tag="div">
                      <Heading className="heading-style-h2" tag="h3">
                        {title3}
                      </Heading>
                    </Block>
                    <Paragraph>{text4}</Paragraph>
                  </Block>
                </Grid>
              </Block>
            </Block>
          </Block>
        </Block>
        {backgroundColorWhite ? (
          <Block className="background-color-white" tag="div" />
        ) : null}
      </Block>
    </div>
  );
}
