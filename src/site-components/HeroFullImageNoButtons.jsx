"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import Heading from "./webflow_modules/Basic/components/Heading";
import Image from "./webflow_modules/Basic/components/Image";
import Paragraph from "./webflow_modules/Basic/components/Paragraph";

export function HeroFullImageNoButtons({
  bigStar = false,
  image = "https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e641ccf59a99db2479d018_Frau%20im%20Tum%20am%20Tannerhof.png",
  text = (
    <>
      {
        "Gesucht…gefunden! Ein Zuhause auf Zeit. In Bayrischzell, umgeben von duftenden Almwiesen, kristallklaren Bergseen, Tälern und Bergen."
      }
      <br />
      {"Ein Rückzugsort mit Charakter."}
    </>
  ),
  title = "Mein Versteck in den Bergen",
}) {
  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <Block className="section_header30 text-color-white" tag="header">
        <Block className="padding-global" tag="div">
          <Block className="container-medium" tag="div">
            <Block className="header30_content" tag="div">
              <Block className="padding-section-small" tag="div">
                <Block className="header30_content-wrapper" tag="div">
                  {!bigStar ? (
                    <Block className="tannerhof_star_wrapper-small" tag="div" />
                  ) : null}
                  {bigStar ? (
                    <Block className="tannerhof_star_wrapper-big" tag="div" />
                  ) : null}
                  <Block className="text-align-center" tag="div">
                    <Block className="max-width-full align-center" tag="div">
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
        </Block>
        <Block className="header30_background-image-wrapper" tag="div">
          <Block className="image-overlay-layer" tag="div" />
          <Image
            alt=""
            className="header30_background-image"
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
