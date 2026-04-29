"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import Grid from "./webflow_modules/Layout/components/Grid";
import Heading from "./webflow_modules/Basic/components/Heading";
import Image from "./webflow_modules/Basic/components/Image";
import Link from "./webflow_modules/Basic/components/Link";

export function SectionThreecolumnpictext({
  image1 = "https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e642a373313fead0fe3da3_See%20Tannerhof%20Immune%20Booster.jpg",
  image2 = "https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e642a373313fead0fe3da3_See%20Tannerhof%20Immune%20Booster.jpg",
  image3 = "https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e642a373313fead0fe3da3_See%20Tannerhof%20Immune%20Booster.jpg",

  link1 = {
    href: "#",
  },

  link2 = {
    href: "#",
  },

  link3 = {
    href: "#",
  },

  switchProp = false,
  text1 = "Frühstück, Mittagsnack und 3 Gang Abend-Menü für Übernachtungsgäste",
  text2 = "Mehr Erfahren",
  text3 = "Low Carb Essen für Übernachtungsgäste",
  text4 = "Mehr Erfahren",
  text5 = "5 Gänge Menü – separat buchbar, auch ohne Übernachten.",
  text6 = "Mehr Erfahren",
  title1 = "Tannerhof entdecken",
  title2 = "3/4 Takt",
  title3 = "Schlanke Tanne",
  title4 = "Restaurant Pool",
}) {
  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <Block className="section_threecolumnpictext" tag="section">
        <Block className="padding-global" tag="div">
          <Block className="container-large" tag="div">
            <Block className="padding-section-large" tag="div">
              <Block className="margin-bottom margin-xxlarge" tag="div">
                <Block className="text-align-center" tag="div">
                  <Heading tag="h1">{title1}</Heading>
                </Block>
              </Block>
              <Block className="threecolumnpictext_component" tag="div">
                <Grid className="threecolumnpictext_list" tag="div">
                  <Block className="threecolumnpictext_item-copy" tag="div">
                    <Block className="layout235_item_content-wrapper" tag="div">
                      <Block className="margin-bottom margin-small" tag="div">
                        <Block className="layout178_image-wrapper" tag="div">
                          <Image
                            alt=""
                            className="layout235_image"
                            height="auto"
                            loading="lazy"
                            src={image1}
                            width="auto"
                          />
                        </Block>
                      </Block>
                      <Block className="margin-bottom margin-xsmall" tag="div">
                        <Heading className="heading-style-h2" tag="h3">
                          {title2}
                        </Heading>
                      </Block>
                      <Block className="margin-bottom margin-xsmall" tag="div">
                        <Block className="text-weight-medium" tag="div">
                          {text1}
                        </Block>
                      </Block>
                    </Block>
                    <Block className="margin-top margin-medium" tag="div">
                      <Block className="button-group" tag="div">
                        <Link
                          block=""
                          button={true}
                          className="button is-secondary"
                          id="w-node-_507e4028-2c3d-b390-8594-5888f9166259-f9166242"
                          options={link1}
                        >
                          {text2}
                        </Link>
                      </Block>
                    </Block>
                  </Block>
                  <Block
                    className="threecolumnpictext_item-copy"
                    id="w-node-_507e4028-2c3d-b390-8594-5888f916625b-f9166242"
                    tag="div"
                  >
                    <Block className="layout235_item_content-wrapper" tag="div">
                      <Block className="margin-bottom margin-small" tag="div">
                        <Block className="layout178_image-wrapper" tag="div">
                          <Image
                            alt=""
                            className="layout235_image"
                            height="auto"
                            loading="lazy"
                            src={image2}
                            width="auto"
                          />
                        </Block>
                      </Block>
                      <Block className="margin-bottom margin-xsmall" tag="div">
                        <Heading className="heading-style-h2" tag="h3">
                          {title3}
                        </Heading>
                      </Block>
                      <Block className="margin-bottom margin-xsmall" tag="div">
                        <Block className="text-weight-medium" tag="div">
                          {text3}
                        </Block>
                      </Block>
                    </Block>
                    <Block className="margin-top margin-medium" tag="div">
                      <Block className="button-group" tag="div">
                        <Link
                          block=""
                          button={true}
                          className="button is-secondary"
                          id="w-node-_507e4028-2c3d-b390-8594-5888f9166268-f9166242"
                          options={link2}
                        >
                          {text4}
                        </Link>
                      </Block>
                    </Block>
                  </Block>
                  <Block
                    className="threecolumnpictext_item-copy"
                    id="w-node-_507e4028-2c3d-b390-8594-5888f916626a-f9166242"
                    tag="div"
                  >
                    <Block className="layout235_item_content-wrapper" tag="div">
                      <Block className="margin-bottom margin-small" tag="div">
                        <Block className="layout178_image-wrapper" tag="div">
                          <Image
                            alt=""
                            className="layout235_image"
                            height="auto"
                            loading="lazy"
                            src={image3}
                            width="auto"
                          />
                        </Block>
                      </Block>
                      <Block className="margin-bottom margin-xsmall" tag="div">
                        <Heading className="heading-style-h2" tag="h3">
                          {title4}
                        </Heading>
                      </Block>
                      <Block className="margin-bottom margin-xsmall" tag="div">
                        <Block className="text-weight-medium" tag="div">
                          {text5}
                        </Block>
                      </Block>
                    </Block>
                    <Block className="margin-top margin-medium" tag="div">
                      <Block className="button-group" tag="div">
                        <Link
                          block=""
                          button={true}
                          className="button is-secondary"
                          id="w-node-_507e4028-2c3d-b390-8594-5888f9166277-f9166242"
                          options={link3}
                        >
                          {text6}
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
