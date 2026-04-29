"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import Heading from "./webflow_modules/Basic/components/Heading";
import Image from "./webflow_modules/Basic/components/Image";
import Link from "./webflow_modules/Basic/components/Link";
import Paragraph from "./webflow_modules/Basic/components/Paragraph";

export function HeroFullImageOneButton({
  image = "https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e6410897bf69382cb82934_Hu%CC%88ttenturm%20Zimmer%20Bett%20Blick.JPG",
  kleinerStern = false,

  link = {
    href: "#",
  },

  text1 = "Neue alpine Architektur: unsere vier Hüttentürme am Berghang oberhalb des Tannerhofs. Auf 3 Etagen stapeln sich die Zimmer kühn übereinander. Erreicht werden die oberen Stockwerke über eine innenliegende Außentreppe. Holzschindel. Weitblick. Drüber stehen.",
  text2 = "Jetzt Buchen",
  title = "Die Hüttentürme",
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
          <Block className="container-large" tag="div">
            <Block className="header30_content" tag="div">
              <Block className="padding-section-small" tag="div">
                <Block className="header30_content-wrapper" tag="div">
                  {kleinerStern ? (
                    <Block className="tannerhof_star_wrapper-small" tag="div" />
                  ) : null}
                  {!kleinerStern ? (
                    <Block className="tannerhof_star_wrapper-big" tag="div" />
                  ) : null}
                  <Block className="text-align-center" tag="div">
                    <Block className="max-width-full align-center" tag="div">
                      <Block className="margin-bottom margin-small" tag="div">
                        <Heading tag="h1">{title}</Heading>
                      </Block>
                      <Paragraph className="text-weight-bold">
                        {text1}
                      </Paragraph>
                      <Block className="margin-top margin-medium" tag="div">
                        <Block className="button-group is-center" tag="div">
                          <Link
                            block=""
                            button={true}
                            className="button is-secondary is-alternate"
                            options={link}
                          >
                            {text2}
                          </Link>
                        </Block>
                      </Block>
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
