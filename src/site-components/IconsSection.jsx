"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import Grid from "./webflow_modules/Layout/components/Grid";
import Image from "./webflow_modules/Basic/components/Image";
import Paragraph from "./webflow_modules/Basic/components/Paragraph";

export function IconsSection({
  image1 = "https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e63fea9bc17c01887aa1c8_icon-natur.svg",
  image2 = "https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e63fea318c79f94a9737d3_icon-zertifiziert.svg",
  image3 = "https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e63feab85eaa69ad830943_icon-spa.svg",
  image4 = "https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e63fea17b865ea5b6ea950_icon-regional.svg",
  image5 = "https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e63fea9dcc1c00d167270b_icon-kultur.svg",
  image6 = "https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e63fea6f7c5aadca7a24ff_icon-1904.svg",
  image7 = "https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e63fea15f7aaf5a108962d_icon-praxis.svg",
  image8 = "https://cdn.prod.website-files.com/69e5f640dc40b6b86969725c/69e63feaaeefe6b2f402956c_icon-entspannungskurse.svg",
  switchProp = false,
  text1 = (
    <>
      {"Schönste"}
      <br />
      {"Natur"}
    </>
  ),
  text2 = (
    <>
      {"nachhaltig "}
      <br />
      {"zertifiziert"}
    </>
  ),
  text3 = "Spa",
  text4 = (
    <>
      {"Regional &"}
      <br />
      {"Slow Food Küche"}
    </>
  ),
  text5 = (
    <>
      {"Kultur &"}
      <br />
      {"Konzerte"}
    </>
  ),
  text6 = "Seit 1905",
  text7 = (
    <>
      {"Arztpraxis"}
      <br />
      {"im Haus"}
    </>
  ),
  text8 = (
    <>
      {"Bewegungs- &"}
      <br />
      {"Entspannungskurse"}
    </>
  ),
}) {
  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <Block className="section_layout299" tag="section">
        {switchProp ? (
          <Block className="background-color-white" tag="div" />
        ) : null}
        <Block className="padding-global" tag="div">
          <Block className="container-small" tag="div">
            <Block className="padding-section-medium" tag="div">
              <Block className="layout299_component" tag="div">
                <Grid className="layout299_list" tag="div">
                  <Block className="layout299_item" tag="div">
                    <Block className="margin-bottom margin-small" tag="div">
                      <Block className="layout299_item-icon-wrapper" tag="div">
                        <Image
                          alt=""
                          className="icon-1x1-medium"
                          height="auto"
                          loading="lazy"
                          src={image1}
                          width="auto"
                        />
                      </Block>
                    </Block>
                    <Paragraph>{text1}</Paragraph>
                  </Block>
                  <Block className="layout299_item" tag="div">
                    <Block className="margin-bottom margin-small" tag="div">
                      <Block className="layout299_item-icon-wrapper" tag="div">
                        <Image
                          alt=""
                          className="icon-1x1-medium"
                          height="auto"
                          loading="lazy"
                          src={image2}
                          width="auto"
                        />
                      </Block>
                    </Block>
                    <Paragraph>{text2}</Paragraph>
                  </Block>
                  <Block className="layout299_item" tag="div">
                    <Block className="margin-bottom margin-small" tag="div">
                      <Block className="layout299_item-icon-wrapper" tag="div">
                        <Image
                          alt=""
                          className="icon-1x1-medium"
                          height="auto"
                          loading="lazy"
                          src={image3}
                          width="auto"
                        />
                      </Block>
                    </Block>
                    <Paragraph>{text3}</Paragraph>
                  </Block>
                  <Block className="layout299_item" tag="div">
                    <Block className="margin-bottom margin-small" tag="div">
                      <Block className="layout299_item-icon-wrapper" tag="div">
                        <Image
                          alt=""
                          className="icon-1x1-medium"
                          height="auto"
                          loading="lazy"
                          src={image4}
                          width="auto"
                        />
                      </Block>
                    </Block>
                    <Paragraph>{text4}</Paragraph>
                  </Block>
                  <Block
                    className="layout299_item"
                    id="w-node-_568e1271-6233-e949-6dc5-00337900fc71-7900fc4d"
                    tag="div"
                  >
                    <Block className="margin-bottom margin-small" tag="div">
                      <Block className="layout299_item-icon-wrapper" tag="div">
                        <Image
                          alt=""
                          className="icon-1x1-medium"
                          height="auto"
                          loading="lazy"
                          src={image5}
                          width="auto"
                        />
                      </Block>
                    </Block>
                    <Paragraph>{text5}</Paragraph>
                  </Block>
                  <Block
                    className="layout299_item"
                    id="w-node-_568e1271-6233-e949-6dc5-00337900fc79-7900fc4d"
                    tag="div"
                  >
                    <Block className="margin-bottom margin-small" tag="div">
                      <Block className="layout299_item-icon-wrapper" tag="div">
                        <Image
                          alt=""
                          className="icon-1x1-medium"
                          height="auto"
                          loading="lazy"
                          src={image6}
                          width="auto"
                        />
                      </Block>
                    </Block>
                    <Paragraph>{text6}</Paragraph>
                  </Block>
                  <Block
                    className="layout299_item"
                    id="w-node-_568e1271-6233-e949-6dc5-00337900fc7f-7900fc4d"
                    tag="div"
                  >
                    <Block className="margin-bottom margin-small" tag="div">
                      <Block className="layout299_item-icon-wrapper" tag="div">
                        <Image
                          alt=""
                          className="icon-1x1-medium"
                          height="auto"
                          loading="lazy"
                          src={image7}
                          width="auto"
                        />
                      </Block>
                    </Block>
                    <Paragraph>{text7}</Paragraph>
                  </Block>
                  <Block
                    className="layout299_item"
                    id="w-node-_568e1271-6233-e949-6dc5-00337900fc87-7900fc4d"
                    tag="div"
                  >
                    <Block className="margin-bottom margin-small" tag="div">
                      <Block className="layout299_item-icon-wrapper" tag="div">
                        <Image
                          alt=""
                          className="icon-1x1-medium"
                          height="auto"
                          loading="lazy"
                          src={image8}
                          width="auto"
                        />
                      </Block>
                    </Block>
                    <Paragraph>{text8}</Paragraph>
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
